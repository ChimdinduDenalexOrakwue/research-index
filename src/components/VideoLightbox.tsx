import { useCallback, useEffect, useRef, useState, type RefObject } from 'react';
import { createPortal, flushSync } from 'react-dom';
import { DownloadButton } from './DownloadButton.tsx';
import { IconLink } from './IconLink.tsx';
import {
  configureInlineMobileVideo,
  formatVideoErrorTelemetry,
  prepareSafeWebVttCaptions,
  readVideoErrorDiagnostics,
  withRetryParam,
  type VideoErrorDiagnostics,
} from './webvttCaptions.ts';

export interface LightboxVideo {
  id: string;
  badgeLabel: string;
  title: string;
  duration: string;
  slug: string;
  posterSrc: string;
  videoUrl: string;
  captionsSrc: string;
  primaryLink?: { label: string; href: string };
  downloadLink?: { label: string; href: string };
  iconLinks?: readonly { href: string; label: string; icon: 'paper' | 'github' }[];
}

interface VideoLightboxProps {
  video: LightboxVideo | null;
  onClose: () => void;
  videoRef?: RefObject<HTMLVideoElement | null>;
}

export function VideoLightbox({ video, onClose, videoRef: externalVideoRef }: VideoLightboxProps) {
  const internalVideoRef = useRef<HTMLVideoElement | null>(null);
  const videoRef = externalVideoRef ?? internalVideoRef;
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const retryAttemptRef = useRef<{ slug: string; attempt: number }>({ slug: '', attempt: 0 });
  const pendingRetryPlayRef = useRef(false);
  const captionLoaderRef = useRef<(() => void) | null>(null);

  const [retryState, setRetryState] = useState<{ slug: string; attempt: number }>({
    slug: '',
    attempt: 0,
  });
  const [errorState, setErrorState] = useState<{
    slug: string;
    diag: VideoErrorDiagnostics;
  } | null>(null);

  const retryAttempt = video && retryState.slug === video.slug ? retryState.attempt : 0;
  const playbackError =
    video && errorState && errorState.slug === video.slug ? errorState.diag : null;

  const handleClose = useCallback(() => {
    const el = videoRef.current;
    if (el) {
      try {
        el.pause();
      } catch {
        // Ignore pause errors during teardown.
      }
    }
    onClose();
  }, [onClose, videoRef]);

  const handleRetry = useCallback(() => {
    if (!video) return;
    const current =
      retryAttemptRef.current.slug === video.slug ? retryAttemptRef.current.attempt : 0;
    const nextAttempt = current + 1;
    retryAttemptRef.current = { slug: video.slug, attempt: nextAttempt };
    pendingRetryPlayRef.current = false;

    flushSync(() => {
      setErrorState(null);
      setRetryState({ slug: video.slug, attempt: nextAttempt });
    });

    const el = videoRef.current;
    if (el) {
      configureInlineMobileVideo(el);
      el.play().catch(() => {});
    }
  }, [video, videoRef]);

  useEffect(() => {
    if (!video) return;

    retryAttemptRef.current = { slug: video.slug, attempt: 0 };
    pendingRetryPlayRef.current = false;
    setRetryState({ slug: video.slug, attempt: 0 });
    setErrorState(null);

    const prevOverflow = document.body.style.overflow;
    const prevFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus({ preventScroll: true });

    const el = videoRef.current;
    const captionsHandle = prepareSafeWebVttCaptions(el, video.captionsSrc);
    captionLoaderRef.current = captionsHandle.onLoadedMetadata;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        handleClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      captionLoaderRef.current = null;
      captionsHandle.cleanup();
      if (el) {
        try {
          el.pause();
        } catch {
          // Ignore pause errors on unmount.
        }
      }
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      prevFocus?.focus();
    };
  }, [video, handleClose, videoRef]);

  useEffect(() => {
    if (!video || retryAttempt <= 0 || !pendingRetryPlayRef.current) return;
    pendingRetryPlayRef.current = false;
    const el = videoRef.current;
    if (el) {
      configureInlineMobileVideo(el);
      el.play().catch(() => {});
    }
  }, [video, retryAttempt, videoRef]);

  if (!video) {
    return null;
  }

  return createPortal(
    <div
      className="video-lightbox-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="video-lightbox-heading"
      data-video-lightbox={video.id}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          handleClose();
        }
      }}
    >
      <div className="video-lightbox-panel">
        <div className="video-lightbox-head">
          <div className="video-lightbox-meta">
            <span className="video-lightbox-kicker mono">
              {video.badgeLabel} · {video.duration}
            </span>
            <h3 id="video-lightbox-heading" className="video-lightbox-title">
              {video.title}
            </h3>
          </div>

          <div className="video-lightbox-actions">
            {video.primaryLink && (
              <a
                href={video.primaryLink.href}
                target="_blank"
                rel="noreferrer"
                className="video-lightbox-sandbox-link"
                data-video-primary-link={video.id}
              >
                {video.primaryLink.label}
              </a>
            )}
            {video.downloadLink && (
              <DownloadButton
                href={video.downloadLink.href}
                label={video.downloadLink.label}
                variant="lightbox"
                dataDownloadId={video.id}
              />
            )}
            {video.iconLinks && video.iconLinks.length > 0 && (
              <div className="video-lightbox-icon-actions">
                {video.iconLinks.map((link) => (
                  <IconLink
                    key={link.href}
                    href={link.href}
                    label={link.label}
                    icon={link.icon}
                    variant="lightbox"
                  />
                ))}
              </div>
            )}
            <button
              ref={closeBtnRef}
              type="button"
              className="video-lightbox-close mono"
              onClick={handleClose}
              aria-label={`Close ${video.badgeLabel} video player`}
              data-video-close=""
            >
              <span aria-hidden="true">×</span>
              <span className="video-lightbox-close-label">Close</span>
            </button>
          </div>
        </div>

        <div className="video-lightbox-stage">
          <video
            ref={videoRef}
            key={video.slug}
            className="video-lightbox-player"
            controls
            playsInline
            preload="auto"
            poster={video.posterSrc}
            src={withRetryParam(video.videoUrl, retryAttempt)}
            onLoadedMetadata={() => captionLoaderRef.current?.()}
            onCanPlay={() => setErrorState(null)}
            onPlaying={() => setErrorState(null)}
            onError={(event) => {
              const el = event.currentTarget;
              const currentAttempt =
                retryAttemptRef.current.slug === video.slug ? retryAttemptRef.current.attempt : 0;
              if (currentAttempt === 0) {
                retryAttemptRef.current = { slug: video.slug, attempt: 1 };
                pendingRetryPlayRef.current = true;
                setErrorState(null);
                setRetryState({ slug: video.slug, attempt: 1 });
                return;
              }
              setErrorState({
                slug: video.slug,
                diag: readVideoErrorDiagnostics(el),
              });
            }}
          />
        </div>

        {playbackError && (
          <div className="video-lightbox-error" role="status">
            <div className="video-lightbox-error-copy">
              <span>Video stream could not start automatically.</span>
              <span className="video-lightbox-error-diag mono">
                {formatVideoErrorTelemetry(playbackError)}
              </span>
            </div>
            <div className="video-lightbox-error-actions">
              <button
                type="button"
                className="video-lightbox-close mono"
                onClick={handleRetry}
              >
                Retry
              </button>
              <a
                href={video.videoUrl}
                target="_blank"
                rel="noreferrer"
                className="video-lightbox-sandbox-link"
              >
                Open MP4 ↗
              </a>
            </div>
          </div>
        )}
      </div>
    </div>,
    document.body,
  );
}
