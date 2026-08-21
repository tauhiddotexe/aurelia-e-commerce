import {useState, useId} from 'react';
import {type LoaderFunctionArgs, type MetaFunction, useLoaderData, Link} from 'react-router';
import {useCart, type CartLineInput} from '@shopify/hydrogen';
import {Image, Money, ShopPayButton} from '@shopify/hydrogen-react';
import {ScrollReveal} from '~/components/editorial/ScrollReveal';
import {ProductCard} from '~/components/commerce/ProductCard';
import {SITE_NAME, SITE_URL} from '~/lib/constants';
import {cn} from '~/lib/utils';

interface ProductImage {
  url: string;
  altText: string | null;
  width: number;
  height: number;
}

interface ProductVariant {
  id: string;
  title: string;
  availableForSale: boolean;
  priceV2: {
    amount: string;
    currencyCode: string;
  };
  compareAtPriceV2?: {
    amount: string;
    currencyCode: string;
  };
  selectedOptions: {
    name: string;
    value: string;
  }[];
  image?: ProductImage;
  product: {
    title: string;
    handle: string;
  };
}

interface ProductOption {
  name: string;
  values: string[];
}

interface Product {
  id: string;
  title: string;
  handle: string;
  description: string;
  descriptionHtml: string;
  vendor: string;
  tags: string[];
  options: ProductOption[];
  images: {
    nodes: ProductImage[];
  };
  variants: {
    nodes: ProductVariant[];
  };
  priceRange: {
    minVariantPrice: {
      amount: string;
      currencyCode: string;
    };
    maxVariantPrice: {
      amount: string;
      currencyCode: string;
    };
  };
  compareAtPriceRange: {
    minVariantPrice: {
      amount: string;
      currencyCode: string;
    };
  };
  collection?: {
    title: string;
    handle: string;
  };
}

export const meta: MetaFunction<typeof loader> = ({data}) => {
  const product = data?.product;
  if (!product) return [{title: 'Product Not Found'}];

  const description = product.descriptionHtml
    .replace(/<[^>]*>/g, '')
    .trim()
    .slice(0, 160);

  const imageUrl = product.images.nodes[0]?.url;

  return [
    {title: `${product.title} | ${SITE_NAME}`},
    {name: 'description', content: description},
    {property: 'og:title', content: `${product.title} | ${SITE_NAME}`},
    {property: 'og:description', content: description},
    {property: 'og:type', content: 'product'},
    {property: 'og:url', content: `${SITE_URL}/products/${product.handle}`},
    ...(imageUrl ? [{property: 'og:image', content: imageUrl}] : []),
    {
      property: 'product:price:amount',
      content: product.priceRange.minVariantPrice.amount,
    },
    {
      property: 'product:price:currency',
      content: product.priceRange.minVariantPrice.currencyCode,
    },
    {name: 'twitter:card', content: 'summary_large_image'},
    {name: 'twitter:title', content: `${product.title} | ${SITE_NAME}`},
    {name: 'twitter:description', content: description},
    ...(imageUrl ? [{name: 'twitter:image', content: imageUrl}] : []),
  ];
};

export async function loader({params, request, context}: LoaderFunctionArgs) {
  const {handle} = params;

  if (!handle) {
    throw new Response('Product handle is required', {status: 400});
  }

  const {storefront} = context;

  const {product} = await storefront.query(PRODUCT_BY_HANDLE_QUERY, {
    variables: {handle},
    cache: storefront.CacheLong(),
  });

  if (!product) {
    throw new Response('Product not found', {status: 404, statusText: 'Not Found'});
  }

  let relatedProducts: Product[] = [];

  if (product.collection) {
    const {collection} = await storefront.query(RELATED_PRODUCTS_QUERY, {
      variables: {
        collectionHandle: product.collection.handle,
        productId: product.id,
      },
      cache: storefront.CacheLong(),
    });

    if (collection) {
      relatedProducts = collection.products.nodes;
    }
  }

  const selectedVariantId = new URL(request.url).searchParams.get('variant');

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.title,
    description: product.description,
    image: product.images.nodes.map((img) => img.url),
    brand: {
      '@type': 'Brand',
      name: product.vendor,
    },
    sku: product.variants.nodes[0]?.id,
    offers: {
      '@type': 'AggregateOffer',
      priceCurrency: product.priceRange.minVariantPrice.currencyCode,
      lowPrice: product.priceRange.minVariantPrice.amount,
      highPrice: product.priceRange.maxVariantPrice.amount,
      availability: product.variants.nodes.some((v) => v.availableForSale)
        ? 'https://schema.org/InStock'
        : 'https://schema.org/OutOfStock',
      url: `${SITE_URL}/products/${product.handle}`,
    },
    ...(product.collection
      ? {
          category: product.collection.title,
        }
      : {}),
  };

  return {
    product,
    relatedProducts,
    selectedVariantId,
    jsonLd,
  };
}

