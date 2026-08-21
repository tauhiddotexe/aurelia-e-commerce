import type {RouteConfig} from '@react-router/dev/routes';
import {route, layout, index} from '@react-router/dev/routes';

export default [
  layout('components/layout/Layout.tsx', [
    index('routes/_index.tsx'),
    route('products/:handle', 'routes/products/$handle.tsx'),
    route('collections', 'routes/collections/_index.tsx'),
    route('collections/:handle', 'routes/collections/$handle.tsx'),
    route('cart', 'routes/cart.tsx'),
    route('search', 'routes/search.tsx'),
    route('journal', 'routes/journal/_index.tsx'),
    route('journal/:slug', 'routes/journal/$slug.tsx'),
    route('about', 'routes/about.tsx'),
    route('contact', 'routes/contact.tsx'),
    route('trade', 'routes/trade.tsx'),
    route('shipping', 'routes/shipping.tsx'),
    route('care', 'routes/care.tsx'),
    route('sustainability', 'routes/sustainability.tsx'),
    route('press', 'routes/press.tsx'),
    route('privacy', 'routes/privacy.tsx'),
    route('terms', 'routes/terms.tsx'),
    route('account/login', 'routes/account/login.tsx'),
    route('sitemap.xml', 'routes/sitemap[.]xml.tsx'),
    route('*', 'routes/not-found.tsx'),
  ]),
] satisfies RouteConfig;
