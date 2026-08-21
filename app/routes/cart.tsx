import {useLoaderData, useFetcher, Link} from 'react-router';
import {type LoaderFunctionArgs, type ActionFunctionArgs, type SerializeFrom} from '@shopify/hydrogen';
import {Image, Money} from '@shopify/hydrogen-react';
import {ScrollReveal} from '~/components/editorial/ScrollReveal';
import {cn} from '~/lib/utils';

export async function loader({context}: LoaderFunctionArgs) {
  const cart = await context.cart.get();
  return {cart};
}

export async function action({request, context}: ActionFunctionArgs) {
  const formData = await request.formData();
  const intent = formData.get('intent') as string;
  const cartId = formData.get('cartId') as string;

  switch (intent) {
    case 'ADD': {
      const variantId = formData.get('variantId') as string;
      const quantity = Number(formData.get('quantity') || 1);
      return context.cart.addLines(cartId, [{merchandiseId: variantId, quantity}]);
    }
    case 'UPDATE': {
      const lines = JSON.parse(formData.get('lines') as string) as Array<{id: string; quantity: number}>;
      return context.cart.updateLines(cartId, lines);
    }
    case 'REMOVE': {
      const lineIds = JSON.parse(formData.get('lineIds') as string) as string[];
      return context.cart.removeLines(cartId, lineIds);
    }
    case 'DELETE': {
      return context.cart.delete(cartId);
    }
    default:
      return null;
  }
}