function Accordion({title, children, defaultOpen = false}: {title: string; children: React.ReactNode; defaultOpen?: boolean}) {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const contentId = useId();

  return (
    <div className="border-b border-graphite/20">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full items-center justify-between py-5 text-left"
        aria-expanded={isOpen}
        aria-controls={contentId}
      >
        <span className="font-display text-lg font-medium text-ink">{title}</span>
        <span className="relative h-5 w-5 flex-shrink-0">
          <span
            className={cn(
              'absolute left-1/2 top-1/2 h-px w-3 -translate-x-1/2 -translate-y-1/2 bg-ink transition-transform duration-300',
              isOpen && 'rotate-0',
              !isOpen && 'rotate-0',
            )}
          />
          <span
            className={cn(
              'absolute left-1/2 top-1/2 h-3 w-px -translate-x-1/2 -translate-y-1/2 bg-ink transition-transform duration-300',
              isOpen && 'rotate-0',
              !isOpen && 'rotate-0',
            )}
          />
          <span
            className={cn(
              'absolute left-1/2 top-1/2 h-px w-3 -translate-x-1/2 -translate-y-1/2 bg-ink transition-transform duration-300',
              isOpen ? 'rotate-45' : 'rotate-0',
            )}
          />
        </span>
      </button>
      <div
        id={contentId}
        role="region"
        className={cn(
          'overflow-hidden transition-all duration-500 ease-in-out',
          isOpen ? 'max-h-[500px] pb-5 opacity-100' : 'max-h-0 opacity-0',
        )}
      >
        <div className="text-sm leading-relaxed text-graphite">{children}</div>
      </div>
    </div>
  );
}

function QuantitySelector({
  value,
  onChange,
  min = 1,
  max = 10,
}: {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
}) {
  return (
    <div className="flex items-center border border-graphite/20">
      <button
        type="button"
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
        className="flex h-11 w-11 items-center justify-center text-ink transition-colors hover:bg-cotton disabled:cursor-not-allowed disabled:opacity-30"
        aria-label="Decrease quantity"
      >
        −
      </button>
      <span className="flex h-11 w-12 items-center justify-center border-x border-graphite/20 text-sm font-medium text-ink">
        {value}
      </span>
      <button
        type="button"
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
        className="flex h-11 w-11 items-center justify-center text-ink transition-colors hover:bg-cotton disabled:cursor-not-allowed disabled:opacity-30"
        aria-label="Increase quantity"
      >
        +
      </button>
    </div>
  );
}

