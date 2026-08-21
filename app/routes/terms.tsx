import {type MetaFunction} from 'react-router';
import {ScrollReveal} from '~/components/editorial/ScrollReveal';
import {SITE_NAME} from '~/lib/constants';

export const meta: MetaFunction = () => [
  {title: `Terms of Service - ${SITE_NAME}`},
  {name: 'description', content: 'Terms of service for Aurelia Atelier.'},
];

export default function TermsPage() {
  return (
    <main>
      <section className="bg-ink px-6 py-24 sm:py-32">
        <div className="mx-auto max-w-4xl text-center">
          <ScrollReveal>
            <h1 className="font-display text-5xl font-medium tracking-tight text-white sm:text-6xl">
              Terms of Service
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
              <h2 className="font-display text-xl font-medium text-ink mb-4">Acceptance of Terms</h2>
              <p>By accessing or using our website, you agree to these terms of service. If you do not agree, please do not use our site.</p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <div>
              <h2 className="font-display text-xl font-medium text-ink mb-4">Orders &amp; Payment</h2>
              <p>All orders are subject to availability. We reserve the right to cancel orders at our discretion. Prices are listed in USD and do not include applicable taxes unless stated otherwise.</p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.3}>
            <div>
              <h2 className="font-display text-xl font-medium text-ink mb-4">Intellectual Property</h2>
              <p>All content on this website, including images, text, and design, is the property of {SITE_NAME} and may not be reproduced without written permission.</p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.4}>
            <div>
              <h2 className="font-display text-xl font-medium text-ink mb-4">Limitation of Liability</h2>
              <p>{SITE_NAME} is not liable for indirect, incidental, or consequential damages arising from the use of our products or website. Our total liability is limited to the purchase price of the product.</p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.5}>
            <div>
              <h2 className="font-display text-xl font-medium text-ink mb-4">Contact</h2>
              <p>For questions about these terms, contact us at <span className="text-brass">hello@aurelia-atelier.com</span>.</p>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
}
