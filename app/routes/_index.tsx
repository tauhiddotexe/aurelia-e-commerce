import {Link, type MetaFunction} from 'react-router';
import {type LoaderFunctionArgs} from '@shopify/hydrogen';
import type {ProductConnection, CollectionConnection} from '@shopify/hydrogen/storefront-api-types';
import {ScrollReveal} from '~/components/editorial/ScrollReveal';
import {ProductCard} from '~/components/commerce/ProductCard';
import {SITE_NAME} from '~/lib/constants';

export const meta: MetaFunction = () => [
  {title: `${SITE_NAME} - Curated Artisan Furniture`},
  {
    name: 'description',
    content:
      'Heirloom-quality artisan furniture curated for design-conscious homes. Mid-century modern and contemporary pieces built to last generations.',
  },
];

export async function loader({context}: LoaderFunctionArgs) {
  const {storefront} = context;

  const [productsData, collectionsData] = await Promise.all([
    storefront.query<{products: ProductConnection}>(FEATURED_PRODUCTS_QUERY, {
      variables: {first: 4},
    }),
    storefront.query<{collections: CollectionConnection}>(FEATURED_COLLECTIONS_QUERY, {
      variables: {first: 3},
    }),
  ]);

  const featuredProducts = productsData.products.nodes.map((product) => ({
    id: product.id,
    title: product.title,
    handle: product.handle,
    price: product.priceRange.minVariantPrice,
    compareAtPrice:
      product.priceRange.maxVariantPrice.amount !==
      product.priceRange.minVariantPrice.amount
        ? product.priceRange.maxVariantPrice
        : undefined,
    image: product.featuredImage ?? undefined,
    availableForSale: product.availableForSale,
  }));

  const featuredCollections = collectionsData.collections.nodes.map((collection) => ({
    id: collection.id,
    title: collection.title,
    handle: collection.handle,
    productCount:
      collection.products.nodes.length > 0
        ? collection.products.nodes.length
        : 0,
    image: collection.image ?? undefined,
  }));

  return {featuredProducts, featuredCollections};
}

const COLLECTION_GRADIENTS = [
  'from-ink/70 via-ink/40 to-transparent',
  'from-graphite/70 via-graphite/40 to-transparent',
  'from-ink/60 via-ink/30 to-transparent',
];