export default function ProductDetail() {
  const {product, relatedProducts, selectedVariantId, jsonLd} = useLoaderData<typeof loader>();
  const {linesAdd, lines, cart} = useCart();
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>(() => {
    const initial: Record<string, string> = {};
    product.options.forEach((option) => {
      initial[option.name] = option.values[0];
    });
    return initial;
  });
  const [quantity, setQuantity] = useState(1);
  const [isAdding, setIsAdding] = useState(false);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const selectedVariant = product.variants.nodes.find((variant) =>
    variant.selectedOptions.every((option) => selectedOptions[option.name] === option.value),
  );

  const handleOptionChange = (optionName: string, value: string) => {
    setSelectedOptions((prev) => ({...prev, [optionName]: value}));
    const variant = product.variants.nodes.find((v) =>
      v.selectedOptions.every((o) => (o.name === optionName ? o.value === value : selectedOptions[o.name] === o.value)),
    );
    if (variant?.image) {
      const index = product.images.nodes.findIndex((img) => img.url === variant.image!.url);
      if (index !== -1) setActiveImageIndex(index);
    }
  };

  const handleAddToCart = async () => {
    if (!selectedVariant) return;
    setIsAdding(true);

    const lineItems: CartLineInput[] = [
      {
        merchandiseId: selectedVariant.id,
        quantity,
        selectedOptions: selectedVariant.selectedOptions,
      },
    ];

    await linesAdd(lineItems);
    setTimeout(() => setIsAdding(false), 1500);
  };

  const isAvailable = selectedVariant?.availableForSale ?? false;
  const currentImage = product.images.nodes[activeImageIndex] ?? product.images.nodes[0];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{__html: JSON.stringify(jsonLd)}}
      />

      <main className="bg-cotton min-h-dvh">
        <div className="mx-auto max-w-7xl px-6 pt-8 pb-24 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex items-center gap-2 text-sm text-graphite">
              <li>
                <Link to="/" className="transition-colors hover:text-ink">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              {product.collection && (
                <>
                  <li>
                    <Link
                      to={`/collections/${product.collection.handle}`}
                      className="transition-colors hover:text-ink"
                    >
                      {product.collection.title}
                    </Link>
                  </li>
                  <li aria-hidden="true">/</li>
                </>
              )}
              <li aria-current="page" className="font-medium text-ink">
                {product.title}
              </li>
            </ol>
          </nav>

          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <ScrollReveal>
              <div className="space-y-4">
                <div className="relative aspect-[4/5] overflow-hidden bg-white">
                  {currentImage ? (
                    <Image
                      data={currentImage}
                      sizes="(min-width: 1024px) 50vw, 100vw"
                      className="h-full w-full object-cover"
                      key={currentImage.url}
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-graphite">
                      <span>No image available</span>
                    </div>
                  )}
                </div>

                {product.images.nodes.length > 1 && (
                  <div className="grid grid-cols-4 gap-3">
                    {product.images.nodes.map((image, index) => (
                      <button
                        key={image.url}
                        type="button"
                        onClick={() => setActiveImageIndex(index)}
                        className={cn(
                          'relative aspect-square overflow-hidden border-2 transition-colors',
                          activeImageIndex === index ? 'border-ink' : 'border-transparent hover:border-graphite/30',
                        )}
                        aria-label={`View ${image.altText || `image ${index + 1}`}`}
                      >
                        <Image
                          data={image}
                          sizes="120px"
                          className="h-full w-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <div className="flex flex-col lg:sticky lg:top-24 lg:self-start">
                <p className="text-xs font-medium uppercase tracking-widest text-brass">{product.vendor}</p>

                <h1 className="mt-3 font-display text-3xl font-medium leading-tight tracking-tight text-ink md:text-4xl lg:text-5xl">
                  {product.title}
                </h1>

                <div className="mt-5 flex items-baseline gap-3">
                  <Money
                    data={selectedVariant?.priceV2 ?? product.priceRange.minVariantPrice}
                    className="font-display text-2xl font-medium text-ink"
                  />
                  {selectedVariant?.compareAtPriceV2 &&
                    selectedVariant.compareAtPriceV2.amount !== selectedVariant.priceV2.amount && (
                      <Money
                        data={selectedVariant.compareAtPriceV2}
                        className="text-lg text-graphite line-through"
                      />
                    )}
                  {!selectedVariant &&
                    product.compareAtPriceRange.minVariantPrice.amount !== '0.0' && (
                      <span className="text-lg text-graphite line-through">
                        ${parseFloat(product.compareAtPriceRange.minVariantPrice.amount).toFixed(2)}
                      </span>
                    )}
                </div>

                {product.options.map((option) => (
                  <div key={option.name} className="mt-8">
                    <p className="mb-3 text-xs font-medium uppercase tracking-widest text-graphite">
                      {option.name}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {option.values.map((value) => {
                        const isAvailableForOption = product.variants.nodes.some(
                          (variant) =>
                            variant.selectedOptions.some((o) => o.name === option.name && o.value === value) &&
                            variant.availableForSale,
                        );

                        return (
                          <button
                            key={value}
                            type="button"
                            onClick={() => handleOptionChange(option.name, value)}
                            disabled={!isAvailableForOption}
                            className={cn(
                              'min-w-[44px] px-4 py-2.5 text-sm font-medium transition-all',
                              selectedOptions[option.name] === value
                                ? 'border border-ink bg-ink text-white'
                                : 'border border-graphite/30 text-ink hover:border-ink',
                              !isAvailableForOption && 'cursor-not-allowed opacity-30',
                            )}
                          >
                            {value}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}

                <div className="mt-8">
                  <p className="mb-3 text-xs font-medium uppercase tracking-widest text-graphite">Quantity</p>
                  <QuantitySelector value={quantity} onChange={setQuantity} />
                </div>

                <div className="mt-8 space-y-3">
                  <button
                    type="button"
                    onClick={handleAddToCart}
                    disabled={!isAvailable || isAdding}
                    className={cn(
                      'relative flex h-14 w-full items-center justify-center bg-brass text-sm font-medium uppercase tracking-wider text-white transition-all',
                      isAvailable && !isAdding && 'hover:bg-brass/90',
                      (!isAvailable || isAdding) && 'cursor-not-allowed opacity-50',
                    )}
                  >
                    {isAdding ? (
                      <span className="flex items-center gap-2">
                        <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                        Adding to Cart
                      </span>
                    ) : isAvailable ? (
                      'Add to Cart'
                    ) : (
                      'Sold Out'
                    )}
                  </button>

                  {isAvailable && selectedVariant && (
                    <ShopPayButton
                      variantVariantId={selectedVariant.id.replace('gid://shopify/ProductVariant/', '')}
                      quantity={quantity}
                      className="!h-14 !w-full !rounded-none !text-sm"
                    />
                  )}
                </div>

                <div className="mt-10 border-t border-graphite/20 pt-8">
                  <Accordion title="Description" defaultOpen>
                    <div
                      className="prose prose-sm max-w-none text-graphite"
                      dangerouslySetInnerHTML={{__html: product.descriptionHtml}}
                    />
                  </Accordion>

                  {product.tags.length > 0 && (
                    <Accordion title="Materials & Details">
                      <ul className="space-y-1">
                        {product.tags.map((tag) => (
                          <li key={tag} className="flex items-center gap-2">
                            <span className="h-1 w-1 flex-shrink-0 rounded-full bg-brass" />
                            {tag}
                          </li>
                        ))}
                      </ul>
                    </Accordion>
                  )}

                  <Accordion title="Dimensions">
                    <p>
                      Please contact our design consultants for detailed dimensions and customization options for this
                      piece.
                    </p>
                  </Accordion>

                  <Accordion title="Care Instructions">
                    <ul className="space-y-2">
                      <li>Dust with a soft, dry cloth</li>
                      <li>Avoid direct sunlight to preserve material integrity</li>
                      <li>Use coasters and trivets to protect surfaces</li>
                      <li>For leather: condition annually with approved leather care</li>
                      <li>For wood: wipe spills immediately and use wood-safe cleaners</li>
                    </ul>
                  </Accordion>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {relatedProducts.length > 0 && (
            <section className="mt-24">
              <ScrollReveal>
                <div className="mb-10 text-center">
                  <p className="text-xs font-medium uppercase tracking-widest text-brass">Curated Selection</p>
                  <h2 className="mt-3 font-display text-3xl font-medium tracking-tight text-ink">Complete the Space</h2>
                </div>
              </ScrollReveal>

              <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
                {relatedProducts.map((relatedProduct, index) => (
                  <ScrollReveal key={relatedProduct.id} delay={index * 0.1}>
                    <ProductCard
                      product={{
                        id: relatedProduct.id,
                        title: relatedProduct.title,
                        handle: relatedProduct.handle,
                        price: relatedProduct.priceRange.minVariantPrice,
                        compareAtPrice: relatedProduct.compareAtPriceRange.minVariantPrice.amount !== '0.0'
                          ? relatedProduct.compareAtPriceRange.minVariantPrice
                          : undefined,
                        image: relatedProduct.images.nodes[0],
                        availableForSale: relatedProduct.variants.nodes.some((v) => v.availableForSale),
                      }}
                    />
                  </ScrollReveal>
                ))}
              </div>
            </section>
          )}
        </div>
      </main>
    </>
  );
}

const PRODUCT_BY_HANDLE_QUERY = `#graphql
  query ProductByHandle($handle: String!) {
    product(handle: $handle) {
      id
      title
      handle
      description
      descriptionHtml
      vendor
      tags
      options {
        name
        values
      }
      images(first: 10) {
        nodes {
          url
          altText
          width
          height
        }
      }
      variants(first: 25) {
        nodes {
          id
          title
          availableForSale
          priceV2 {
            amount
            currencyCode
          }
          compareAtPriceV2 {
            amount
            currencyCode
          }
          selectedOptions {
            name
            value
          }
          image {
            url
            altText
            width
            height
          }
          product {
            title
            handle
          }
        }
      }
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
      compareAtPriceRange {
        minVariantPrice {
          amount
          currencyCode
        }
      }
      collection {
        title
        handle
      }
    }
  }
` as const;

const RELATED_PRODUCTS_QUERY = `#graphql
  query RelatedProducts(
    $collectionHandle: String!
    $productId: ID!
    $first: Int = 4
  ) {
    collection(handle: $collectionHandle) {
      title
      handle
      products(first: $first, sortKey: BEST_SELLING) {
        nodes {
          id
          title
          handle
          priceRange {
            minVariantPrice {
              amount
              currencyCode
            }
          }
          compareAtPriceRange {
            minVariantPrice {
              amount
              currencyCode
            }
          }
          images(first: 1) {
            nodes {
              url
              altText
              width
              height
            }
          }
          variants(first: 1) {
            nodes {
              availableForSale
            }
          }
        }
      }
    }
  }
` as const;
