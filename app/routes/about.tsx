import {type MetaFunction} from 'react-router';
import {ScrollReveal} from '~/components/editorial/ScrollReveal';
import {SITE_NAME} from '~/lib/constants';

export const meta: MetaFunction = () => [
  {title: `About - ${SITE_NAME}`},
  {name: 'description', content: 'Learn about Aurelia Atelier — our story, philosophy, and commitment to artisan craftsmanship.'},
];

export default function AboutPage() {
  return (
    <main>
      <section className="bg-ink px-6 py-24 sm:py-32">
        <div className="mx-auto max-w-4xl text-center">
          <ScrollReveal>
            <p className="mb-4 text-xs font-medium uppercase tracking-[0.3em] text-brass">Our Story</p>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h1 className="font-display text-5xl font-medium tracking-tight text-white sm:text-6xl md:text-7xl">
              About {SITE_NAME}
            </h1>
          </ScrollReveal>
        </div>
      </section>

      <section className="px-6 py-20 sm:py-28">
        <div className="mx-auto max-w-3xl">
          <ScrollReveal>
            <p className="font-display text-2xl leading-relaxed text-ink sm:text-3xl">
              We believe furniture should outlive trends — crafted with intention, inherited with pride.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <div className="mt-12 space-y-6 text-graphite leading-relaxed">
              <p>
                {SITE_NAME} was born from a simple observation: the most beautiful furniture in the world is also the most thoughtfully made. We curate pieces from independent artisans and established workshops who share our belief that quality craftsmanship deserves to be celebrated.
              </p>
              <p>
                Every piece in our collection has been selected for its material integrity, structural soundness, and timeless design. We work directly with makers who use traditional joinery techniques, sustainably sourced materials, and finishes that develop beautiful patina over decades of use.
              </p>
              <p>
                Our name — Aurelia — comes from the Latin word for &ldquo;golden,&rdquo; reflecting our commitment to finding pieces of lasting value. Atelier speaks to the workshop tradition that underpins everything we curate.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="bg-surface-elevated px-6 py-20 sm:py-28">
        <div className="mx-auto max-w-5xl">
          <ScrollReveal>
            <h2 className="font-display text-3xl font-medium tracking-tight text-ink sm:text-4xl text-center">
              Our Values
            </h2>
          </ScrollReveal>
          <div className="mt-16 grid grid-cols-1 gap-12 sm:grid-cols-3">
            {[
              {
                title: 'Craftsmanship',
                description: 'Every piece is selected for its material integrity and the skill of its maker. We celebrate traditional techniques and modern innovation.',
              },
              {
                title: 'Longevity',
                description: 'We curate furniture built to last generations. Pieces that develop character with age, not pieces designed for planned obsolescence.',
              },
              {
                title: 'Sustainability',
                description: 'By choosing quality over quantity, we reduce waste. Our makers use responsibly sourced materials and low-impact finishes.',
              },
            ].map((value, i) => (
              <ScrollReveal key={value.title} delay={i * 0.1}>
                <div className="text-center">
                  <h3 className="font-display text-xl font-medium text-ink">{value.title}</h3>
                  <p className="mt-4 text-sm leading-relaxed text-graphite">{value.description}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