export default function HomePage({
  loaderData,
}: {
  loaderData: Awaited<ReturnType<typeof loader>>;
}) {
  const {featuredProducts, featuredCollections} = loaderData;

  return (
    <main className="overflow-hidden">
      <section className="relative flex min-h-dvh items-center justify-center bg-ink px-6">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(196,154,108,0.08)_0%,transparent_70%)]" />
        <div className="relative z-10 mx-auto max-w-4xl text-center">
          <ScrollReveal>
            <p className="mb-6 font-body text-xs font-medium uppercase tracking-[0.3em] text-brass">
              {SITE_NAME}
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h1 className="font-display text-5xl font-medium leading-[1.1] tracking-tight text-white sm:text-6xl md:text-7xl lg:text-8xl">
              Heirloom pieces for{' '}
              <em className="font-display italic text-brass">
                design-conscious
              </em>{' '}
              homes
            </h1>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="mx-auto mt-8 max-w-xl text-base leading-relaxed text-white/60 sm:text-lg">
              Curated artisan furniture where master craftsmanship meets
              considered design. Each piece is selected to elevate your space for
              decades to come.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.3}>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                to="/collections"
                className="inline-flex items-center justify-center bg-brass px-8 py-3.5 text-sm font-medium tracking-wide text-white transition-colors hover:bg-brass/90"
              >
                Explore Collections
              </Link>
              <Link
                to="/journal"
                className="inline-flex items-center justify-center border border-white/30 px-8 py-3.5 text-sm font-medium tracking-wide text-white transition-colors hover:border-white/60 hover:text-white"
              >
                Read Journal
              </Link>
            </div>
          </ScrollReveal>
        </div>
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2">
          <ScrollReveal delay={0.5}>
            <div className="flex flex-col items-center gap-2 text-white/40">
              <span className="text-xs uppercase tracking-widest">Scroll</span>
              <div className="h-10 w-px bg-white/20" />
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="bg-cotton px-6 py-24 sm:py-32 md:py-40">
        <div className="mx-auto max-w-3xl text-center">
          <ScrollReveal>
            <blockquote className="font-display text-3xl font-medium leading-snug tracking-tight text-ink sm:text-4xl md:text-5xl">
              &ldquo;We believe furniture should outlive trends &mdash; crafted
              with intention, inherited with pride.&rdquo;
            </blockquote>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <p className="mt-8 font-body text-sm font-medium uppercase tracking-[0.2em] text-graphite">
              &mdash; The Founders of {SITE_NAME}
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <ScrollReveal>
            <div className="mb-12 flex items-end justify-between">
              <div>
                <p className="mb-3 font-body text-xs font-medium uppercase tracking-[0.3em] text-brass">
                  Shop by Room
                </p>
                <h2 className="font-display text-4xl font-medium tracking-tight text-ink sm:text-5xl">
                  Featured Collections
                </h2>
              </div>
              <Link
                to="/collections"
                className="hidden text-sm font-medium text-graphite underline underline-offset-4 transition-colors hover:text-ink sm:inline-block"
              >
                View all
              </Link>
            </div>
          </ScrollReveal>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {featuredCollections.map((collection, index) => (
              <ScrollReveal key={collection.id} delay={index * 0.1}>
                <Link
                  to={`/collections/${collection.handle}`}
                  className="group relative block aspect-[4/5] overflow-hidden"
                >
                  {collection.image ? (
                    <img
                      src={collection.image.url}
                      alt={collection.image.altText || collection.title}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center bg-graphite/10">
                      <span className="font-display text-2xl text-graphite/40">
                        {collection.title}
                      </span>
                    </div>
                  )}
                  <div
                    className={`absolute inset-0 bg-gradient-to-t ${COLLECTION_GRADIENTS[index % COLLECTION_GRADIENTS.length]}`}
                  />
                  <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                    <h3 className="font-display text-2xl font-medium text-white sm:text-3xl">
                      {collection.title}
                    </h3>
                    <p className="mt-1 text-sm text-white/60">
                      {collection.productCount}{' '}
                      {collection.productCount === 1 ? 'piece' : 'pieces'}
                    </p>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-cotton px-6 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <ScrollReveal>
            <div className="mb-12 flex items-end justify-between">
              <div>
                <p className="mb-3 font-body text-xs font-medium uppercase tracking-[0.3em] text-brass">
                  The Collection
                </p>
                <h2 className="font-display text-4xl font-medium tracking-tight text-ink sm:text-5xl">
                  Featured Pieces
                </h2>
              </div>
              <Link
                to="/collections/all"
                className="hidden text-sm font-medium text-graphite underline underline-offset-4 transition-colors hover:text-ink sm:inline-block"
              >
                View all
              </Link>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
            {featuredProducts.map((product, index) => (
              <ScrollReveal key={product.id} delay={index * 0.1}>
                <ProductCard product={product} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink px-6 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <ScrollReveal>
            <p className="mb-4 text-center font-body text-xs font-medium uppercase tracking-[0.3em] text-brass">
              Our Promise
            </p>
            <h2 className="mb-16 text-center font-display text-4xl font-medium tracking-tight text-white sm:text-5xl">
              Built on Belief
            </h2>
          </ScrollReveal>

          <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-16">
            <ScrollReveal delay={0}>
              <div className="text-center">
                <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center border border-brass/30">
                  <svg
                    className="h-7 w-7 text-brass"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
                    />
                  </svg>
                </div>
                <h3 className="font-display text-2xl font-medium text-white">
                  Curated
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/50">
                  Every piece is hand-selected by our design team for its
                  craftsmanship, material integrity, and enduring aesthetic. We
                  say no far more than we say yes.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.1}>
              <div className="text-center">
                <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center border border-brass/30">
                  <svg
                    className="h-7 w-7 text-brass"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <h3 className="font-display text-2xl font-medium text-white">
                  Made to Last
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/50">
                  Solid hardwoods, hand-finished metals, and time-honored joinery
                  techniques. Our furniture is built to be passed down, not
                  thrown away.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <div className="text-center sm:col-span-2 lg:col-span-1">
                <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center border border-brass/30">
                  <svg
                    className="h-7 w-7 text-brass"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0H21a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25zM6.75 12h.008v.008H6.75V12zm0 3h.008v.008H6.75V15zm0 3h.008v.008H6.75V18z"
                    />
                  </svg>
                </div>
                <h3 className="font-display text-2xl font-medium text-white">
                  White-Glove Delivery
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/50">
                  Complimentary in-home delivery with full setup and packaging
                  removal. Our team handles every detail so you can enjoy the
                  moment it arrives.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <div className="mx-auto max-w-2xl text-center">
          <ScrollReveal>
            <p className="mb-3 font-body text-xs font-medium uppercase tracking-[0.3em] text-brass">
              Stay Connected
            </p>
            <h2 className="font-display text-3xl font-medium tracking-tight text-ink sm:text-4xl">
              Join the Atelier
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-graphite">
              New arrivals, behind-the-scenes stories from our maker community,
              and early access to limited editions.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="mt-8 flex flex-col gap-3 sm:flex-row"
            >
              <input
                type="email"
                placeholder="Your email address"
                required
                className="flex-1 border border-graphite/20 bg-transparent px-5 py-3.5 text-sm text-ink placeholder:text-graphite/50 focus:border-brass focus:outline-none"
              />
              <button
                type="submit"
                className="bg-ink px-8 py-3.5 text-sm font-medium tracking-wide text-white transition-colors hover:bg-graphite"
              >
                Subscribe
              </button>
            </form>
            <p className="mt-4 text-xs text-graphite/60">
              Unsubscribe anytime. We respect your inbox.
            </p>
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
}

const FEATURED_PRODUCTS_QUERY = `#graphql
  query FeaturedProducts($first: Int!) {
    products(first: $first, sortKey: BEST_SELLING) {
      nodes {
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
  }
` as const;

const FEATURED_COLLECTIONS_QUERY = `#graphql
  query FeaturedCollections($first: Int!) {
    collections(first: $first, sortKey: UPDATED_AT) {
      nodes {
        id
        title
        handle
        image {
          url
          altText
          width
          height
        }
        products(first: 1) {
          nodes {
            id
          }
        }
      }
    }
  }
` as const;
