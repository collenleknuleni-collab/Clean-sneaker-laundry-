import { useState } from 'react';
import {
  Brush,
  Check,
  Clock,
  Crown,
  Droplets,
  Footprints,
  Layers,
  Palette,
  Plus,
  Scissors,
  Shield,
  ShoppingBag,
  Sparkles,
  Sun,
  Wind,
  Wrench,
  Zap,
} from 'lucide-react';
import {
  ADDON_SERVICES,
  OTHER_ITEMS,
  RESTORATION_SERVICES,
  type AddOnId,
  type OtherCareItem,
  type OtherItemId,
  type PricedServiceItem,
  type RestorationId,
} from '../data/sneakerCareData';
import { formatRand } from '../utils/booking';
import { ScrollReveal } from './ScrollReveal';

interface RestorationAndAddOnsSectionProps {
  selectedRestorationIds: RestorationId[];
  selectedAddOnIds: AddOnId[];
  selectedOtherItemIds: OtherItemId[];
  onToggleRestoration: (id: RestorationId) => void;
  onToggleAddOn: (id: AddOnId) => void;
  onToggleOtherItem: (id: OtherItemId) => void;
}

function renderServiceIcon(iconKey: PricedServiceItem['iconKey']) {
  const cls = 'h-4 w-4 text-[#FF6B1A]';
  switch (iconKey) {
    case 'sole':
      return <Sun className={cls} aria-hidden="true" />;
    case 'palette':
      return <Palette className={cls} aria-hidden="true" />;
    case 'brush':
      return <Brush className={cls} aria-hidden="true" />;
    case 'glue':
      return <Wrench className={cls} aria-hidden="true" />;
    case 'layers':
      return <Layers className={cls} aria-hidden="true" />;
    case 'needle':
      return <Scissors className={cls} aria-hidden="true" />;
    case 'shield':
      return <Shield className={cls} aria-hidden="true" />;
    case 'suede':
      return <Sparkles className={cls} aria-hidden="true" />;
    case 'laces':
      return <Sparkles className={cls} aria-hidden="true" />;
    case 'droplet':
      return <Droplets className={cls} aria-hidden="true" />;
    case 'wind':
      return <Wind className={cls} aria-hidden="true" />;
    case 'clock':
      return <Clock className={cls} aria-hidden="true" />;
    case 'zap':
      return <Zap className={cls} aria-hidden="true" />;
    case 'bag':
      return <ShoppingBag className={cls} aria-hidden="true" />;
  }
}

function renderOtherIcon(iconKey: OtherCareItem['iconKey']) {
  const cls = 'h-4 w-4 text-[#FF6B1A]';
  switch (iconKey) {
    case 'cap':
    case 'white-cap':
      return <Crown className={cls} aria-hidden="true" />;
    case 'shoe':
    case 'sandal':
      return <Footprints className={cls} aria-hidden="true" />;
    case 'handbag':
      return <ShoppingBag className={cls} aria-hidden="true" />;
  }
}

