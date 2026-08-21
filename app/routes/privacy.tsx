import {type MetaFunction} from 'react-router';
import {ScrollReveal} from '~/components/editorial/ScrollReveal';
import {SITE_NAME} from '~/lib/constants';

export const meta: MetaFunction = () => [
  {title: `Privacy Policy - ${SITE_NAME}`},
  {name: 'description', content: 'Privacy policy for Aurelia Atelier.'},
];

export default function PrivacyPage() {
  return (
    <main>
      <section className="bg-ink px-6 py-24 sm:py-32">
        <div className="mx-auto max-w-4xl text-center">
          <ScrollReveal>
            <h1 className="font-display text-5xl font-medium tracking-tight text-white sm:text-6xl">
              Privacy Policy
            </h1>
          </ScrollReveal>
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <div className="mx-auto max-w-3xl space-y-8 text-graphite leading-relaxed">
          <ScrollReveal>
            <p className="text-sm text-graphite/60">Last updated: January 2026</p>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <div>
              <h2 className="font-display text-xl font-medium text-ink mb-4">Information We Collect</h2>
              <p>We collect information you provide directly, including your name, email address, shipping address, and payment information when you make a purchase or contact us.</p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <div>
              <h2 className="font-display text-xl font-medium text-ink mb-4">How We Use Your Information</h2>
              <p>We use your information to process orders, communicate about your purchases, improve our services, and send marketing communications (with your consent).</p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.3}>
            <div>
              <h2 className="font-display text-xl font-medium text-ink mb-4">Information Sharing</h2>
              <p>We do not sell your personal information. We share data with third parties only as necessary to fulfill orders (shipping carriers, payment processors) and as required by law.</p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.4}>
            <div>
              <h2 className="font-display text-xl font-medium text-ink mb-4">Cookies</h2>
              <p>We use essential cookies to operate our website and analytics cookies to understand how visitors use our site. You can manage cookie preferences through your browser settings.</p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.5}>
            <div>
              <h2 className="font-display text-xl font-medium text-ink mb-4">Contact</h2>
              <p>For questions about this policy, contact us at <span className="text-brass">hello@aurelia-atelier.com</span>.</p>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
}
