import {type MetaFunction} from 'react-router';
import {ScrollReveal} from '~/components/editorial/ScrollReveal';
import {SITE_NAME} from '~/lib/constants';

export const meta: MetaFunction = () => [
  {title: `Contact - ${SITE_NAME}`},
  {name: 'description', content: 'Get in touch with the Aurelia Atelier team.'},
];

export default function ContactPage() {
  return (
    <main>
      <section className="bg-ink px-6 py-24 sm:py-32">
        <div className="mx-auto max-w-4xl text-center">
          <ScrollReveal>
            <p className="mb-4 text-xs font-medium uppercase tracking-[0.3em] text-brass">Get in Touch</p>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h1 className="font-display text-5xl font-medium tracking-tight text-white sm:text-6xl md:text-7xl">
              Contact
            </h1>
          </ScrollReveal>
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <div className="mx-auto max-w-3xl">
          <div className="grid grid-cols-1 gap-16 sm:grid-cols-2">
            <ScrollReveal>
              <div>
                <h2 className="font-display text-2xl font-medium text-ink">General Inquiries</h2>
                <p className="mt-4 text-graphite leading-relaxed">
                  For questions about our collection, orders, or anything else — we would love to hear from you.
                </p>
                <a href="mailto:hello@aurelia-atelier.com" className="mt-4 inline-block text-brass hover:text-brass-dark font-medium">
                  hello@aurelia-atelier.com
                </a>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.1}>
              <div>
                <h2 className="font-display text-2xl font-medium text-ink">Trade Program</h2>
                <p className="mt-4 text-graphite leading-relaxed">
                  Interior designers and trade professionals — learn about our partnership program.
                </p>
                <a href="mailto:trade@aurelia-atelier.com" className="mt-4 inline-block text-brass hover:text-brass-dark font-medium">
                  trade@aurelia-atelier.com
                </a>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <div>
                <h2 className="font-display text-2xl font-medium text-ink">Press</h2>
                <p className="mt-4 text-graphite leading-relaxed">
                  For media inquiries and press collaborations.
                </p>
                <a href="mailto:press@aurelia-atelier.com" className="mt-4 inline-block text-brass hover:text-brass-dark font-medium">
                  press@aurelia-atelier.com
                </a>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.3}>
              <div>
                <h2 className="font-display text-2xl font-medium text-ink">Visit Us</h2>
                <p className="mt-4 text-graphite leading-relaxed">
                  Our showroom is available by appointment. Contact us to schedule a visit.
                </p>
                <p className="mt-4 text-sm text-graphite">
                  New York, NY<br />
                  By appointment only
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </main>
  );
}
