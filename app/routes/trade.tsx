import {type MetaFunction} from 'react-router';
import {ScrollReveal} from '~/components/editorial/ScrollReveal';
import {SITE_NAME} from '~/lib/constants';

export const meta: MetaFunction = () => [
  {title: `Trade Program - ${SITE_NAME}`},
  {name: 'description', content: 'Partner with Aurelia Atelier through our interior designer trade program.'},
];

export default function TradePage() {
  return (
    <main>
      <section className="bg-ink px-6 py-24 sm:py-32">
        <div className="mx-auto max-w-4xl text-center">
          <ScrollReveal>
            <p className="mb-4 text-xs font-medium uppercase tracking-[0.3em] text-brass">For Professionals</p>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h1 className="font-display text-5xl font-medium tracking-tight text-white sm:text-6xl md:text-7xl">
              Trade Program
            </h1>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="mx-auto mt-6 max-w-xl text-base text-white/60 sm:text-lg">
              Partnering with interior designers, architects, and hospitality professionals to bring exceptional furniture to discerning clients.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <div className="mx-auto max-w-5xl">
          <div className="grid grid-cols-1 gap-16 sm:grid-cols-2">
            <ScrollReveal>
              <div>
                <h2 className="font-display text-2xl font-medium text-ink">Trade Benefits</h2>
                <ul className="mt-6 space-y-3 text-graphite">
                  <li className="flex items-start gap-3">
                    <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 bg-brass" />
                    Complimentary trade pricing on all collections
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 bg-brass" />
                    Dedicated account manager for project support
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 bg-brass" />
                    Priority access to new collections and limited editions
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 bg-brass" />
                    Complimentary samples and material swatches
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 bg-brass" />
                    Showroom visits by appointment
                  </li>
                </ul>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.1}>
              <div>
                <h2 className="font-display text-2xl font-medium text-ink">How to Apply</h2>
                <div className="mt-6 space-y-4 text-graphite leading-relaxed">
                  <p>
                    We welcome applications from licensed interior designers, architects, and hospitality buyers. To apply, please email us at{' '}
                    <span className="text-brass">trade@aurelia-atelier.com</span> with:
                  </p>
                  <ul className="list-disc pl-5 space-y-2">
                    <li>Your business name and license number</li>
                    <li>Portfolio or website link</li>
                    <li>Proof of business registration</li>
                  </ul>
                  <p>We review applications within 3-5 business days.</p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </main>
  );
}
