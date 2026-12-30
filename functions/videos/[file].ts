import { VIDEO_ETAGS, VIDEO_SIZES } from './videoSizes.ts';

export interface AssetsFetcher {
  fetch(input: RequestInfo | URL, init?: RequestInit): Promise<Response>;
}

export interface R2RangeOption {
  offset?: number;
  length?: number;
  suffix?: number;
}

export interface R2GetOptions {
  range?: R2RangeOption;
}

export interface R2ObjectLike {
  readonly size: number;
  readonly etag?: string;
  readonly httpEtag?: string;
  readonly uploaded?: Date;
}

export interface R2ObjectBodyLike extends R2ObjectLike {
  readonly body: ReadableStream<Uint8Array>;
  arrayBuffer(): Promise<ArrayBuffer>;
}

/**
 * Strictly read-only R2 bucket surface: only `head` and `get` are declared or
 * ever invoked by this Worker (zero write/list/delete capability).
 */
export interface R2BucketLike {
  head(key: string): Promise<R2ObjectLike | null>;
  get(key: string, options?: R2GetOptions): Promise<R2ObjectBodyLike | null>;
}

export interface PagesEnv {
  ASSETS: AssetsFetcher;
  VIDEOS_BUCKET?: R2BucketLike;
}

export interface PagesContext {
  request: Request;
  env: PagesEnv;
  next(input?: Request | string, init?: RequestInit): Promise<Response>;
  waitUntil?(promise: Promise<unknown>): void;
}

export interface ByteRange {
  readonly start: number;
  readonly end: number;
}

type VideoOrigin = 'r2' | 'assets';

interface FixedLengthStreamLike {
  readonly readable: ReadableStream<Uint8Array>;
  readonly writable: WritableStream<Uint8Array>;
}

type FixedLengthStreamConstructor = new (expectedLength: number) => FixedLengthStreamLike;

/**
 * Buffer small partial responses (up to 512 KiB, covering iOS Safari/Chrome's
 * `bytes=0-1` probe and every canonical MP4's full `moov` header atom, max ~328 KiB)
 * into a Uint8Array so Cloudflare Workers always emits an exact `Content-Length`
 * header instead of `Transfer-Encoding: chunked`. When `env.VIDEOS_BUCKET`
 * (Cloudflare R2) is bound, larger byte ranges stream natively from R2's exact-sized
 * `rangedObj.body` (zero JS pipe/copy overhead and zero `FixedLengthStream` abort
 * exceptions when iOS `AppleCoreMedia` cancels in-flight HTTP/3 range probes).
 * The `ASSETS` fallback path pipes larger slices through `FixedLengthStream`
 * registered with `context.waitUntil`.
 */
export const SMALL_RANGE_BUFFER_LIMIT = 512 * 1024;

const MEDIA_CACHE_CONTROL = 'public, max-age=86400, no-transform';

const CORS_HEADERS: Readonly<Record<string, string>> = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, HEAD, OPTIONS',
  'Access-Control-Allow-Headers': 'Range, If-Range, If-None-Match',
  'Access-Control-Expose-Headers': 'Content-Range, Content-Length, Accept-Ranges, ETag',
};

const MEDIA_HEADERS: Readonly<Record<string, string>> = {
  ...CORS_HEADERS,
  'Accept-Ranges': 'bytes',
  'Content-Type': 'video/mp4',
  'Cache-Control': MEDIA_CACHE_CONTROL,
  'Cross-Origin-Resource-Policy': 'cross-origin',
  'X-Content-Type-Options': 'nosniff',
};

const HTTP_MONTHS: Readonly<Record<string, number>> = {
  Jan: 0,
  Feb: 1,
  Mar: 2,
  Apr: 3,
  May: 4,
  Jun: 5,
  Jul: 6,
  Aug: 7,
  Sep: 8,
  Oct: 9,
  Nov: 10,
  Dec: 11,
};

const IMF_FIXDATE_RE =
  /^(?:Mon|Tue|Wed|Thu|Fri|Sat|Sun), (\d{2}) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (\d{4}) (\d{2}):(\d{2}):(\d{2}) GMT$/;
const RFC850_DATE_RE =
  /^(?:Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday), (\d{2})-(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)-(\d{2}) (\d{2}):(\d{2}):(\d{2}) GMT$/;
