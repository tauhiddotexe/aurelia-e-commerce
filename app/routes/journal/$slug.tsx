import {useLoaderData, Link, type MetaFunction} from 'react-router';
import {type LoaderFunctionArgs} from '@shopify/hydrogen';
import {Image} from '@shopify/hydrogen-react';
import {sanityClient} from '~/lib/sanity.client';
import {ARTICLE_QUERY} from '~/lib/sanity.queries';
import {ScrollReveal} from '~/components/editorial/ScrollReveal';
import {SITE_NAME} from '~/lib/constants';

interface ArticleData {
  _id: string;
  title: string;
  slug: {current: string};
  excerpt: string;
  publishedAt: string;
  author: {
    name: string;
    image?: {asset?: {url: string}};
    bio?: string;
  };
  category: string;
  body?: any;
  mainImage?: {
    asset?: {url: string; metadata?: {dimensions?: {width: number; height: number}}};
    alt?: string;
  };
  seo?: {
    title?: string;
    description?: string;
    image?: string;
  };
}

interface RelatedArticle {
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

export const meta: MetaFunction<typeof loader> = ({data}) => {
  if (!data?.article) {
    return [{title: `Article Not Found — ${SITE_NAME}`}];
  }

  const title = data.article.seo?.title || `${data.article.title} — ${SITE_NAME}`;
  const description =
    data.article.seo?.description || data.article.excerpt || '';

  return [
    {title},
    {name: 'description', content: description},
    {property: 'og:title', content: title},
    {property: 'og:description', content: description},
    {property: 'og:type', content: 'article'},
    ...(data.article.mainImage?.asset?.url
      ? [{property: 'og:image', content: data.article.mainImage.asset.url}]
      : []),
  ];
};

const RELATED_ARTICLES_QUERY = `
  *[_type == "article" && slug.current != $slug] | order(publishedAt desc)[0...3] {
    _id,
    title,
    slug,
    excerpt,
    publishedAt,
    author->{
      name,
      image
    },
    category,
    mainImage{
      asset->{
        url,
        metadata {
          dimensions
        }
      },
      alt
    }
  }
`;

export async function loader({params, context}: LoaderFunctionArgs) {
  const {slug} = params;

  const article = await sanityClient.fetch<ArticleData>(ARTICLE_QUERY, {slug});

  if (!article) {
    throw new Response('Article not found', {status: 404});
  }

  const relatedArticles = await sanityClient.fetch(RELATED_ARTICLES_QUERY, {slug});

  return {article, relatedArticles};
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

export function jsonLd({data}: {data: {article?: ArticleData}}) {
  const article = data?.article;
  if (!article) return null;

  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.excerpt,
    datePublished: article.publishedAt,
    author: article.author
      ? {
          '@type': 'Person',
          name: article.author.name,
        }
      : undefined,
    image: article.mainImage?.asset?.url,
    publisher: {
      '@type': 'Organization',
      name: SITE_NAME,
    },
  };
}

export default function ArticlePage() {
  const {article, relatedArticles} = useLoaderData<typeof loader>();

  return (
    <>
      <section className="px-6 pb-24 pt-8 md:pt-12">
        <div className="mx-auto max-w-4xl">
          <ScrollReveal>
            <nav className="mb-8 text-sm text-graphite">
              <Link to="/journal" className="transition-colors hover:text-brass">
                Journal
              </Link>
              <span className="mx-2 text-graphite/40">/</span>
              <span className="text-ink">{article.title}</span>
            </nav>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <header className="mb-10">
              <span className="mb-4 inline-block text-xs font-medium uppercase tracking-widest text-brass">
                {article.category}
              </span>
              <h1 className="font-display text-4xl font-medium leading-[1.1] tracking-tight text-ink md:text-5xl lg:text-6xl">
                {article.title}
              </h1>
              <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-graphite">
                {article.author && (
                  <div className="flex items-center gap-2">
                    {article.author.image?.asset?.url && (
                      <img
                        src={article.author.image.asset.url}
                        alt={article.author.name}
                        className="h-8 w-8 rounded-full object-cover"
                      />
                    )}
                    <span className="font-medium text-ink">{article.author.name}</span>
                  </div>
                )}
                <span className="h-1 w-1 rounded-full bg-graphite/40" />
                <time dateTime={article.publishedAt}>
                  {formatDate(article.publishedAt)}
                </time>
                <span className="h-1 w-1 rounded-full bg-graphite/40" />
                <span>{readingTime(article.excerpt)}</span>
              </div>
            </header>
          </ScrollReveal>
        </div>

        {article.mainImage?.asset?.url && (
          <ScrollReveal delay={0.2}>
            <div className="mx-auto max-w-6xl">
              <div className="relative aspect-[16/9] overflow-hidden bg-cotton md:aspect-[21/9]">
                <Image
                  data={{
                    url: article.mainImage.asset.url,
                    altText: article.mainImage.alt || article.title,
                    width: article.mainImage.asset.metadata?.dimensions?.width || 1920,
                    height: article.mainImage.asset.metadata?.dimensions?.height || 820,
                  }}
                  sizes="100vw"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </ScrollReveal>
        )}

        <div className="mx-auto mt-12 max-w-3xl md:mt-16">
          <ScrollReveal delay={0.3}>
            <div className="prose-aurelia">
              {article.body ? (
                article.body.map((block: any, i: number) => {
                  if (block._type === 'block') {
                    const Tag = block.style === 'h2' ? 'h2' : block.style === 'h3' ? 'h3' : 'p';
                    const className =
                      Tag === 'h2'
                        ? 'font-display text-2xl font-medium tracking-tight text-ink mt-10 mb-4'
                        : Tag === 'h3'
                          ? 'font-display text-xl font-medium tracking-tight text-ink mt-8 mb-3'
                          : 'text-base leading-relaxed text-graphite mb-4';
                    return <Tag key={i} className={className}>{block.children?.map((c: any) => c.text).join('')}</Tag>;
                  }
                  if (block._type === 'image' && block.asset?.url) {
                    return (
                      <img
                        key={i}
                        src={block.asset.url}
                        alt={block.alt || ''}
                        className="my-8 w-full"
                      />
                    );
                  }
                  return null;
                })
              ) : (
                <p className="text-base leading-relaxed text-graphite">{article.excerpt}</p>
              )}
            </div>
          </ScrollReveal>

          {article.author && (
            <ScrollReveal delay={0.1}>
              <div className="mt-16 border-t border-border pt-10">
                <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
                  {article.author.image?.asset?.url && (
                    <img
                      src={article.author.image.asset.url}
                      alt={article.author.name}
                      className="h-16 w-16 flex-shrink-0 rounded-full object-cover"
                    />
                  )}
                  <div>
                    <h3 className="font-display text-xl font-medium text-ink">
                      {article.author.name}
                    </h3>
                    {article.author.bio && (
                      <p className="mt-2 text-sm leading-relaxed text-graphite">
                        {article.author.bio}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </ScrollReveal>
          )}
        </div>
      </section>

      {relatedArticles && relatedArticles.length > 0 && (
        <section className="border-t border-border bg-cotton/50 px-6 py-16 md:py-24">
          <div className="mx-auto max-w-7xl">
            <ScrollReveal>
              <h2 className="mb-10 font-display text-3xl font-medium tracking-tight text-ink">
                Continue Reading
              </h2>
            </ScrollReveal>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {relatedArticles.map((related: RelatedArticle, index: number) => (
                <ScrollReveal key={related._id} delay={Math.min(index * 0.1, 0.3)}>
                  <Link
                    to={`/journal/${related.slug.current}`}
                    className="group block"
                  >
                    <div className="relative aspect-[4/5] overflow-hidden bg-cotton">
                      {related.mainImage?.asset?.url ? (
                        <Image
                          data={{
                            url: related.mainImage.asset.url,
                            altText: related.mainImage.alt || related.title,
                            width: related.mainImage.asset.metadata?.dimensions?.width || 600,
                            height: related.mainImage.asset.metadata?.dimensions?.height || 750,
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
                        {related.category}
                      </span>
                      <h3 className="font-display text-lg font-medium leading-snug tracking-tight text-ink transition-colors group-hover:text-brass">
                        {related.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-graphite line-clamp-2">
                        {related.excerpt}
                      </p>
                      <div className="mt-3 flex items-center gap-3 text-xs text-graphite">
                        <time dateTime={related.publishedAt}>
                          {formatDate(related.publishedAt)}
                        </time>
                        <span className="h-1 w-1 rounded-full bg-graphite/40" />
                        <span>{readingTime(related.excerpt)}</span>
                      </div>
                    </div>
                  </Link>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
