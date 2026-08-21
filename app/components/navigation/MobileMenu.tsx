import {Link} from 'react-router';
import {useState, useEffect} from 'react';
import {NAV_ITEMS, SITE_NAME} from '~/lib/constants';

export function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="flex items-center lg:hidden"
        aria-label="Open menu"
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <line x1="3" y1="6" x2="21" y2="6" />
          <line x1="3" y1="12" x2="21" y2="12" />
          <line x1="3" y1="18" x2="21" y2="18" />
        </svg>
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-overlay flex">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-ink/50 backdrop-blur-sm"
            onClick={() => setIsOpen(false)}
          />

          {/* Panel */}
          <div className="relative flex w-full max-w-sm flex-col bg-cotton">
            {/* Close button */}
            <div className="flex items-center justify-between border-b border-border px-6 py-4">
              <span className="font-display text-xl font-medium text-ink">
                {SITE_NAME}
              </span>
              <button
                onClick={() => setIsOpen(false)}
                aria-label="Close menu"
                className="text-graphite hover:text-ink"
              >
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            {/* Navigation */}
            <nav className="flex-1 overflow-y-auto px-6 py-8">
              <ul className="space-y-6">
                {NAV_ITEMS.map((item) => (
                  <li key={item.href}>
                    <Link
                      to={item.href}
                      className="font-display text-2xl font-medium text-ink transition-colors hover:text-brass"
                      onClick={() => setIsOpen(false)}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Footer */}
            <div className="border-t border-border px-6 py-6">
              <Link
                to="/account/login"
                className="block text-sm text-graphite hover:text-ink"
                onClick={() => setIsOpen(false)}
              >
                Sign In / Create Account
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