const ASCTIME_DATE_RE =
  /^(?:Mon|Tue|Wed|Thu|Fri|Sat|Sun) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) ( \d|\d{2}) (\d{2}):(\d{2}):(\d{2}) (\d{4})$/;

function toValidatedUtcMs(
  year: number,
  month: number,
  day: number,
  hour: number,
  minute: number,
  second: number,
): number | null {
  if (hour > 23 || minute > 59 || second > 59 || day < 1 || day > 31) {
    return null;
  }
  const ms = Date.UTC(year, month, day, hour, minute, second);
  if (!Number.isFinite(ms)) {
    return null;
  }
  const check = new Date(ms);
  if (
    check.getUTCFullYear() !== year ||
    check.getUTCMonth() !== month ||
    check.getUTCDate() !== day ||
    check.getUTCHours() !== hour ||
    check.getUTCMinutes() !== minute ||
    check.getUTCSeconds() !== second
  ) {
    return null;
  }
  return ms;
}

/**
 * Parse an RFC-9110 §5.6.7 HTTP-date (`IMF-fixdate`, `RFC 850`, or `asctime`)
 * into UTC epoch milliseconds at 1-second resolution, rejecting non-HTTP formats
 * and invalid calendar dates.
 */
export function parseHttpDate(value: string): number | null {
  const trimmed = value.trim();

  const imfMatch = IMF_FIXDATE_RE.exec(trimmed);
  if (imfMatch) {
    const [, dayStr, monStr, yearStr, hhStr, mmStr, ssStr] = imfMatch;
    return toValidatedUtcMs(
      Number(yearStr),
      HTTP_MONTHS[monStr],
      Number(dayStr),
      Number(hhStr),
      Number(mmStr),
      Number(ssStr),
    );
  }

  const rfc850Match = RFC850_DATE_RE.exec(trimmed);
  if (rfc850Match) {
    const [, dayStr, monStr, yyStr, hhStr, mmStr, ssStr] = rfc850Match;
    const yy = Number(yyStr);
    const year = yy >= 70 ? 1900 + yy : 2000 + yy;
    return toValidatedUtcMs(
      year,
      HTTP_MONTHS[monStr],
      Number(dayStr),
      Number(hhStr),
      Number(mmStr),
      Number(ssStr),
    );
  }

  const asctimeMatch = ASCTIME_DATE_RE.exec(trimmed);
  if (asctimeMatch) {
    const [, monStr, dayStr, hhStr, mmStr, ssStr, yearStr] = asctimeMatch;
    return toValidatedUtcMs(
      Number(yearStr),
      HTTP_MONTHS[monStr],
      Number(dayStr.trim()),
      Number(hhStr),
      Number(mmStr),
      Number(ssStr),
    );
  }

  return null;
}

/**
 * Format a `Date`, epoch millisecond timestamp, or HTTP-date string into a
 * deterministic RFC-9110 IMF-fixdate string truncated to whole seconds.
 */
export function formatHttpDate(date: Date | number | string | null | undefined): string | null {
  if (date === null || date === undefined) {
    return null;
  }
  const ms =
    date instanceof Date
      ? date.getTime()
      : typeof date === 'number'
        ? date
        : parseHttpDate(date);
  if (ms === null || !Number.isFinite(ms)) {
    return null;
  }
  const wholeSecondsMs = Math.floor(ms / 1000) * 1000;
  return new Date(wholeSecondsMs).toUTCString();
}

function getKnownVideoSize(fileName: string): number | null {
  if (Object.prototype.hasOwnProperty.call(VIDEO_SIZES, fileName)) {
    const size = VIDEO_SIZES[fileName];
    if (typeof size === 'number' && Number.isSafeInteger(size) && size > 0) {
      return size;
    }
  }
  return null;
}

function getKnownVideoEtag(fileName: string): string | null {
  if (Object.prototype.hasOwnProperty.call(VIDEO_ETAGS, fileName)) {
    const etag = VIDEO_ETAGS[fileName];
    if (typeof etag === 'string' && etag.length > 0) {
      return etag;
    }
  }
  return null;
}

