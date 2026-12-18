import { useState } from 'react';
import { Check, Sparkles } from 'lucide-react';
import {
  CLEANING_PACKAGES,
  type CleaningPackage,
  type PackageId,
} from '../data/sneakerCareData';
import { formatRand } from '../utils/booking';
import { ScrollReveal } from './ScrollReveal';

interface CleaningPackagesSectionProps {
  selectedPackageId: PackageId | '';
  onSelectPackage: (packageId: PackageId) => void;
}

function PackageCard({
  pkg,
  isSelected,
  onSelect,
  delayMs,
}: {
  pkg: CleaningPackage;
  isSelected: boolean;
  onSelect: () => void;
  delayMs: number;
}) {
  const [imageError, setImageError] = useState(false);

  return (
    <ScrollReveal delayMs={delayMs} className="h-full">
      <article
        className={`group flex h-full flex-col overflow-hidden rounded-sm border bg-[#101729] transition-all duration-200 hover:-translate-y-1.5 ${
          isSelected
            ? 'border-[#FF6B1A] shadow-[0_0_28px_rgba(255,107,26,0.2)]'
            : pkg.recommended
            ? 'border-[#FF6B1A]/75 shadow-[0_0_24px_rgba(255,107,26,0.12)] hover:border-[#FF6B1A]'
            : 'border-white/10 hover:border-[#FF6B1A]/60'
        }`}
      >
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#070A12]">
          {!imageError ? (
            <img
              src={pkg.imagePath}
              alt={pkg.imageAlt}
              loading="lazy"
              referrerPolicy="no-referrer"
              onError={() => setImageError(true)}
              className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-[#0B101C]">
              <Sparkles className="h-8 w-8 text-[#FF6B1A]" aria-hidden="true" />
            </div>
          )}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#101729] via-transparent to-transparent opacity-85"
          />
        </div>

        <div className="flex flex-1 flex-col justify-between p-6">
          <div>
            <p className="text-xs font-bold tracking-[0.16em] text-[#FF853D] uppercase">
              {pkg.recommended ? 'Recommended Clean' : 'Sneaker Care Package'}
            </p>

            <div className="mt-2 flex items-start justify-between gap-2 min-h-[2.75rem]">
              <h3 className="font-display text-base font-extrabold tracking-tight text-white leading-snug">
                {pkg.name}
              </h3>
              <span className="font-display text-2xl font-extrabold text-[#FF6B1A] tabular-nums shrink-0 leading-none">
                {formatRand(pkg.price)}
              </span>
            </div>

            <p className="mt-2 min-h-[2.5rem] text-sm text-slate-300">{pkg.summary}</p>

            <ul className="mt-5 space-y-2 border-t border-white/10 pt-4 text-sm text-slate-200">
              {pkg.includes.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#FF6B1A]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 pt-2">
            <button
              type="button"
              onClick={onSelect}
              className={`min-h-[44px] w-full rounded-sm px-4 py-2.5 text-xs font-bold tracking-[0.08em] uppercase transition-all duration-200 ${
                isSelected
                  ? 'bg-white text-[#070A12] hover:bg-slate-200'
                  : pkg.recommended
                  ? 'bg-[#FF6B1A] text-white hover:bg-[#FF853D]'
                  : 'border border-[#FF6B1A]/60 bg-transparent text-white hover:bg-[#FF6B1A] hover:border-[#FF6B1A]'
              }`}
            >
              {isSelected ? 'Selected in Quote' : `Select ${pkg.name}`}
            </button>
          </div>
        </div>
      </article>
    </ScrollReveal>
  );
}

export function CleaningPackagesSection({
  selectedPackageId,
  onSelectPackage,
}: CleaningPackagesSectionProps) {
  return (
    <section
      id="services"
      className="scroll-mt-16 border-t border-white/10 bg-[#0B101C] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-bold tracking-[0.2em] text-[#FF6B1A] uppercase">
                Our Cleaning Packages
              </p>
              <h2
                className="mt-3 font-display font-extrabold tracking-tight text-white [text-wrap:balance]"
                style={{ fontSize: 'clamp(1.75rem, 3vw, 2.6rem)', lineHeight: 1.12 }}
              >
                Choose Your Level of Sneaker Care
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-300">
                Select a package to add it directly to your booking quote below.
              </p>
            </div>
            <p className="text-xs font-medium text-slate-400">
              Prices may vary based on shoe condition. All items quoted after inspection.
            </p>
          </div>
        </ScrollReveal>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
          {CLEANING_PACKAGES.map((pkg, idx) => (
            <PackageCard
              key={pkg.id}
              pkg={pkg}
              isSelected={selectedPackageId === pkg.id}
              onSelect={() => onSelectPackage(pkg.id)}
              delayMs={idx * 70}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
