import type { Instrumentation } from 'next';

// Emit one structured event for host log alerts without request bodies, URLs or headers.
export const onRequestError: Instrumentation.onRequestError = (
  error,
  _request,
  context,
) => {
  if (process.env.NODE_ENV === 'production') {
    console.error(
      JSON.stringify({
        event: 'website.request_error',
        route: context.routePath,
        kind: context.routeType,
      }),
    );
  }
};
