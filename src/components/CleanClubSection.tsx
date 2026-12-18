import { ArrowRight, Check, Crown } from 'lucide-react';
import { CLEAN_CLUB_BENEFITS } from '../data/sneakerCareData';
import { ScrollReveal } from './ScrollReveal';

interface CleanClubSectionProps {
  onEnquireMembership: () => void;
}

export function CleanClubSection({ onEnquireMembership }: CleanClubSectionProps) {
  return (
    <section
      id="clean-club"
      className="scroll-mt-16 border-t border-white/10 bg-[#0B101C] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="relative overflow-hidden rounded-sm border border-[#FF6B1A]/50 bg-gradient-to-br from-[#101729] via-[#0B101C] to-[#070A12] p-8 sm:p-10 lg:p-14">
            <div
              aria-hidden="true"
              className="animate-orange-glow pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#FF6B1A]/20 blur-[90px]"
            />

            <div className="relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="text-xs font-bold tracking-[0.22em] text-[#FF6B1A] uppercase">
                  Monthly Sneaker Care Membership
                </p>

                <h2
                  className="mt-3 font-display font-extrabold tracking-tight text-white [text-wrap:balance]"
                  style={{ fontSize: 'clamp(1.75rem, 3.2vw, 2.7rem)', lineHeight: 1.12 }}
                >
                  CLEAN CLUB – YOUR MONTHLY SNEAKER CARE MEMBERSHIP
                </h2>

                <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-300">
                  Keep your rotation fresh every month with scheduled Premium Cleans, faster
                  handling, and restoration membership savings.
                </p>

                <ul className="mt-7 space-y-3">
                  {CLEAN_CLUB_BENEFITS.map((benefit) => (
                    <li key={benefit} className="flex items-start gap-3 text-sm sm:text-base text-white">
                      <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-sm bg-[#FF6B1A]/20 text-[#FF6B1A]">
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Membership Pass Card */}
              <div className="lg:col-span-5">
                <div className="rounded-sm border border-[#FF6B1A]/60 bg-[#070A12]/90 p-7 shadow-[0_0_32px_rgba(255,107,26,0.12)]">
                  <div className="flex items-center justify-between border-b border-white/10 pb-4">
                    <div>
                      <p className="font-display text-sm font-extrabold tracking-[0.16em] text-white uppercase">
                        CLEAN <span className="text-[#FF6B1A]">CLUB</span>
                      </p>
                      <p className="mt-0.5 text-xs text-slate-400">WE CLEAN. YOU FLEX.</p>
                    </div>
                    <Crown className="h-6 w-6 text-[#FF6B1A]" aria-hidden="true" />
                  </div>

                  <div className="py-6">
                    <p className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
                      Membership Pricing
                    </p>
                    <p className="mt-2 font-display text-xl font-bold text-[#FF853D]">
                      Contact us for membership pricing
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-slate-300">
                      Exact monthly rate and restoration benefit terms are confirmed directly
                      when you enquire.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={onEnquireMembership}
                    className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-sm bg-[#FF6B1A] px-6 py-3 text-xs font-bold tracking-[0.08em] text-white uppercase transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FF853D]"
                  >
                    <span>Enquire About Clean Club</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
