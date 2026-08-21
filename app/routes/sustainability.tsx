import {type MetaFunction} from 'react-router';
import {ScrollReveal} from '~/components/editorial/ScrollReveal';
import {SITE_NAME} from '~/lib/constants';

export const meta: MetaFunction = () => [
  {title: `Sustainability - ${SITE_NAME}`},
  {name: 'description', content: 'Our commitment to sustainable sourcing and responsible craftsmanship.'},
];

export default function SustainabilityPage() {
  return (
    <main>
      <section className="bg-ink px-6 py-24 sm:py-32">
        <div className="mx-auto max-w-4xl text-center">
          <ScrollReveal>
            <p className="mb-4 text-xs font-medium uppercase tracking-[0.3em] text-brass">Our Commitment</p>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h1 className="font-display text-5xl font-medium tracking-tight text-white sm:text-6xl md:text-7xl">
              Sustainability
            </h1>
          </ScrollReveal>
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <div className="mx-auto max-w-3xl">
          <ScrollReveal>
            <p className="font-display text-2xl leading-relaxed text-ink sm:text-3xl">
              The most sustainable piece of furniture is the one that lasts a lifetime.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <div className="mt-12 space-y-6 text-graphite leading-relaxed">
              <p>
                At {SITE_NAME}, sustainability is not a marketing claim — it is embedded in how we curate. By selecting furniture built with traditional joinery techniques and premium materials, we ensure pieces last for generations, not seasons.
              </p>
              <p>
                We partner exclusively with makers who share our commitment to responsible sourcing. This means FSC-certified hardwoods, vegetable-tanned leathers, water-based finishes, and packaging materials that are recyclable or compostable.
              </p>
              <p>
                We believe the furniture industry&apos;s greatest environmental impact comes from disposable design. By investing in quality, you reduce waste — and create heirlooms rather than landfill.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="bg-surface-elevated px-6 py-20 sm:py-28">
        <div className="mx-auto max-w-5xl">
          <div className="grid grid-cols-1 gap-12 sm:grid-cols-3">
            {[
              {
                title: 'Responsible Materials',
                description: 'FSC-certified hardwoods, vegetable-tanned leathers, and low-VOC finishes sourced from verified suppliers.',
              },
              {
                title: 'Built to Last',
                description: 'Traditional joinery, premium hardware, and finishes designed to develop beautiful patina over decades of use.',
              },
              {
                title: 'Minimal Impact',
                description: 'Recyclable packaging, carbon-neutral shipping options, and partnerships with environmental organizations.',
              },
            ].map((item, i) => (
              <ScrollReveal key={item.title} delay={i * 0.1}>
                <div>
                  <h3 className="font-display text-xl font-medium text-ink">{item.title}</h3>
                  <p className="mt-4 text-sm leading-relaxed text-graphite">{item.description}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
