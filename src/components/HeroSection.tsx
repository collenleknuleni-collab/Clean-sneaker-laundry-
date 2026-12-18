import { useEffect, useState } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { HERO_FLOATING_SNEAKER_PATH } from '../data/sneakerCareData';

export function HeroSection() {
  const [imageError, setImageError] = useState(false);
  const [parallaxY, setParallaxY] = useState(0);

  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    let rafId = 0;
    const handleScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const y = Math.min(window.scrollY * 0.12, 48);
        setParallaxY(y);
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100vh-4rem)] items-center overflow-hidden bg-[#070A12]"
    >
      {/* Animated Orange & Deep Navy Ambient Glows */}
      <div
        aria-hidden="true"
        className="animate-orange-glow pointer-events-none absolute -top-24 right-[-10%] h-[460px] w-[460px] rounded-full bg-[#FF6B1A]/20 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 left-[-8%] h-[420px] w-[420px] rounded-full bg-[#1D4ED8]/20 blur-[120px]"
      />

      {/* Subtle Decorative Sneaker Contour Linework */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 600"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.06]"
        preserveAspectRatio="xMidYMid slice"
      >
        <path
          d="M-60 440 Q 320 350 620 430 T 1260 390"
          fill="none"
          stroke="#FF6B1A"
          strokeWidth="1.5"
        />
        <path
          d="M-40 480 Q 360 390 660 460 T 1280 420"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="1"
        />
      </svg>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Hero Copy Column */}
          <div className="animate-hero-enter lg:col-span-6">
            <p className="text-xs font-bold tracking-[0.24em] text-[#FF6B1A] uppercase">
              WE CLEAN. YOU FLEX.
            </p>

            <h1
              className="mt-4 font-display font-extrabold tracking-tight text-white [text-wrap:balance]"
              style={{ fontSize: 'clamp(2.35rem, 4.5vw, 4.1rem)', lineHeight: 1.04 }}
            >
              YOUR SNEAKERS DESERVE A{' '}
              <span className="orange-accent-text">FRESH START.</span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Professional sneaker cleaning, restoration and care. Bringing your favourite
              kicks back to life.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
              <a
                href="#services"
                className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-sm bg-[#FF6B1A] px-7 py-3.5 text-sm font-bold tracking-[0.06em] text-white uppercase whitespace-nowrap transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FF853D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6B1A]"
              >
                <span>Explore Our Services</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#price-list"
                className="inline-flex min-h-[48px] items-center justify-center rounded-sm border border-white/25 bg-[#0B101C]/80 px-7 py-3.5 text-sm font-bold tracking-[0.06em] text-white uppercase whitespace-nowrap transition-all duration-200 hover:-translate-y-0.5 hover:border-[#FF6B1A] hover:text-[#FF853D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6B1A]"
              >
                View Price List
              </a>
            </div>

            <div className="mt-10 border-t border-white/10 pt-5">
              <ul className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium tracking-[0.1em] text-slate-300 uppercase">
                <li className="whitespace-nowrap">Packages from R120</li>
                <li aria-hidden="true" className="hidden h-3 w-px bg-[#FF6B1A]/60 sm:block" />
                <li className="whitespace-nowrap">Restoration &amp; Repaints</li>
                <li aria-hidden="true" className="hidden h-3 w-px bg-[#FF6B1A]/60 sm:block" />
                <li className="whitespace-nowrap">Clean Club Membership</li>
              </ul>
            </div>
          </div>

          {/* Right Floating Sneaker Showcase with Parallax */}
          <div className="lg:col-span-6">
            <div
              style={{ transform: `translate3d(0, ${parallaxY}px, 0)` }}
              className="relative mx-auto max-w-2xl transition-transform duration-150 ease-out"
            >
              <div
                aria-hidden="true"
                className="animate-orange-glow absolute inset-6 rounded-full bg-[#FF6B1A]/20 blur-3xl"
              />

              <div className="animate-sneaker-float relative overflow-hidden rounded-sm border border-[#FF6B1A]/30 bg-[#0B101C]">
                {!imageError ? (
                  <img
                    src={HERO_FLOATING_SNEAKER_PATH}
                    alt="Floating white, black, and orange leather high-top sneaker above a dark stone studio pedestal"
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="aspect-[16/10] w-full object-cover object-center"
                  />
                ) : (
                  <div className="flex aspect-[16/10] w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#0B101C] via-[#101729] to-[#070A12] p-8">
                    <Sparkles className="h-12 w-12 text-[#FF6B1A]" aria-hidden="true" />
                    <p className="font-display text-sm font-bold tracking-widest text-white uppercase">
                      CLEAN SNEAKER LAUNDRY
                    </p>
                  </div>
                )}

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070A12]/70 via-transparent to-transparent"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
