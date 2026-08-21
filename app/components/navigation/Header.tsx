import {Link} from 'react-router';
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

  return (
    <header className="sticky top-0 z-sticky border-b border-border bg-cotton/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        {/* Mobile Menu Toggle */}
        <MobileMenu />

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <span className="font-display text-2xl font-medium tracking-tight text-ink">
            {SITE_NAME}
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-8 lg:flex">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              to={item.href}
              className="text-sm font-medium text-graphite transition-colors hover:text-ink"
            >
              {item.label}
            </Link>
          ))}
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
