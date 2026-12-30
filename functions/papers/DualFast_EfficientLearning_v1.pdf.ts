const REDIRECT_TARGET = '/papers/DualFast_HybridBackbone_v1.pdf';

export interface PagesContext {
  request: Request;
}

export function onRequest(context: PagesContext): Response {
  const method = context.request.method.toUpperCase();

  if (method === 'GET' || method === 'HEAD') {
    return new Response(null, {
      status: 301,
      headers: {
        Location: REDIRECT_TARGET,
        'Cache-Control': 'no-store',
        'X-Content-Type-Options': 'nosniff',
      },
    });
  }

  return new Response(null, {
    status: 405,
    headers: {
      Allow: 'GET, HEAD',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
    },
  });
}
