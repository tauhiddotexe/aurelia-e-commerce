import {Link} from 'react-router';
import {Image, Money} from '@shopify/hydrogen-react';
import {cn} from '~/lib/utils';

interface ProductCardProps {
  product: {
    id: string;
    title: string;
    handle: string;
    price: {
      amount: string;
      currencyCode: string;
    };
    compareAtPrice?: {
      amount: string;
      currencyCode: string;
    };
    image?: {
      url: string;
      altText: string;
      width: number;
      height: number;
    };
    availableForSale: boolean;
  };
  className?: string;
}

export function ProductCard({product, className}: ProductCardProps) {
  return (
    <Link
      to={`/products/${product.handle}`}
      className={cn('group block', className)}
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-surface-elevated">
        {product.image ? (
          <Image
            data={product.image}
            sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-graphite">
            <span className="text-sm">No image</span>
          </div>
        )}

        {/* Quick view overlay */}
        <div className="absolute inset-0 flex items-end justify-center bg-gradient-to-t from-ink/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <span className="mb-6 bg-white px-6 py-2.5 text-xs font-medium uppercase tracking-wider text-ink">
            Quick View
          </span>
        </div>

        {!product.availableForSale && (
          <div className="absolute left-4 top-4 bg-ink px-3 py-1 text-xs font-medium uppercase tracking-wider text-white">
            Sold Out
          </div>
        )}
      </div>

      <div className="mt-4 space-y-1.5">
        <h3 className="text-sm font-medium text-ink transition-colors group-hover:text-brass">
          {product.title}
        </h3>
        <div className="flex items-baseline gap-2">
          <Money
            data={product.price}
            className="text-sm font-medium text-ink"
          />
          {product.compareAtPrice && (
            <Money
              data={product.compareAtPrice}
              className="text-sm text-graphite line-through"
            />
          )}
        </div>
      </div>
    </Link>
  );
}
