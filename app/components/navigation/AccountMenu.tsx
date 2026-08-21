import {Link} from 'react-router';
import {useState} from 'react';

export function AccountMenu() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center text-graphite transition-colors hover:text-ink"
        aria-label="Account menu"
        aria-expanded={isOpen}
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
          <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
          <circle cx="12" cy="7" r="4" />
        </svg>
      </button>

      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-dropdown"
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute right-0 top-full z-dropdown mt-2 w-48 border border-border bg-cotton shadow-lg">
            <div className="py-2">
              <Link
                to="/account/login"
                className="block px-4 py-2 text-sm text-graphite transition-colors hover:bg-surface-elevated hover:text-ink"
                onClick={() => setIsOpen(false)}
              >
                Sign In
              </Link>
              <Link
                to="/account/orders"
                className="block px-4 py-2 text-sm text-graphite transition-colors hover:bg-surface-elevated hover:text-ink"
                onClick={() => setIsOpen(false)}
              >
                Order History
              </Link>
              <Link
                to="/account/wishlist"
                className="block px-4 py-2 text-sm text-graphite transition-colors hover:bg-surface-elevated hover:text-ink"
                onClick={() => setIsOpen(false)}
              >
                Wishlist
              </Link>
              <div className="my-2 border-t border-border" />
              <Link
                to="/trade"
                className="block px-4 py-2 text-sm text-graphite transition-colors hover:bg-surface-elevated hover:text-ink"
                onClick={() => setIsOpen(false)}
              >
                Trade Program
              </Link>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
