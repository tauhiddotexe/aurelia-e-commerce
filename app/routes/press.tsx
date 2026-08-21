import {type MetaFunction} from 'react-router';
import {ScrollReveal} from '~/components/editorial/ScrollReveal';
import {SITE_NAME} from '~/lib/constants';

export const meta: MetaFunction = () => [
  {title: `Press - ${SITE_NAME}`},
  {name: 'description', content: 'Press coverage and media inquiries for Aurelia Atelier.'},
];

export default function PressPage() {
  return (
    <main>
      <section className="bg-ink px-6 py-24 sm:py-32">
        <div className="mx-auto max-w-4xl text-center">
          <ScrollReveal>
            <p className="mb-4 text-xs font-medium uppercase tracking-[0.3em] text-brass">Media</p>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h1 className="font-display text-5xl font-medium tracking-tight text-white sm:text-6xl md:text-7xl">
              Press
            </h1>
          </ScrollReveal>
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <div className="mx-auto max-w-3xl space-y-16">
          <ScrollReveal>
            <div>
              <h2 className="font-display text-2xl font-medium text-ink">Press Inquiries</h2>
              <p className="mt-6 text-graphite leading-relaxed">
                For media inquiries, press samples, or interview requests, please contact our press team at{' '}
                <span className="text-brass">press@aurelia-atelier.com</span>.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <div>
              <h2 className="font-display text-2xl font-medium text-ink">Brand Assets</h2>
              <p className="mt-6 text-graphite leading-relaxed">
                High-resolution logos, product photography, and brand guidelines are available upon request. Please reach out to our press team for access.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <div>
              <h2 className="font-display text-2xl font-medium text-ink">Stockists</h2>
              <p className="mt-6 text-graphite leading-relaxed">
                {SITE_NAME} is available exclusively through our online store and select retail partners. For wholesale inquiries, please contact{' '}
                <span className="text-brass">trade@aurelia-atelier.com</span>.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
}
