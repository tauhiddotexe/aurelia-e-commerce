import {
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  isRouteErrorResponse,
  type RouteErrorResponse,
  type LoaderFunctionArgs,
} from 'react-router';
import type {LinksFunction, MetaFunction} from '@shopify/hydrogen';
import {useNonce} from '@shopify/hydrogen';
import tailwindHref from './tailwind.css?url';

export async function loader({context}: LoaderFunctionArgs) {
  const cart = await context.cart.get();
  return {cart};
}

export const links: LinksFunction = () => [
  {rel: 'stylesheet', href: tailwindHref},
  {rel: 'preconnect', href: 'https://fonts.googleapis.com'},
  {rel: 'preconnect', href: 'https://fonts.gstatic.com', crossOrigin: 'anonymous'},
  {
    rel: 'stylesheet',
    href: 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=DM+Sans:ital,wght@0,400;0,500;0,700;1,400&family=JetBrains+Mono:wght@400&display=swap',
  },
  {rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg'},
  {rel: 'apple-touch-icon', href: '/apple-touch-icon.svg'},
];

export const meta: MetaFunction = () => [
  {charSet: 'utf-8'},
  {name: 'viewport', content: 'width=device-width, initial-scale=1'},
  {title: 'Aurelia Atelier — Curated Artisan Furniture'},
  {
    name: 'description',
    content: 'Heirloom-quality mid-century modern and contemporary artisan furniture. Curated for design-conscious homes.',
  },
  {name: 'theme-color', content: '#C49A6C'},
  {property: 'og:title', content: 'Aurelia Atelier — Curated Artisan Furniture'},
  {property: 'og:description', content: 'Heirloom-quality mid-century modern and contemporary artisan furniture.'},
  {property: 'og:type', content: 'website'},
  {property: 'og:image', content: '/og-image.svg'},
  {name: 'twitter:card', content: 'summary_large_image'},
];

export function Layout({children}: {children: React.ReactNode}) {
  const nonce = useNonce();

  return (
    <html lang="en">
      <head>
        <Meta />
        <Links />
      </head>
      <body className="min-h-dvh font-body antialiased">
        {children}
        <ScrollRestoration nonce={nonce} />
        <Scripts nonce={nonce} />
      </body>
    </html>
  );
}

export default function App() {
  return <Outlet />;
}

export function ErrorBoundary({error}: {error: RouteErrorResponse}) {
  let title = 'Error';
  let message = 'An unexpected error occurred.';

  if (isRouteErrorResponse(error)) {
    title = `${error.status} ${error.statusText}`;
    message = error.data?.message || 'The page you are looking for could not be found.';
  } else if (error instanceof Error) {
    message = error.message;
  }

  return (
    <div className="flex min-h-dvh flex-col items-center justify-center px-6 text-center">
      <h1 className="font-display text-6xl font-medium tracking-tight text-ink">{title}</h1>
      <p className="mt-4 max-w-md text-graphite">{message}</p>
      <a
        href="/"
        className="mt-8 inline-flex items-center gap-2 border border-brass px-6 py-3 text-sm font-medium text-brass transition-colors hover:bg-brass hover:text-white"
      >
        Return Home
      </a>
    </div>
  );
}
