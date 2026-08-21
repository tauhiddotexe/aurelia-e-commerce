import type {EntryContext} from 'react-router';
import {ServerRouter} from 'react-router';
import {createContentSecurityPolicy} from '@shopify/hydrogen';
import {renderToReadableStream} from 'react-dom/server';

export default async function handleRequest(
  request: Request,
  responseStatusCode: number,
  responseHeaders: Headers,
  routerContext: EntryContext,
) {
  const {nonce, header, NonceProvider} = createContentSecurityPolicy({
    styleSrc: ["'self'", "'unsafe-inline'"],
    imgSrc: ["'self'", 'https://cdn.shopify.com', 'https://images.sanity.io', '*.algolia.net'],
    connectSrc: ["'self'", '*.shopify.com', '*.algolia.net', '*.sanity.io', '*.posthog.com'],
    fontSrc: ["'self'", 'https://fonts.gstatic.com'],
    frameSrc: ['checkout.shopify.com'],
  });

  const body = await renderToReadableStream(
    <NonceProvider>
      <ServerRouter context={routerContext} url={request.url} />
    </NonceProvider>,
    {
      nonce,
      signal: request.signal,
      onError(error) {
        console.error(error);
        responseStatusCode = 500;
      },
    },
  );

  responseHeaders.set('Content-Type', 'text/html');
  responseHeaders.set('Content-Security-Policy', header);
  responseHeaders.set('X-Content-Type-Options', 'nosniff');
  responseHeaders.set('X-Frame-Options', 'DENY');
  responseHeaders.set('Referrer-Policy', 'strict-origin-when-cross-origin');

  return new Response(body, {
    headers: responseHeaders,
    status: responseStatusCode,
  });
}