function extractRawPath(requestUrl: string): string {
  const schemeIdx = requestUrl.indexOf('://');
  if (schemeIdx === -1) {
    return requestUrl;
  }
  const pathStart = requestUrl.indexOf('/', schemeIdx + 3);
  if (pathStart === -1) {
    return '/';
  }
  const qIdx = requestUrl.indexOf('?', pathStart);
  const hIdx = requestUrl.indexOf('#', pathStart);
  let end = requestUrl.length;
  if (qIdx !== -1 && qIdx < end) {
    end = qIdx;
  }
  if (hIdx !== -1 && hIdx < end) {
    end = hIdx;
  }
  return requestUrl.slice(pathStart, end);
}

function isHtmlFallbackResponse(res: Response): boolean {
  const contentType = res.headers.get('content-type');
  return contentType !== null && contentType.toLowerCase().includes('text/html');
}

function getFixedLengthStreamCtor(): FixedLengthStreamConstructor | null {
  const maybeCtor = (globalThis as { FixedLengthStream?: unknown }).FixedLengthStream;
  return typeof maybeCtor === 'function' ? (maybeCtor as FixedLengthStreamConstructor) : null;
}

/**
 * Returns true if `etag` is a strong RFC-9110 entity-tag (`"opaque-tag"`),
 * rejecting weak tags (`W/"..."`), empty strings, and unquoted tokens.
 */
export function isStrongEtag(etag: string): boolean {
  const trimmed = etag.trim();
  return (
    trimmed.length >= 2 &&
    trimmed.startsWith('"') &&
    trimmed.endsWith('"') &&
    !trimmed.slice(1, -1).includes('"')
  );
}

function extractWeakOpaqueTag(etag: string): string | null {
  const trimmed = etag.trim();
  const normalized = trimmed.startsWith('W/') ? trimmed.slice(2) : trimmed;
  return isStrongEtag(normalized) ? normalized : null;
}

/**
 * Evaluate RFC-9110 §13.1.2 `If-None-Match` using weak comparison (or `*`).
 */
export function matchesIfNoneMatch(ifNoneMatchHeader: string, currentEtag: string | null): boolean {
  if (currentEtag === null) {
    return false;
  }
  const trimmed = ifNoneMatchHeader.trim();
  if (trimmed === '*') {
    return true;
  }
  const currentOpaque = extractWeakOpaqueTag(currentEtag);
  if (currentOpaque === null) {
    return false;
  }

  const tags: string[] = [];
  let current = '';
  let inQuotes = false;

  for (let i = 0; i < trimmed.length; i += 1) {
    const ch = trimmed[i];
    if (ch === '"') {
      inQuotes = !inQuotes;
      current += ch;
    } else if (ch === ',' && !inQuotes) {
      const token = current.trim();
      if (token.length > 0) {
        tags.push(token);
      }
      current = '';
    } else {
      current += ch;
    }
  }
  const trailing = current.trim();
  if (trailing.length > 0) {
    tags.push(trailing);
  }
  if (inQuotes) {
    return false;
  }

  for (const tag of tags) {
    if (tag === '*') {
      return true;
    }
    const candidateOpaque = extractWeakOpaqueTag(tag);
    if (candidateOpaque !== null && candidateOpaque === currentOpaque) {
      return true;
    }
  }
  return false;
}

/**
 * Evaluate RFC-9110 §13.1.5 `If-Range` supporting both strong entity-tags
 * (strict strong comparison; weak `W/"..."` tags always fail) and HTTP-dates
 * (exact 1-second match against `currentLastModified`).
 * Unmatched or invalid validators return `false`, instructing the server to
 * ignore `Range` and return the full `200` representation.
 */
export function matchesIfRange(
  ifRangeHeader: string,
  currentEtag: string | null,
  currentLastModified?: Date | string | null,
): boolean {
  const candidateTrimmed = ifRangeHeader.trim();
  if (candidateTrimmed.length === 0) {
    return false;
  }

  if (candidateTrimmed.startsWith('"') || candidateTrimmed.startsWith('W/')) {
    if (currentEtag === null) {
      return false;
    }
    const currentTrimmed = currentEtag.trim();
    if (!isStrongEtag(currentTrimmed) || !isStrongEtag(candidateTrimmed)) {
      return false;
    }
    return candidateTrimmed === currentTrimmed;
  }

  const candidateMs = parseHttpDate(candidateTrimmed);
  if (candidateMs === null || currentLastModified === null || currentLastModified === undefined) {
    return false;
  }
  const currentMs =
    currentLastModified instanceof Date
      ? currentLastModified.getTime()
      : parseHttpDate(currentLastModified);
  if (currentMs === null || !Number.isFinite(currentMs)) {
    return false;
  }
  return Math.floor(candidateMs / 1000) === Math.floor(currentMs / 1000);
}

