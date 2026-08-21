import {useLoaderData, Link, type MetaFunction} from 'react-router';
import {type LoaderFunctionArgs} from '@shopify/hydrogen';
import {Image} from '@shopify/hydrogen-react';
import {sanityClient} from '~/lib/sanity.client';
import {ARTICLES_QUERY} from '~/lib/sanity.queries';
import {ScrollReveal} from '~/components/editorial/ScrollReveal';
import {SITE_NAME} from '~/lib/constants';

export const meta: MetaFunction = () => [
  {title: `Journal — ${SITE_NAME}`},
  {
    name: 'description',
    content: 'Design stories, artisan profiles, and curated inspiration from the world of heirloom furniture.',
  },
];

interface Article {
  _id: string;
  title: string;
  slug: {current: string};
  excerpt: string;
  publishedAt: string;
  author: {
    name: string;
    image?: {asset?: {url: string}};
  };
  category: string;
  mainImage?: {
    asset?: {url: string; metadata?: {dimensions?: {width: number; height: number}}};
    alt?: string;
  };
}

const ARTICLES_PER_PAGE = 9;

export async function loader({request}: LoaderFunctionArgs) {
  const url = new URL(request.url);
  const page = parseInt(url.searchParams.get('page') || '1', 10);

  const allArticles = await sanityClient.fetch<Article[]>(ARTICLES_QUERY);
  const totalArticles = allArticles.length;
  const totalPages = Math.ceil(totalArticles / ARTICLES_PER_PAGE);
  const safePage = Math.max(1, Math.min(page, totalPages || 1));

  const start = (safePage - 1) * ARTICLES_PER_PAGE;
  const articles = allArticles.slice(start, start + ARTICLES_PER_PAGE);

  return {
    articles,
    pagination: {
      page: safePage,
      totalPages,
      hasNextPage: safePage < totalPages,
      hasPrevPage: safePage > 1,
    },
  };
}

function readingTime(excerpt: string): string {
  const words = excerpt.split(/\s+/).length;
  const minutes = Math.max(1, Math.round(words / 200));
  return `${minutes} min read`;
}

