import {Link} from 'react-router';
import {Money, Image} from '@shopify/hydrogen-react';
import {useFetcher} from 'react-router';
import {useState} from 'react';

interface CartIconProps {
  itemCount: number;
}

export function CartIcon({itemCount}: CartIconProps) {
  return (
    <Link
      to="/cart"
      className="relative flex items-center gap-1 text-sm font-medium text-graphite transition-colors hover:text-ink"
      aria-label={`Shopping cart with ${itemCount} items`}
    >
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
        <line x1="3" y1="6" x2="21" y2="6" />
        <path d="M16 10a4 4 0 01-8 0" />
      </svg>
      {itemCount > 0 && (
        <span className="absolute -right-2 -top-1 flex h-4 w-4 items-center justify-center bg-brass text-[10px] font-medium text-white">
          {itemCount > 99 ? '99+' : itemCount}
        </span>
      )}
    </Link>
  );
}