function notModifiedResponse(
  etag: string,
  origin: VideoOrigin,
  lastModified?: string | null,
): Response {
  return new Response(null, {
    status: 304,
    headers: {
      ...CORS_HEADERS,
      'Cache-Control': MEDIA_CACHE_CONTROL,
      'Cross-Origin-Resource-Policy': 'cross-origin',
      'X-Content-Type-Options': 'nosniff',
      'X-Video-Origin': origin,
      ETag: etag,
      ...(lastModified ? { 'Last-Modified': lastModified } : {}),
    },
  });
}

function notFoundResponse(method: 'GET' | 'HEAD', origin: VideoOrigin): Response {
  return new Response(method === 'HEAD' ? null : 'Not Found', {
    status: 404,
    headers: {
      ...CORS_HEADERS,
      'X-Content-Type-Options': 'nosniff',
      'X-Video-Origin': origin,
    },
  });
}

/**
 * Parse a single RFC-9110 byte range header (`bytes=start-end`, `bytes=start-`,
 * or `bytes=-suffix`). Multi-range headers and unsatisfiable ranges return null.
 */
export function parseByteRange(rangeHeader: string, totalSize: number): ByteRange | null {
  if (!Number.isSafeInteger(totalSize) || totalSize <= 0) {
    return null;
  }

  const trimmed = rangeHeader.trim();
  const unitMatch = /^bytes=(.+)$/i.exec(trimmed);
  if (!unitMatch) {
    return null;
  }

  const rangeSpec = unitMatch[1].trim();
  if (rangeSpec.includes(',')) {
    return null;
  }

  const specMatch = /^(\d*)-(\d*)$/.exec(rangeSpec);
  if (!specMatch) {
    return null;
  }

  const [, startStr, endStr] = specMatch;
  if (startStr === '' && endStr === '') {
    return null;
  }

  if (startStr === '') {
    const suffixLength = Number(endStr);
    if (!Number.isSafeInteger(suffixLength) || suffixLength <= 0) {
      return null;
    }
    const start = Math.max(0, totalSize - suffixLength);
    return { start, end: totalSize - 1 };
  }

  const start = Number(startStr);
  if (!Number.isSafeInteger(start) || start < 0 || start >= totalSize) {
    return null;
  }

  if (endStr === '') {
    return { start, end: totalSize - 1 };
  }

  const rawEnd = Number(endStr);
  if (!Number.isSafeInteger(rawEnd) || rawEnd < start) {
    return null;
  }

  const end = Math.min(rawEnd, totalSize - 1);
  return { start, end };
}

/**
 * Stream-slice `source` to inclusive byte offsets `[start, end]` without buffering
 * the full file. Used as a clean fallback when `FixedLengthStream` is unavailable.
 */
export function createRangeSliceStream(
  source: ReadableStream<Uint8Array>,
  start: number,
  end: number,
): ReadableStream<Uint8Array> {
  const reader = source.getReader();
  let offset = 0;
  let finished = false;

  return new ReadableStream<Uint8Array>({
    async pull(controller) {
      if (finished) {
        return;
      }

      try {
        while (true) {
          const { done, value } = await reader.read();
          if (finished) {
            return;
          }
          if (done) {
            finished = true;
            controller.close();
            return;
          }
          if (!value || value.byteLength === 0) {
            continue;
          }

          const chunkStart = offset;
          const chunkEnd = offset + value.byteLength - 1;
          offset += value.byteLength;

          if (chunkEnd < start) {
            continue;
          }

          const sliceStart = Math.max(0, start - chunkStart);
          const sliceEndExclusive = Math.min(value.byteLength, end - chunkStart + 1);

          if (sliceEndExclusive > sliceStart) {
            const slice =
              sliceStart === 0 && sliceEndExclusive === value.byteLength
                ? value
                : value.subarray(sliceStart, sliceEndExclusive);
            controller.enqueue(slice);
          }

          if (offset > end) {
            finished = true;
            await reader.cancel();
            controller.close();
            return;
          }

          return;
        }
      } catch (err) {
        if (!finished) {
          finished = true;
          try {
            await reader.cancel(err);
          } catch {
            // Ignore secondary cancellation failure on errored stream.
          }
          controller.error(err);
        }
      }
    },

    async cancel(reason) {
      if (!finished) {
        finished = true;
        await reader.cancel(reason);
      }
    },
  });
}