function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export default function JournalIndex() {
  const {articles, pagination} = useLoaderData<typeof loader>();

  if (articles.length === 0) {
    return (
      <div className="flex min-h-[60dvh] flex-col items-center justify-center px-6">
        <h1 className="font-display text-5xl font-medium tracking-tight text-ink md:text-6xl">
          Journal
        </h1>
        <p className="mt-6 text-lg text-graphite">
          No articles published yet. Check back soon for design stories and inspiration.
        </p>
      </div>
    );
  }

  const [featured, ...remaining] = articles;

  return (
    <section className="px-6 pb-24 pt-16 md:pt-24">
      <div className="mx-auto max-w-7xl">
        <ScrollReveal>
          <header className="mb-16 max-w-2xl">
            <h1 className="font-display text-5xl font-medium tracking-tight text-ink md:text-6xl lg:text-7xl">
              Journal
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-graphite">
              Design stories, artisan profiles, and curated inspiration from the world of heirloom
              furniture.
            </p>
          </header>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <Link
            to={`/journal/${featured.slug.current}`}
            className="group mb-16 grid gap-8 md:grid-cols-2"
          >
            <div className="relative aspect-[4/3] overflow-hidden bg-cotton md:aspect-[16/10]">
              {featured.mainImage?.asset?.url ? (
                <Image
                  data={{
                    url: featured.mainImage.asset.url,
                    altText: featured.mainImage.alt || featured.title,
                    width: featured.mainImage.asset.metadata?.dimensions?.width || 1200,
                    height: featured.mainImage.asset.metadata?.dimensions?.height || 750,
                  }}
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              ) : (
                <div className="flex h-full items-center justify-center text-graphite">
                  <span className="text-sm">No image</span>
                </div>
              )}
            </div>

            <div className="flex flex-col justify-center">
              <span className="mb-4 inline-block text-xs font-medium uppercase tracking-widest text-brass">
                {featured.category}
              </span>
              <h2 className="font-display text-3xl font-medium leading-snug tracking-tight text-ink transition-colors group-hover:text-brass md:text-4xl lg:text-5xl">
                {featured.title}
              </h2>
              <p className="mt-4 max-w-lg text-base leading-relaxed text-graphite">
                {featured.excerpt}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-graphite">
                {featured.author && (
                  <div className="flex items-center gap-2">
                    {featured.author.image?.asset?.url && (
                      <img
                        src={featured.author.image.asset.url}
                        alt={featured.author.name}
                        className="h-7 w-7 rounded-full object-cover"
                      />
                    )}
                    <span>{featured.author.name}</span>
                  </div>
                )}
                <span className="hidden h-1 w-1 rounded-full bg-graphite/40 md:inline-block" />
                <time dateTime={featured.publishedAt}>
                  {formatDate(featured.publishedAt)}
                </time>
                <span className="hidden h-1 w-1 rounded-full bg-graphite/40 md:inline-block" />
                <span>{readingTime(featured.excerpt)}</span>
              </div>
            </div>
          </Link>
        </ScrollReveal>

        {remaining.length > 0 && (
          <div className="columns-1 gap-6 space-y-6 sm:columns-2 lg:columns-3">
            {remaining.map((article, index) => (
              <ScrollReveal key={article._id} delay={Math.min(index * 0.05, 0.3)}>
                <Link
                  to={`/journal/${article.slug.current}`}
                  className="group block break-inside-avoid"
                >
                  <div className="relative aspect-[4/5] overflow-hidden bg-cotton">
                    {article.mainImage?.asset?.url ? (
                      <Image
                        data={{
                          url: article.mainImage.asset.url,
                          altText: article.mainImage.alt || article.title,
                          width: article.mainImage.asset.metadata?.dimensions?.width || 600,
                          height: article.mainImage.asset.metadata?.dimensions?.height || 750,
                        }}
                        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-graphite">
                        <span className="text-sm">No image</span>
                      </div>
                    )}
                  </div>

                  <div className="mt-4">
                    <span className="mb-2 inline-block text-xs font-medium uppercase tracking-widest text-brass">
                      {article.category}
                    </span>
                    <h3 className="font-display text-xl font-medium leading-snug tracking-tight text-ink transition-colors group-hover:text-brass md:text-2xl">
                      {article.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-graphite line-clamp-2">
                      {article.excerpt}
                    </p>
                    <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-graphite">
                      {article.author && (
                        <div className="flex items-center gap-1.5">
                          {article.author.image?.asset?.url && (
                            <img
                              src={article.author.image.asset.url}
                              alt={article.author.name}
                              className="h-5 w-5 rounded-full object-cover"
                            />
                          )}
                          <span>{article.author.name}</span>
                        </div>
                      )}
                      <span className="h-1 w-1 rounded-full bg-graphite/40" />
                      <time dateTime={article.publishedAt}>
                        {formatDate(article.publishedAt)}
                      </time>
                      <span className="h-1 w-1 rounded-full bg-graphite/40" />
                      <span>{readingTime(article.excerpt)}</span>
                    </div>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        )}

        {pagination.totalPages > 1 && (
          <ScrollReveal delay={0.2}>
            <nav className="mt-20 flex items-center justify-center gap-2">
              {pagination.hasPrevPage && (
                <Link
                  to={`/journal?page=${pagination.page - 1}`}
                  className="inline-flex items-center gap-1 border border-border px-4 py-2 text-sm font-medium text-graphite transition-colors hover:border-ink hover:text-ink"
                >
                  ← Previous
                </Link>
              )}

              {Array.from({length: pagination.totalPages}, (_, i) => i + 1).map((p) => (
                <Link
                  key={p}
                  to={`/journal?page=${p}`}
                  className={`inline-flex h-10 w-10 items-center justify-center text-sm font-medium transition-colors ${
                    p === pagination.page
                      ? 'border border-brass bg-brass text-white'
                      : 'border border-border text-graphite hover:border-ink hover:text-ink'
                  }`}
                >
                  {p}
                </Link>
              ))}

              {pagination.hasNextPage && (
                <Link
                  to={`/journal?page=${pagination.page + 1}`}
                  className="inline-flex items-center gap-1 border border-border px-4 py-2 text-sm font-medium text-graphite transition-colors hover:border-ink hover:text-ink"
                >
                  Next →
                </Link>
              )}
            </nav>
          </ScrollReveal>
        )}
      </div>
    </section>
  );
}
