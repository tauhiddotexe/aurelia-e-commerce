import {type MetaFunction} from 'react-router';
import {ScrollReveal} from '~/components/editorial/ScrollReveal';
import {SITE_NAME} from '~/lib/constants';

export const meta: MetaFunction = () => [
  {title: `Shipping & Returns - ${SITE_NAME}`},
  {name: 'description', content: 'Shipping information and return policy for Aurelia Atelier.'},
];

export default function ShippingPage() {
  return (
    <main>
      <section className="bg-ink px-6 py-24 sm:py-32">
        <div className="mx-auto max-w-4xl text-center">
          <ScrollReveal>
            <h1 className="font-display text-5xl font-medium tracking-tight text-white sm:text-6xl">
              Shipping & Returns
            </h1>
          </ScrollReveal>
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <div className="mx-auto max-w-3xl space-y-16">
          <ScrollReveal>
            <div>
              <h2 className="font-display text-2xl font-medium text-ink">Shipping</h2>
              <div className="mt-6 space-y-4 text-graphite leading-relaxed">
                <p>We offer complimentary white-glove delivery on all orders over $500 within the continental United States. Standard shipping rates apply for smaller orders.</p>
                <p>Most in-stock items ship within 5-10 business days. Custom and made-to-order pieces typically require 8-12 weeks for production and delivery.</p>
                <p>You will receive a tracking number via email once your order has shipped. Our delivery team will contact you to schedule a convenient delivery window.</p>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <div>
              <h2 className="font-display text-2xl font-medium text-ink">Returns</h2>
              <div className="mt-6 space-y-4 text-graphite leading-relaxed">
                <p>We want you to be completely satisfied with your purchase. If for any reason you are not, we accept returns within 14 days of delivery.</p>
                <p>To initiate a return, please contact us at <span className="text-brass">hello@aurelia-atelier.com</span> with your order number and reason for return.</p>
                <p>Items must be in their original condition and packaging. Custom and made-to-order items are final sale and cannot be returned unless damaged or defective.</p>
                <p>Return shipping costs are the responsibility of the customer unless the item was damaged or incorrect.</p>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <div>
              <h2 className="font-display text-2xl font-medium text-ink">Damages</h2>
              <div className="mt-6 space-y-4 text-graphite leading-relaxed">
                <p>Please inspect your order upon delivery. If you notice any damage, document it with photographs and contact us within 48 hours.</p>
                <p>We will arrange for a replacement or repair at no additional cost to you.</p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
}