function OtherItemCard({
  item,
  isSelected,
  onToggle,
}: {
  item: OtherCareItem;
  isSelected: boolean;
  onToggle: () => void;
}) {
  const [imgErr, setImgErr] = useState(false);

  return (
    <article
      className={`group flex flex-col overflow-hidden rounded-sm border bg-[#101729] transition-all duration-200 hover:-translate-y-1 ${
        isSelected
          ? 'border-[#FF6B1A] shadow-[0_0_20px_rgba(255,107,26,0.18)]'
          : 'border-white/10 hover:border-[#FF6B1A]/60'
      }`}
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#070A12]">
        {!imgErr ? (
          <img
            src={item.imagePath}
            alt={item.imageAlt}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImgErr(true)}
            className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-[#0B101C]">
            {renderOtherIcon(item.iconKey)}
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300">
              {renderOtherIcon(item.iconKey)}
              <span>Specialty Care</span>
            </span>
            <span className="font-display text-lg font-extrabold text-[#FF6B1A] tabular-nums">
              {formatRand(item.price)}
            </span>
          </div>
          <h4 className="mt-2 font-display text-base font-bold text-white">
            {item.name}
          </h4>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
            {item.description}
          </p>
        </div>

        <button
          type="button"
          onClick={onToggle}
          className={`mt-5 inline-flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-sm px-3 py-2 text-xs font-bold tracking-[0.06em] uppercase transition-colors ${
            isSelected
              ? 'bg-[#FF6B1A] text-white hover:bg-[#FF853D]'
              : 'border border-white/15 text-slate-200 hover:border-[#FF6B1A] hover:text-white'
          }`}
        >
          {isSelected ? (
            <>
              <Check className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Added to Quote</span>
            </>
          ) : (
            <>
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Add to Quote</span>
            </>
          )}
        </button>
      </div>
    </article>
  );
}

export function RestorationAndAddOnsSection({
  selectedRestorationIds,
  selectedAddOnIds,
  selectedOtherItemIds,
  onToggleRestoration,
  onToggleAddOn,
  onToggleOtherItem,
}: RestorationAndAddOnsSectionProps) {
  return (
    <section
      id="price-list"
      className="scroll-mt-16 border-t border-white/10 bg-[#070A12] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl space-y-20 px-4 sm:px-6 lg:px-8">
        {/* 5. Restoration Services */}
        <div>
          <ScrollReveal>
            <div className="max-w-2xl">
              <p className="text-xs font-bold tracking-[0.2em] text-[#FF6B1A] uppercase">
                Restoration Services
              </p>
              <h2
                className="mt-3 font-display font-extrabold tracking-tight text-white [text-wrap:balance]"
                style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', lineHeight: 1.15 }}
              >
                Repair, Repaint &amp; Structural Restoration
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-300">
                Select restoration treatments to include in your quote or inspection request.
              </p>
            </div>
          </ScrollReveal>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {RESTORATION_SERVICES.map((service, idx) => {
              const isSelected = selectedRestorationIds.includes(service.id);
              return (
                <ScrollReveal key={service.id} delayMs={idx * 45} className="h-full">
                  <button
                    type="button"
                    onClick={() => onToggleRestoration(service.id)}
                    aria-pressed={isSelected}
                    className={`group flex h-full w-full flex-col justify-between rounded-sm border p-5 text-left transition-all duration-200 hover:-translate-y-1 ${
                      isSelected
                        ? 'border-[#FF6B1A] bg-[#141D33] shadow-[0_0_20px_rgba(255,107,26,0.16)]'
                        : 'border-white/10 bg-[#101729] hover:border-[#FF6B1A]/60'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <span className="inline-flex h-8 w-8 items-center justify-center rounded-sm bg-[#070A12] border border-white/10">
                          {renderServiceIcon(service.iconKey)}
                        </span>
                        <span className="font-display text-xl font-extrabold text-[#FF6B1A] tabular-nums">
                          {formatRand(service.price)}
                        </span>
                      </div>

                      <h3 className="mt-4 font-display text-base font-bold text-white">
                        {service.name}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                        {service.description}
                      </p>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-3 text-xs font-bold tracking-wider uppercase">
                      <span className={isSelected ? 'text-[#FF853D]' : 'text-slate-300 group-hover:text-white'}>
                        {isSelected ? 'Selected' : 'Add Service'}
                      </span>
                      {isSelected ? (
                        <Check className="h-4 w-4 text-[#FF6B1A]" aria-hidden="true" />
                      ) : (
                        <Plus className="h-4 w-4 text-slate-400 group-hover:text-[#FF6B1A]" aria-hidden="true" />
                      )}
                    </div>
                  </button>
                </ScrollReveal>
              );
            })}
          </div>
        </div>

        {/* 6. Add-On Services */}
        <div>
          <ScrollReveal>
            <div className="max-w-2xl">
              <p className="text-xs font-bold tracking-[0.2em] text-[#FF6B1A] uppercase">
                Add-On Services
              </p>
              <h3
                className="mt-2 font-display font-extrabold tracking-tight text-white [text-wrap:balance]"
                style={{ fontSize: 'clamp(1.5rem, 2.5vw, 2.1rem)', lineHeight: 1.15 }}
              >
                Finish Upgrades &amp; Express Turnaround
              </h3>
            </div>
          </ScrollReveal>

          <div className="mt-8 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {ADDON_SERVICES.map((addon, idx) => {
              const isSelected = selectedAddOnIds.includes(addon.id);
              return (
                <ScrollReveal key={addon.id} delayMs={idx * 40}>
                  <button
                    type="button"
                    onClick={() => onToggleAddOn(addon.id)}
                    aria-pressed={isSelected}
                    className={`flex min-h-[96px] w-full items-start justify-between gap-3 rounded-sm border p-4 text-left transition-all duration-200 hover:-translate-y-0.5 ${
                      isSelected
                        ? 'border-[#FF6B1A] bg-[#141D33]'
                        : 'border-white/10 bg-[#0B101C] hover:border-[#FF6B1A]/60'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        {renderServiceIcon(addon.iconKey)}
                        <span className="font-display text-sm font-bold text-white">
                          {addon.name}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                        {addon.description}
                      </p>
                    </div>

                    <div className="flex flex-col items-end justify-between self-stretch shrink-0">
                      <span className="font-display text-base font-extrabold text-[#FF6B1A] tabular-nums">
                        {formatRand(addon.price)}
                      </span>
                      <span className="text-[11px] font-bold tracking-wider text-slate-300 uppercase">
                        {isSelected ? 'Added' : '+ Add'}
                      </span>
                    </div>
                  </button>
                </ScrollReveal>
              );
            })}
          </div>
        </div>

        {/* 7. Other Items & Services */}
        <div>
          <ScrollReveal>
            <div className="max-w-2xl">
              <p className="text-xs font-bold tracking-[0.2em] text-[#FF6B1A] uppercase">
                Other Items &amp; Services
              </p>
              <h3
                className="mt-2 font-display font-extrabold tracking-tight text-white [text-wrap:balance]"
                style={{ fontSize: 'clamp(1.5rem, 2.5vw, 2.1rem)', lineHeight: 1.15 }}
              >
                Caps, School Shoes, Slides &amp; Handbags
              </h3>
            </div>
          </ScrollReveal>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {OTHER_ITEMS.map((item, idx) => (
              <ScrollReveal key={item.id} delayMs={idx * 50} className="h-full">
                <OtherItemCard
                  item={item}
                  isSelected={selectedOtherItemIds.includes(item.id)}
                  onToggle={() => onToggleOtherItem(item.id)}
                />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
