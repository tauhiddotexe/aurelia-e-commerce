import {type LoaderFunctionArgs} from '@shopify/hydrogen';
import type {ProductConnection, CollectionConnection} from '@shopify/hydrogen/storefront-api-types';

export async function loader({context}: LoaderFunctionArgs) {
  const {storefront} = context;

  const [productsData, collectionsData] = await Promise.all([
    storefront.query<{products: ProductConnection}>(PRODUCTS_QUERY, {variables: {first: 500}}),
    storefront.query<{collections: CollectionConnection}>(COLLECTIONS_QUERY, {variables: {first: 100}}),
  ]);

  const baseUrl = 'https://aurelia-atelier.vercel.app';

  const productUrls = productsData.products.nodes.map(
    (p: any) => `  <url>
    <loc>${baseUrl}/products/${p.handle}</loc>
    <lastmod>${p.updatedAt || new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>`
  );

  const collectionUrls = collectionsData.collections.nodes.map(
    (c: any) => `  <url>
    <loc>${baseUrl}/collections/${c.handle}</loc>
    <changefreq>weekly</changefreq>
    <priority>0.7</priority>
  </url>`
  );

  const staticUrls = [
    {loc: baseUrl, priority: '1.0'},
    {loc: `${baseUrl}/collections`, priority: '0.9'},
    {loc: `${baseUrl}/about`, priority: '0.6'},
    {loc: `${baseUrl}/contact`, priority: '0.5'},
    {loc: `${baseUrl}/journal`, priority: '0.7'},
    {loc: `${baseUrl}/shipping`, priority: '0.4'},
    {loc: `${baseUrl}/privacy`, priority: '0.3'},
    {loc: `${baseUrl}/terms`, priority: '0.3'},
  ].map(
    (u) => `  <url>
    <loc>${u.loc}</loc>
    <changefreq>monthly</changefreq>
    <priority>${u.priority}</priority>
  </url>`
  );

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${staticUrls.join('\n')}
${collectionUrls.join('\n')}
${productUrls.join('\n')}
</urlset>`;

  return new Response(sitemap, {
    headers: {
      'Content-Type': 'application/xml',
      'Cache-Control': 'public, max-age=3600',
    },
  });
}

const PRODUCTS_QUERY = `#graphql
  query SitemapProducts($first: Int!) {
    products(first: $first) {
      nodes {
        handle
        updatedAt
      }
    }
  }
` as const;

const COLLECTIONS_QUERY = `#graphql
  query SitemapCollections($first: Int!) {
    collections(first: $first) {
      nodes {
        handle
      }
    }
  }
` as const;