/**
 * Read inclusive byte offsets `[start, end]` directly from `source` into a single
 * `Uint8Array` and cancel the upstream reader immediately once `end` is satisfied.
 */
async function readRangeSliceBuffer(
  source: ReadableStream<Uint8Array>,
  start: number,
  end: number,
): Promise<Uint8Array<ArrayBuffer>> {
  const expectedLength = end - start + 1;
  const out = new Uint8Array(expectedLength);
  const reader = source.getReader();
  let offset = 0;
  let written = 0;

  try {
    while (written < expectedLength) {
      const { done, value } = await reader.read();
      if (done) {
        break;
      }
      if (!value || value.byteLength === 0) {
        continue;
      }

      const chunkStart = offset;
      const chunkEnd = offset + value.byteLength - 1;
      offset += value.byteLength;

      if (chunkEnd < start) {
        continue;
      }

      const sliceStart = Math.max(0, start - chunkStart);
      const sliceEndExclusive = Math.min(value.byteLength, end - chunkStart + 1);
      if (sliceEndExclusive > sliceStart) {
        const remaining = expectedLength - written;
        const copyEnd = Math.min(sliceEndExclusive, sliceStart + remaining);
        out.set(value.subarray(sliceStart, copyEnd), written);
        written += copyEnd - sliceStart;
      }

      if (offset > end) {
        break;
      }
    }
  } finally {
    try {
      await reader.cancel();
    } catch {
      // Ignore secondary cancellation error.
    }
    try {
      reader.releaseLock();
    } catch {
      // Ignore lock release error.
    }
  }

  return written === expectedLength ? out : out.subarray(0, written);
}

/**
 * Single-hop direct pump from upstream `ASSETS` reader into `FixedLengthStream`
 * writer without an intermediate JS `ReadableStream` hop. Cleanly swallows normal
 * client disconnects/aborts so `context.waitUntil(...)` completes without errors.
 */
function pumpRangeToFixedLength(
  source: ReadableStream<Uint8Array>,
  start: number,
  end: number,
  fixed: FixedLengthStreamLike,
): Promise<void> {
  const reader = source.getReader();
  const writer = fixed.writable.getWriter();
  let aborted = false;

  void writer.closed.catch(() => {
    aborted = true;
    void reader.cancel().catch(() => {
      // Ignore secondary upstream cancel failure on client disconnect.
    });
  });

  return (async () => {
    let offset = 0;
    let completed = false;
    try {
      while (!aborted) {
        const { done, value } = await reader.read();
        if (done || aborted) {
          break;
        }
        if (!value || value.byteLength === 0) {
          continue;
        }

        const chunkStart = offset;
        const chunkEnd = offset + value.byteLength - 1;
        offset += value.byteLength;

        if (chunkEnd < start) {
          continue;
        }

        const sliceStart = Math.max(0, start - chunkStart);
        const sliceEndExclusive = Math.min(value.byteLength, end - chunkStart + 1);

        if (sliceEndExclusive > sliceStart) {
          const slice =
            sliceStart === 0 && sliceEndExclusive === value.byteLength
              ? value
              : value.subarray(sliceStart, sliceEndExclusive);
          await writer.write(slice);
        }

        if (offset > end) {
          completed = true;
          break;
        }
      }

      if (!aborted) {
        completed = true;
        await writer.close();
      }
    } catch (err) {
      if (!completed && !aborted) {
        try {
          await writer.abort(err);
        } catch {
          // Ignore secondary abort failure when stream is already cancelled.
        }
      }
    } finally {
      try {
        await reader.cancel();
      } catch {
        // Ignore secondary cancellation error.
      }
      try {
        reader.releaseLock();
      } catch {
        // Ignore lock release error.
      }
      try {
        writer.releaseLock();
      } catch {
        // Ignore lock release error.
      }
    }
  })();
}

