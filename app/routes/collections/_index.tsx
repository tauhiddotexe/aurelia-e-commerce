import {Link, type MetaFunction} from 'react-router';
import {type LoaderFunctionArgs} from '@shopify/hydrogen';
import type {CollectionConnection} from '@shopify/hydrogen/storefront-api-types';
import {Image} from '@shopify/hydrogen-react';
import {ScrollReveal} from '~/components/editorial/ScrollReveal';
import {SITE_NAME} from '~/lib/constants';

export const meta: MetaFunction = () => [
  {title: `Collections - ${SITE_NAME}`},
  {name: 'description', content: 'Browse our curated collections of artisan furniture — seating, tables, lighting, and more.'},
];

export async function loader({context}: LoaderFunctionArgs) {
  const {storefront} = context;
  const {collections} = await storefront.query<{collections: CollectionConnection}>(COLLECTIONS_QUERY, {
    variables: {first: 20},
  });
  return {collections: collections.nodes};
}

export default function CollectionsIndex({loaderData}: {loaderData: Awaited<ReturnType<typeof loader>>}) {
  const {collections} = loaderData;

  return (
    <main>
      <section className="bg-ink px-6 py-24 sm:py-32">
        <div className="mx-auto max-w-4xl text-center">
          <ScrollReveal>
            <p className="mb-4 text-xs font-medium uppercase tracking-[0.3em] text-brass">Explore</p>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h1 className="font-display text-5xl font-medium tracking-tight text-white sm:text-6xl md:text-7xl">
              Collections
            </h1>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="mx-auto mt-6 max-w-xl text-base text-white/60 sm:text-lg">
              Thoughtfully curated groupings of artisan furniture, each with its own distinct character and story.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl">
          {collections.length === 0 ? (
            <div className="py-20 text-center">
              <p className="text-graphite">No collections found.</p>
              <Link to="/" className="mt-4 inline-block text-sm font-medium text-brass hover:text-brass-dark">
                Return Home
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {collections.map((collection: any, i: number) => (
                <ScrollReveal key={collection.id} delay={i * 0.1}>
                  <Link
                    to={`/collections/${collection.handle}`}
                    className="group block"
                  >
                    <div className="relative aspect-[4/5] overflow-hidden bg-surface-elevated">
                      {collection.image ? (
                        <Image
                          data={collection.image}
                          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center text-graphite">
                          <span className="text-sm">No image</span>
                        </div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />
                      <div className="absolute bottom-0 left-0 p-6 sm:p-8">
                        <h2 className="font-display text-2xl font-medium text-white sm:text-3xl">
                          {collection.title}
                        </h2>
                        {collection.description && (
                          <p className="mt-2 text-sm text-white/70 line-clamp-2">{collection.description}</p>
                        )}
                      </div>
                    </div>
                  </Link>
                </ScrollReveal>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}

const COLLECTIONS_QUERY = `#graphql
  query Collections($first: Int!) {
    collections(first: $first, sortKey: UPDATED_AT) {
      nodes {
        id
        title
        handle
        description
        image {
          url
          altText
          width
          height
        }
      }
    }
  }
` as const;
