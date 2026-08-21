import {Link, useLocation} from 'react-router';
import {useNonce} from '@shopify/hydrogen';
import {useRootLoaderData} from '~/lib/hooks/useRootLoaderData';
import {NAV_ITEMS, SITE_NAME} from '~/lib/constants';
import {CartIcon} from '~/components/commerce/CartIcon';
import {SearchIcon} from '~/components/navigation/SearchIcon';
import {AccountMenu} from '~/components/navigation/AccountMenu';
import {MobileMenu} from '~/components/navigation/MobileMenu';

export function Header() {
  const {cart} = useRootLoaderData();
  const itemCount = cart?.totalQuantity || 0;
  const location = useLocation();

  return (
    <header className="sticky top-0 z-sticky border-b border-border bg-cotton/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        {/* Mobile Menu Toggle */}
        <MobileMenu />

        {/* Logo */}
        <Link
          to="/"
          className="font-display text-2xl font-medium tracking-tight text-ink transition-colors hover:text-brass"
          aria-label={`${SITE_NAME} home`}
        >
          {SITE_NAME}
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-8 lg:flex" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = location.pathname === item.href ||
              (item.href !== '/' && location.pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                to={item.href}
                className={`relative text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-ink'
                    : 'text-graphite hover:text-ink'
                }`}
                aria-current={isActive ? 'page' : undefined}
              >
                {item.label}
                {isActive && (
                  <span className="absolute -bottom-1 left-0 h-px w-full bg-brass" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <SearchIcon />
          <AccountMenu />
          <CartIcon itemCount={itemCount} />
        </div>
      </div>
    </header>
  );
}
