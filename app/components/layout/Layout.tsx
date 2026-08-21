import {Outlet, useLoaderData} from 'react-router';
import {type LoaderFunctionArgs} from '@shopify/hydrogen';
import {Header} from '~/components/navigation/Header';
import {Footer} from '~/components/layout/Footer';

export async function loader({context}: LoaderFunctionArgs) {
  const cart = await context.cart.get();
  return {cart};
}

export default function Layout() {
  return (
    <div className="flex min-h-dvh flex-col">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
