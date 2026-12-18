import { WHY_CHOOSE_PILLARS } from '../data/sneakerCareData';
import { ScrollReveal } from './ScrollReveal';

export function WhyChooseSection() {
  return (
    <section
      id="why-choose-us"
      className="border-t border-white/10 bg-[#0B101C] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <ScrollReveal>
              <p className="text-xs font-bold tracking-[0.2em] text-[#FF6B1A] uppercase">
                Why Choose Us
              </p>
              <h2
                className="mt-3 font-display font-extrabold tracking-tight text-white [text-wrap:balance]"
                style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', lineHeight: 1.15 }}
              >
                Transparent Pricing. Dedicated Sneaker Care.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-300">
                Clean Sneaker Laundry brings clear Rand pricing, versatile care tiers, and
                dedicated repair options together in one sneaker-care studio.
              </p>
            </ScrollReveal>
          </div>

          <div className="lg:col-span-8">
            <div className="divide-y divide-white/10 border-y border-white/10">
              {WHY_CHOOSE_PILLARS.map((pillar, idx) => (
                <ScrollReveal key={pillar.number} delayMs={idx * 45}>
                  <div className="grid grid-cols-1 gap-3 py-6 sm:grid-cols-12 sm:items-baseline sm:gap-6">
                    <div className="sm:col-span-2">
                      <span className="font-display text-lg font-extrabold text-[#FF6B1A] tabular-nums">
                        {pillar.number}.
                      </span>
                    </div>
                    <div className="sm:col-span-4">
                      <h3 className="font-display text-lg font-bold text-white">
                        {pillar.title}
                      </h3>
                    </div>
                    <div className="sm:col-span-6">
                      <p className="text-sm leading-relaxed text-slate-300">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
