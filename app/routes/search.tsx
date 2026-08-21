import {Link, type MetaFunction, useSearchParams, useNavigate} from 'react-router';
import {type LoaderFunctionArgs} from '@shopify/hydrogen';
import type {ProductConnection} from '@shopify/hydrogen/storefront-api-types';
import {useState, useEffect, useRef} from 'react';
import {ProductCard} from '~/components/commerce/ProductCard';
import {ScrollReveal} from '~/components/editorial/ScrollReveal';
import {SITE_NAME} from '~/lib/constants';

export const meta: MetaFunction = () => [
  {title: `Search - ${SITE_NAME}`},
  {name: 'description', content: 'Search our curated collection of artisan furniture.'},
];

export async function loader({request, context}: LoaderFunctionArgs) {
  const url = new URL(request.url);
  const query = url.searchParams.get('q') || '';
  const {storefront} = context;

  if (!query.trim()) {
    return {products: [], query: ''};
  }

  const {products} = await storefront.query<{products: ProductConnection}>(SEARCH_QUERY, {
    variables: {query: `title:${query}*`, first: 20},
  });

  return {products: products.nodes, query};
}

const POPULAR_SEARCHES = ['Sofa', 'Dining Table', 'Lamp', 'Chair', 'Walnut'];

export default function SearchPage({loaderData}: {loaderData: Awaited<ReturnType<typeof loader>>}) {
  const {products, query: initialQuery} = loaderData;
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [inputValue, setInputValue] = useState(initialQuery);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setInputValue(initialQuery);
  }, [initialQuery]);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim()) {
      navigate(`/search?q=${encodeURIComponent(inputValue.trim())}`);
    }
  };

  return (
    <main>
      <section className="bg-ink px-6 py-20 sm:py-28">
        <div className="mx-auto max-w-2xl text-center">
          <ScrollReveal>
            <h1 className="font-display text-4xl font-medium tracking-tight text-white sm:text-5xl md:text-6xl">
              Search
            </h1>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <form onSubmit={handleSubmit} className="mt-8">
              <div className="relative">
                <input
                  ref={inputRef}
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Search for furniture..."
                  className="w-full bg-white/10 px-6 py-4 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-brass text-lg"
                />
                <button
                  type="submit"
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-white/60 hover:text-white"
                >
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
                  </svg>
                </button>
              </div>
            </form>
          </ScrollReveal>
          {!initialQuery && (
            <ScrollReveal delay={0.2}>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <span className="text-xs text-white/40">Popular:</span>
                {POPULAR_SEARCHES.map((term) => (
                  <Link
                    key={term}
                    to={`/search?q=${encodeURIComponent(term)}`}
                    className="rounded-full border border-white/20 px-4 py-1.5 text-xs text-white/60 transition-colors hover:border-white/40 hover:text-white"
                  >
                    {term}
                  </Link>
                ))}
              </div>
            </ScrollReveal>
          )}
        </div>
      </section>

      {initialQuery && (
        <section className="px-6 py-16 sm:py-20">
          <div className="mx-auto max-w-7xl">
            <p className="mb-8 text-sm text-graphite">
              {products.length} {products.length === 1 ? 'result' : 'results'} for &ldquo;{initialQuery}&rdquo;
            </p>
            {products.length === 0 ? (
              <div className="py-20 text-center">
                <p className="text-lg text-graphite">No products found matching your search.</p>
                <p className="mt-2 text-sm text-graphite/70">Try a different search term or browse our collections.</p>
                <Link to="/collections" className="mt-6 inline-block text-sm font-medium text-brass hover:text-brass-dark">
                  Browse Collections
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-4">
                {products.map((product: any) => (
                  <ProductCard
                    key={product.id}
                    product={{
                      id: product.id,
                      title: product.title,
                      handle: product.handle,
                      price: product.priceRange.minVariantPrice,
                      image: product.featuredImage ?? undefined,
                      availableForSale: product.availableForSale,
                    }}
                  />
                ))}
              </div>
            )}
          </div>
        </section>
      )}
    </main>
  );
}

const SEARCH_QUERY = `#graphql
  query SearchProducts($query: String!, $first: Int!) {
    products(query: $query, first: $first) {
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