function CartLineItem({line}: {line: SerializeFrom<any>}) {
  const fetcher = useFetcher();

  const isUpdating = fetcher.state !== 'idle';

  function handleQuantityChange(newQuantity: number) {
    if (newQuantity < 1) {
      fetcher.submit(
        {intent: 'REMOVE', lineIds: JSON.stringify([line.id])},
        {method: 'POST'},
      );
      return;
    }
    fetcher.submit(
      {
        intent: 'UPDATE',
        lines: JSON.stringify([{id: line.id, quantity: newQuantity}]),
      },
      {method: 'POST'},
    );
  }

  function handleRemove() {
    fetcher.submit(
      {intent: 'REMOVE', lineIds: JSON.stringify([line.id])},
      {method: 'POST'},
    );
  }

  const merchandise = line.merchandise;
  const product = merchandise?.product;
  const image = merchandise?.image;
  const price = merchandise?.price;
  const title = product?.title ?? merchandise?.title ?? '';
  const variantTitle = merchandise?.title;
  const quantity = line.quantity;

  return (
    <div
      className={cn(
        'flex gap-5 py-6 transition-opacity',
        isUpdating && 'pointer-events-none opacity-50',
      )}
    >
      <div className="h-28 w-24 flex-shrink-0 overflow-hidden bg-surface-elevated">
        {image ? (
          <Image
            data={image}
            sizes="96px"
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-xs text-graphite">
            No image
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between">
        <div>
          <Link
            to={`/products/${product?.handle ?? ''}`}
            className="text-sm font-medium text-ink transition-colors hover:text-brass"
          >
            {title}
          </Link>
          {variantTitle && variantTitle !== 'Default Title' && (
            <p className="mt-0.5 text-xs text-graphite">{variantTitle}</p>
          )}
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center border border-border">
            <button
              type="button"
              onClick={() => handleQuantityChange(quantity - 1)}
              className="flex h-8 w-8 items-center justify-center text-graphite transition-colors hover:text-ink"
              aria-label="Decrease quantity"
            >
              <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14" />
              </svg>
            </button>
            <span className="flex h-8 w-10 items-center justify-center border-x border-border text-xs font-medium text-ink">
              {quantity}
            </span>
            <button
              type="button"
              onClick={() => handleQuantityChange(quantity + 1)}
              className="flex h-8 w-8 items-center justify-center text-graphite transition-colors hover:text-ink"
              aria-label="Increase quantity"
            >
              <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 5v14m-7-7h14" />
              </svg>
            </button>
          </div>

          <div className="flex items-center gap-4">
            {price && (
              <Money
                data={price}
                className="text-sm font-medium text-ink"
              />
            )}
            <button
              type="button"
              onClick={handleRemove}
              className="text-xs text-graphite transition-colors hover:text-ink"
              aria-label="Remove item"
            >
              Remove
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CartRoute() {
  const {cart} = useLoaderData<typeof loader>();

  const lines = cart?.lines?.edges?.map((e: any) => e.node) ?? [];
  const itemCount = cart?.totalQuantity ?? 0;
  const subtotal = cart?.cost?.subtotalAmount;
  const total = cart?.cost?.totalAmount;
  const checkoutUrl = cart?.checkoutUrl;

  const isEmpty = lines.length === 0;

  if (isEmpty) {
    return (
      <div className="mx-auto flex min-h-[60vh] max-w-7xl flex-col items-center justify-center px-6 text-center">
        <ScrollReveal>
          <p className="font-display text-3xl font-medium text-ink md:text-4xl">
            Your bag is empty
          </p>
          <p className="mt-4 text-sm text-graphite">
            Discover pieces that define your space.
          </p>
          <Link
            to="/collections"
            className="mt-8 inline-flex items-center gap-2 border border-brass px-8 py-3 text-sm font-medium text-brass transition-colors hover:bg-brass hover:text-white"
          >
            Continue Shopping
          </Link>
        </ScrollReveal>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-6 py-12 md:py-16">
      <ScrollReveal>
        <h1 className="font-display text-3xl font-medium tracking-tight text-ink md:text-4xl">
          Your Bag ({itemCount})
        </h1>
      </ScrollReveal>

      <div className="mt-10 grid gap-12 lg:grid-cols-[1fr_380px]">
        <div className="divide-y divide-border border-t border-border">
          {lines.map((line: any) => (
            <CartLineItem key={line.id} line={line} />
          ))}
        </div>

        <ScrollReveal delay={0.1}>
          <div className="sticky top-32 border border-border bg-surface p-8">
            <h2 className="font-display text-xl font-medium text-ink">Order Summary</h2>

            <div className="mt-6 space-y-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-graphite">Subtotal</span>
                {subtotal && <Money data={subtotal} className="font-medium text-ink" />}
              </div>

              <div className="flex items-center justify-between text-sm">
                <span className="text-graphite">Shipping</span>
                <span className="text-xs text-graphite">Calculated at checkout</span>
              </div>

              <div className="border-t border-border pt-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-ink">Total</span>
                  {total && <Money data={total} className="text-base font-medium text-ink" />}
                </div>
              </div>
            </div>

            {checkoutUrl && (
              <a
                href={checkoutUrl}
                className="mt-8 block w-full bg-ink py-3.5 text-center text-sm font-medium text-white transition-colors hover:bg-graphite"
              >
                Proceed to Checkout
              </a>
            )}

            <Link
              to="/collections"
              className="mt-4 block w-full border border-border py-3.5 text-center text-sm font-medium text-graphite transition-colors hover:border-ink hover:text-ink"
            >
              Continue Shopping
            </Link>

            <div className="mt-8 flex items-center justify-center gap-4 text-graphite/50">
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              </svg>
              <span className="text-xs">Secure checkout powered by Shopify</span>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
}

const CART_QUERY = `#graphql
  query CartQuery($cartId: ID!) {
    cart(id: $cartId) {
      id
      checkoutUrl
      totalQuantity
      cost {
        subtotalAmount {
          amount
          currencyCode
        }
        totalAmount {
          amount
          currencyCode
        }
      }
      lines(first: 50) {
        edges {
          node {
            id
            quantity
            merchandise {
              ... on ProductVariant {
                id
                title
                price {
                  amount
                  currencyCode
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
          }
        }
      }
    }
  }
`;

const CART_ADD_MUTATION = `#graphql
  mutation CartAdd($cartId: ID!, $lines: [CartLineAddInput!]!) {
    cartLinesAdd(cartId: $cartId, lines: $lines) {
      cart {
        id
        totalQuantity
        cost {
          subtotalAmount {
            amount
            currencyCode
          }
          totalAmount {
            amount
            currencyCode
          }
        }
        lines(first: 50) {
          edges {
            node {
              id
              quantity
              merchandise {
                ... on ProductVariant {
                  id
                  title
                  price {
                    amount
                    currencyCode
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
            }
          }
        }
      }
      userErrors {
        field
        message
      }
    }
  }
`;

const CART_UPDATE_MUTATION = `#graphql
  mutation CartUpdate($cartId: ID!, $lines: [CartLineUpdateInput!]!) {
    cartLinesUpdate(cartId: $cartId, lines: $lines) {
      cart {
        id
        totalQuantity
        cost {
          subtotalAmount {
            amount
            currencyCode
          }
          totalAmount {
            amount
            currencyCode
          }
        }
        lines(first: 50) {
          edges {
            node {
              id
              quantity
              merchandise {
                ... on ProductVariant {
                  id
                  title
                  price {
                    amount
                    currencyCode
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
            }
          }
        }
      }
      userErrors {
        field
        message
      }
    }
  }
`;

const CART_REMOVE_MUTATION = `#graphql
  mutation CartRemove($cartId: ID!, $lineIds: [ID!]!) {
    cartLinesRemove(cartId: $cartId, lineIds: $lineIds) {
      cart {
        id
        totalQuantity
        cost {
          subtotalAmount {
            amount
            currencyCode
          }
          totalAmount {
            amount
            currencyCode
          }
        }
        lines(first: 50) {
          edges {
            node {
              id
              quantity
              merchandise {
                ... on ProductVariant {
                  id
                  title
                  price {
                    amount
                    currencyCode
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
            }
          }
        }
      }
      userErrors {
        field
        message
      }
    }
  }
`;

const CART_LINES_DELETE_MUTATION = `#graphql
  mutation CartDelete($cartId: ID!) {
    cartDelete(cartId: $cartId) {
      deletedCartId
      userErrors {
        field
        message
      }
    }
  }
`;
