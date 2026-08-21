import {Link, type MetaFunction} from 'react-router';
import {ScrollReveal} from '~/components/editorial/ScrollReveal';
import {SITE_NAME} from '~/lib/constants';

export const meta: MetaFunction = () => [
  {title: `Page Not Found - ${SITE_NAME}`},
  {name: 'description', content: 'The page you are looking for does not exist.'},
];

export default function NotFound() {
  return (
    <main className="flex min-h-[70vh] items-center justify-center px-6">
      <div className="mx-auto max-w-xl text-center">
        <ScrollReveal>
          <p className="text-8xl font-light text-border">404</p>
        </ScrollReveal>
        <ScrollReveal delay={0.1}>
          <h1 className="mt-6 font-display text-3xl font-medium tracking-tight text-ink sm:text-4xl">
            Page Not Found
          </h1>
        </ScrollReveal>
        <ScrollReveal delay={0.2}>
          <p className="mt-4 text-graphite">
            The page you are looking for may have been moved or does not exist.
          </p>
        </ScrollReveal>
        <ScrollReveal delay={0.3}>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              to="/"
              className="inline-flex items-center justify-center bg-ink px-8 py-3.5 text-sm font-medium tracking-wide text-white transition-colors hover:bg-ink/90"
            >
              Return Home
            </Link>
            <Link
              to="/collections"
              className="inline-flex items-center justify-center border border-ink px-8 py-3.5 text-sm font-medium tracking-wide text-ink transition-colors hover:bg-ink hover:text-white"
            >
              Browse Collections
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </main>
  );
}
