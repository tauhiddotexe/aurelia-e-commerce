import {type MetaFunction} from 'react-router';
import {ScrollReveal} from '~/components/editorial/ScrollReveal';
import {SITE_NAME} from '~/lib/constants';

export const meta: MetaFunction = () => [
  {title: `Care Guide - ${SITE_NAME}`},
  {name: 'description', content: 'How to care for and maintain your Aurelia Atelier furniture.'},
];

export default function CarePage() {
  return (
    <main>
      <section className="bg-ink px-6 py-24 sm:py-32">
        <div className="mx-auto max-w-4xl text-center">
          <ScrollReveal>
            <h1 className="font-display text-5xl font-medium tracking-tight text-white sm:text-6xl">
              Care Guide
            </h1>
          </ScrollReveal>
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <div className="mx-auto max-w-3xl space-y-16">
          <ScrollReveal>
            <div>
              <h2 className="font-display text-2xl font-medium text-ink">Solid Wood</h2>
              <div className="mt-6 space-y-4 text-graphite leading-relaxed">
                <p>Dust regularly with a soft, dry cloth. Avoid placing items directly on the surface without coasters or trivets. Clean spills immediately with a slightly damp cloth and dry thoroughly.</p>
                <p>For deeper cleaning, use a wood-specific cleaner. Avoid silicone-based polishes, which can damage the finish over time.</p>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <div>
              <h2 className="font-display text-2xl font-medium text-ink">Leather &amp; Upholstery</h2>
              <div className="mt-6 space-y-4 text-graphite leading-relaxed">
                <p>Vacuum regularly with a soft brush attachment. For leather, wipe with a damp cloth and condition every 6-12 months with a leather-specific conditioner.</p>
                <p>Keep furniture away from direct sunlight and heat sources to prevent fading and drying. Address stains promptly by blotting (never rubbing) with a clean, dry cloth.</p>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <div>
              <h2 className="font-display text-2xl font-medium text-ink">Metal &amp; Stone</h2>
              <div className="mt-6 space-y-4 text-graphite leading-relaxed">
                <p>Metal surfaces can be wiped clean with a damp cloth. For brass and copper, use a metal-specific polish to maintain shine, or allow natural patina to develop.</p>
                <p>Stone surfaces (marble, travertine) should be sealed upon receipt and resealed annually. Avoid acidic cleaners, which can etch natural stone.</p>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.3}>
            <div>
              <h2 className="font-display text-2xl font-medium text-ink">General Tips</h2>
              <div className="mt-6 space-y-4 text-graphite leading-relaxed">
                <p>Avoid placing furniture in direct sunlight for extended periods. Use felt pads under decorative objects to prevent scratching. Rotate cushions and upholstered pieces regularly for even wear.</p>
                <p>For specific care instructions for your piece, contact us at <span className="text-brass">hello@aurelia-atelier.com</span>.</p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
}