function wrapFullStreamWithFixedLength(
  source: ReadableStream<Uint8Array>,
  expectedLength: number,
  context: PagesContext,
): ReadableStream<Uint8Array> {
  const FixedLengthStreamCtor = getFixedLengthStreamCtor();
  if (!FixedLengthStreamCtor) {
    return source;
  }

  const fixed = new FixedLengthStreamCtor(expectedLength);
  const pipePromise = source.pipeTo(fixed.writable).catch(() => {
    // Client disconnect or range abort cleanly cancels upstream.
  });
  context.waitUntil?.(pipePromise);
  return fixed.readable;
}

function streamRangeWithFixedLength(
  source: ReadableStream<Uint8Array>,
  start: number,
  end: number,
  expectedLength: number,
  isFullSpan: boolean,
  context: PagesContext,
): ReadableStream<Uint8Array> {
  const FixedLengthStreamCtor = getFixedLengthStreamCtor();
  if (!FixedLengthStreamCtor) {
    return isFullSpan ? source : createRangeSliceStream(source, start, end);
  }

  if (isFullSpan) {
    return wrapFullStreamWithFixedLength(source, expectedLength, context);
  }

  const fixed = new FixedLengthStreamCtor(expectedLength);
  const pumpPromise = pumpRangeToFixedLength(source, start, end, fixed);
  context.waitUntil?.(pumpPromise);
  return fixed.readable;
}

async function handleAllowlistedR2Request(
  context: PagesContext,
  bucket: R2BucketLike,
  fileName: string,
  method: 'GET' | 'HEAD',
  totalSize: number,
  etag: string,
  ifNoneMatch: string | null,
): Promise<Response> {
  const rangeHeader = method === 'GET' ? context.request.headers.get('range') : null;

  // Never reply 304 Not Modified when a Range header is present: iOS WebKit /
  // AppleCoreMedia treats 304 on a bytes=0-1 or partial probe as Error code 4
  // (MEDIA_ERR_SRC_NOT_SUPPORTED, networkState=3, readyState=0).
  if (rangeHeader === null && ifNoneMatch && matchesIfNoneMatch(ifNoneMatch, etag)) {
    return notModifiedResponse(etag, 'r2');
  }

  if (method === 'HEAD') {
    const headObj = await bucket.head(fileName);
    if (!headObj) {
      return notFoundResponse('HEAD', 'r2');
    }
    const actualSize =
      Number.isSafeInteger(headObj.size) && headObj.size > 0 ? headObj.size : totalSize;
    const lastModified = formatHttpDate(headObj.uploaded);
    return new Response(null, {
      status: 200,
      headers: {
        ...MEDIA_HEADERS,
        'Content-Length': String(actualSize),
        'X-Video-Origin': 'r2',
        ETag: etag,
        ...(lastModified ? { 'Last-Modified': lastModified } : {}),
      },
    });
  }

  const ifRangeHeader = context.request.headers.get('if-range');
  let shouldHonorRange = rangeHeader !== null;
  let prefetchedLastModified: string | null = null;

  if (shouldHonorRange && ifRangeHeader !== null) {
    const trimmedIfRange = ifRangeHeader.trim();
    if (trimmedIfRange.startsWith('"') || trimmedIfRange.startsWith('W/')) {
      shouldHonorRange = matchesIfRange(trimmedIfRange, etag);
    } else if (parseHttpDate(trimmedIfRange) !== null) {
      const headObj = await bucket.head(fileName);
      if (!headObj) {
        return notFoundResponse('GET', 'r2');
      }
      prefetchedLastModified = formatHttpDate(headObj.uploaded);
      shouldHonorRange = matchesIfRange(trimmedIfRange, etag, prefetchedLastModified);
    } else {
      shouldHonorRange = false;
    }
  }

  if (!shouldHonorRange) {
    const fullObj = await bucket.get(fileName);
    if (!fullObj) {
      return notFoundResponse('GET', 'r2');
    }
    const actualSize =
      Number.isSafeInteger(fullObj.size) && fullObj.size > 0 ? fullObj.size : totalSize;
    const lastModified = formatHttpDate(fullObj.uploaded) ?? prefetchedLastModified;
    return new Response(fullObj.body, {
      status: 200,
      headers: {
        ...MEDIA_HEADERS,
        'Content-Length': String(actualSize),
        'X-Video-Origin': 'r2',
        ETag: etag,
        ...(lastModified ? { 'Last-Modified': lastModified } : {}),
      },
    });
  }

  const parsedRange = parseByteRange(rangeHeader!, totalSize);
  if (parsedRange === null) {
    return new Response(null, {
      status: 416,
      headers: {
        ...CORS_HEADERS,
        'Content-Range': `bytes */${totalSize}`,
        'Cross-Origin-Resource-Policy': 'cross-origin',
        'X-Content-Type-Options': 'nosniff',
        'X-Video-Origin': 'r2',
      },
    });
  }

  const { start, end } = parsedRange;
  const contentLength = end - start + 1;
  const rangedObj = await bucket.get(fileName, {
    range: { offset: start, length: contentLength },
  });

  if (!rangedObj) {
    return notFoundResponse('GET', 'r2');
  }

  const actualTotal =
    Number.isSafeInteger(rangedObj.size) && rangedObj.size > 0 ? rangedObj.size : totalSize;
  const lastModified = formatHttpDate(rangedObj.uploaded) ?? prefetchedLastModified;

  if (contentLength <= SMALL_RANGE_BUFFER_LIMIT) {
    const bodyBytes = new Uint8Array(await rangedObj.arrayBuffer());
    const actualEnd = bodyBytes.byteLength > 0 ? start + bodyBytes.byteLength - 1 : end;
    return new Response(bodyBytes, {
      status: 206,
      headers: {
        ...MEDIA_HEADERS,
        'Content-Range': `bytes ${start}-${actualEnd}/${actualTotal}`,
        'Content-Length': String(bodyBytes.byteLength),
        'X-Video-Origin': 'r2',
        ETag: etag,
        ...(lastModified ? { 'Last-Modified': lastModified } : {}),
      },
    });
  }

  const effectiveEnd = Math.min(end, actualTotal - 1);
  const effectiveLength = Math.max(0, effectiveEnd - start + 1);
  return new Response(rangedObj.body, {
    status: 206,
    headers: {
      ...MEDIA_HEADERS,
      'Content-Range': `bytes ${start}-${effectiveEnd}/${actualTotal}`,
      'Content-Length': String(effectiveLength),
      'X-Video-Origin': 'r2',
      ETag: etag,
      ...(lastModified ? { 'Last-Modified': lastModified } : {}),
    },
  });
}

