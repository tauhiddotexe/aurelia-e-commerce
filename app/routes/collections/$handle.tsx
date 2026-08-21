import {useLoaderData, useSearchParams, Link} from 'react-router';
import {type LoaderFunctionArgs} from '@shopify/hydrogen';
import {Image} from '@shopify/hydrogen-react';
import {ProductCard} from '~/components/commerce/ProductCard';
import {ScrollReveal} from '~/components/editorial/ScrollReveal';

const SORT_OPTIONS = [
  {label: 'Featured', value: 'collection-default'},
  {label: 'Price: Low to High', value: 'price-ascending'},
  {label: 'Price: High to Low', value: 'price-descending'},
  {label: 'Newest', value: 'created-descending'},
  {label: 'Best Selling', value: 'best-selling'},
] as const;

export async function loader({params, request, context}: LoaderFunctionArgs) {
  const {handle} = params;
  const url = new URL(request.url);
  const sortKey = url.searchParams.get('sort') || 'collection-default';
  const first = 24;
  const after = url.searchParams.get('cursor') || null;

  const collection = await context.storefront.query(COLLECTION_BY_HANDLE_QUERY, {
    variables: {handle: handle!},
  });

  if (!collection?.collection) {
    throw new Response('Collection not found', {status: 404});
  }

  const sortMap: Record<string, string> = {
    'collection-default': 'COLLECTION_DEFAULT',
    'price-ascending': 'PRICE',
    'price-descending': 'REVERSE',
    'created-descending': 'CREATED',
    'best-selling': 'BEST_SELLING',
  };

  const products = await context.storefront.query(COLLECTION_PRODUCTS_QUERY, {
    variables: {
      handle: handle!,
      sortKey: sortMap[sortKey] || 'COLLECTION_DEFAULT',
      first,
      after,
    },
  });

  return {
    collection: collection.collection,
    products: products.collection?.products,
    sortKey,
  };
}

export default function CollectionRoute() {
  const {collection, products, sortKey} = useLoaderData<typeof loader>();
  const [searchParams, setSearchParams] = useSearchParams();

  const pageInfo = products?.pageInfo;
  const productEdges = products?.edges ?? [];
  const hasNextPage = pageInfo?.hasNextPage ?? false;
  const endCursor = pageInfo?.endCursor ?? null;

  function handleSortChange(value: string) {
    const next = new URLSearchParams(searchParams);
    next.set('sort', value);
    next.delete('cursor');
    setSearchParams(next);
  }

  function handleLoadMore() {
    if (!endCursor) return;
    const next = new URLSearchParams(searchParams);
    next.set('cursor', endCursor);
    setSearchParams(next);
  }

  return (
    <div>
      <section className="relative h-[60vh] min-h-[400px] overflow-hidden">
        {collection.image ? (
          <Image
            data={collection.image}
            sizes="100vw"
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="h-full w-full bg-graphite/10" />
        )}
        <div className="absolute inset-0 bg-ink/40" />
        <div className="absolute inset-0 flex items-end px-6 pb-12 md:items-center md:pb-0">
          <div className="mx-auto w-full max-w-7xl">
            <ScrollReveal delay={0.1}>
              <h1 className="font-display text-4xl font-medium leading-[1.05] tracking-tight text-white md:text-6xl lg:text-7xl">
                {collection.title}
              </h1>
            </ScrollReveal>
            {collection.descriptionHtml && (
              <ScrollReveal delay={0.3}>
                <div
                  className="mt-4 max-w-xl text-base leading-relaxed text-white/80"
                  dangerouslySetInnerHTML={{__html: collection.descriptionHtml}}
                />
              </ScrollReveal>
            )}
          </div>
        </div>
      </section>

      {collection.description && !collection.descriptionHtml && (
        <div className="mx-auto max-w-7xl px-6 pt-12">
          <ScrollReveal>
            <p className="max-w-2xl text-base leading-relaxed text-graphite">
              {collection.description}
            </p>
          </ScrollReveal>
        </div>
      )}

      <div className="mx-auto max-w-7xl px-6 pt-10 pb-20">
        <div className="flex flex-col items-start justify-between gap-4 border-b border-border pb-6 sm:flex-row sm:items-center">
          <p className="text-sm text-graphite">
            {products?.productsCount ?? productEdges.length}{' '}
            {(products?.productsCount ?? productEdges.length) === 1 ? 'piece' : 'pieces'}
          </p>
          <div className="flex items-center gap-3">
            <label htmlFor="sort-select" className="text-xs uppercase tracking-widest text-graphite">
              Sort by
            </label>
            <select
              id="sort-select"
              value={sortKey}
              onChange={(e) => handleSortChange(e.target.value)}
              className="border border-border bg-surface px-3 py-2 text-sm text-ink focus:border-brass focus:outline-none"
            >
              {SORT_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {productEdges.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-32 text-center">
            <p className="font-display text-2xl text-graphite">No pieces found</p>
            <p className="mt-2 text-sm text-graphite/70">
              This collection is currently being curated.
            </p>
            <Link
              to="/collections"
              className="mt-8 inline-flex items-center gap-2 border border-brass px-6 py-3 text-sm font-medium text-brass transition-colors hover:bg-brass hover:text-white"
            >
              View All Collections
            </Link>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-2 gap-x-4 gap-y-10 pt-10 md:grid-cols-3 lg:gap-x-6">
              {productEdges.map((edge: any, index: number) => (
                <ScrollReveal key={edge.node.id} delay={Math.min(index * 0.05, 0.4)}>
                  <ProductCard
                    product={{
                      id: edge.node.id,
                      title: edge.node.title,
                      handle: edge.node.handle,
                      price: edge.node.priceRange.minVariantPrice,
                      compareAtPrice: edge.node.priceRange.maxVariantPrice?.amount !== edge.node.priceRange.minVariantPrice?.amount
                        ? edge.node.priceRange.maxVariantPrice
                        : undefined,
                      image: edge.node.featuredImage,
                      availableForSale: edge.node.availableForSale,
                    }}
                  />
                </ScrollReveal>
              ))}
            </div>

            {hasNextPage && (
              <div className="mt-16 flex justify-center">
                <button
                  type="button"
                  onClick={handleLoadMore}
                  className="border border-brass px-8 py-3 text-sm font-medium text-brass transition-colors hover:bg-brass hover:text-white"
                >
                  Load More
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

const COLLECTION_BY_HANDLE_QUERY = `#graphql
  query CollectionByHandle($handle: String!) {
    collection(handle: $handle) {
      id
      title
      description
      descriptionHtml
      image {
        url
        altText
        width
        height
      }
      products(first: 1) {
        productsCount: totalCount
      }
    }
  }
`;

const COLLECTION_PRODUCTS_QUERY = `#graphql
  query CollectionProducts(
    $handle: String!
    $sortKey: CollectionSortKeys
    $first: Int
    $after: String
  ) {
    collection(handle: $handle) {
      productsCount: totalCount
      products(sortKey: $sortKey, first: $first, after: $after) {
        edges {
          node {
            id
            title
            handle
            availableForSale
            priceRange {
              minVariantPrice {
                amount
                currencyCode
              }
              maxVariantPrice {
                amount
                currencyCode
              }
            }
            featuredImage {
              url
              altText
              width
              height
            }
          }
        }
        pageInfo {
          hasNextPage
          endCursor
        }
      }
    }
  }
`;