export async function onRequest(context: PagesContext): Promise<Response> {
  const rawPath = extractRawPath(context.request.url);
  const url = new URL(context.request.url);
  const fileName = url.pathname.split('/').pop() ?? '';

  if (!fileName.endsWith('.mp4')) {
    return context.next();
  }

  const method = context.request.method.toUpperCase();

  if (method === 'OPTIONS') {
    return new Response(null, {
      status: 204,
      headers: {
        ...CORS_HEADERS,
        'Access-Control-Max-Age': '86400',
      },
    });
  }

  if (method !== 'GET' && method !== 'HEAD') {
    return new Response('Method Not Allowed', {
      status: 405,
      headers: {
        ...CORS_HEADERS,
        Allow: 'GET, HEAD, OPTIONS',
        'X-Content-Type-Options': 'nosniff',
      },
    });
  }

  const origin: VideoOrigin = context.env.VIDEOS_BUCKET ? 'r2' : 'assets';
  const knownSize = getKnownVideoSize(fileName);
  const knownEtag = getKnownVideoEtag(fileName);

  // Strict allowlist + canonical path gate BEFORE touching R2 or ASSETS:
  // blocks unknown keys, cross-host keys, nested segments, and path traversal
  // with zero upstream R2/ASSETS calls.
  const isStrictAllowlisted =
    knownSize !== null &&
    knownEtag !== null &&
    url.pathname === `/videos/${fileName}` &&
    rawPath === `/videos/${fileName}` &&
    !rawPath.includes('..') &&
    !rawPath.includes('\\');

  if (!isStrictAllowlisted) {
    return notFoundResponse(method, origin);
  }

  const ifNoneMatch = context.request.headers.get('if-none-match');

  if (context.env.VIDEOS_BUCKET) {
    return handleAllowlistedR2Request(
      context,
      context.env.VIDEOS_BUCKET,
      fileName,
      method,
      knownSize,
      knownEtag,
      ifNoneMatch,
    );
  }

  const rangeHeader = method === 'GET' ? context.request.headers.get('range') : null;

  if (rangeHeader === null && ifNoneMatch && matchesIfNoneMatch(ifNoneMatch, knownEtag)) {
    return notModifiedResponse(knownEtag, 'assets');
  }

  if (method === 'HEAD') {
    return new Response(null, {
      status: 200,
      headers: {
        ...MEDIA_HEADERS,
        'Content-Length': String(knownSize),
        'X-Video-Origin': 'assets',
        ETag: knownEtag,
      },
    });
  }

  const assetUrl = new URL(`/videos/${fileName}`, url.origin);
  const assetRes = await context.env.ASSETS.fetch(
    new Request(assetUrl.toString(), { method: 'GET' }),
  );

  if (!assetRes.ok || isHtmlFallbackResponse(assetRes)) {
    await assetRes.body?.cancel();
    return notFoundResponse('GET', 'assets');
  }

  const totalSize = knownSize;
  const etag = knownEtag;
  const assetLastModified = formatHttpDate(assetRes.headers.get('last-modified'));
  const ifRangeHeader = context.request.headers.get('if-range');
  const shouldHonorRange =
    rangeHeader !== null &&
    (ifRangeHeader === null || matchesIfRange(ifRangeHeader, etag, assetLastModified));

  if (!shouldHonorRange) {
    const fullBody = assetRes.body
      ? wrapFullStreamWithFixedLength(assetRes.body, totalSize, context)
      : assetRes.body;
    return new Response(fullBody, {
      status: 200,
      headers: {
        ...MEDIA_HEADERS,
        'Content-Length': String(totalSize),
        'X-Video-Origin': 'assets',
        ETag: etag,
        ...(assetLastModified ? { 'Last-Modified': assetLastModified } : {}),
      },
    });
  }

  const parsedRange = parseByteRange(rangeHeader, totalSize);
  if (parsedRange === null) {
    await assetRes.body?.cancel();
    return new Response(null, {
      status: 416,
      headers: {
        ...CORS_HEADERS,
        'Content-Range': `bytes */${totalSize}`,
        'Cross-Origin-Resource-Policy': 'cross-origin',
        'X-Content-Type-Options': 'nosniff',
        'X-Video-Origin': 'assets',
      },
    });
  }

  if (!assetRes.body) {
    return new Response(null, {
      status: 502,
      headers: {
        ...CORS_HEADERS,
        'X-Content-Type-Options': 'nosniff',
        'X-Video-Origin': 'assets',
      },
    });
  }

  const { start, end } = parsedRange;
  const contentLength = end - start + 1;
  const isFullSpan = start === 0 && end === totalSize - 1;

  if (contentLength <= SMALL_RANGE_BUFFER_LIMIT) {
    const bodyBytes = await readRangeSliceBuffer(assetRes.body, start, end);
    const actualEnd = bodyBytes.byteLength > 0 ? start + bodyBytes.byteLength - 1 : end;
    return new Response(bodyBytes, {
      status: 206,
      headers: {
        ...MEDIA_HEADERS,
        'Content-Range': `bytes ${start}-${actualEnd}/${totalSize}`,
        'Content-Length': String(bodyBytes.byteLength),
        'X-Video-Origin': 'assets',
        ETag: etag,
        ...(assetLastModified ? { 'Last-Modified': assetLastModified } : {}),
      },
    });
  }

  const fixedBody = streamRangeWithFixedLength(
    assetRes.body,
    start,
    end,
    contentLength,
    isFullSpan,
    context,
  );

  return new Response(fixedBody, {
    status: 206,
    headers: {
      ...MEDIA_HEADERS,
      'Content-Range': `bytes ${start}-${end}/${totalSize}`,
      'Content-Length': String(contentLength),
      'X-Video-Origin': 'assets',
      ETag: etag,
      ...(assetLastModified ? { 'Last-Modified': assetLastModified } : {}),
    },
  });
}
