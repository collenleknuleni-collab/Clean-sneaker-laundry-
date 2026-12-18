import { useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { BEFORE_AFTER_GALLERY } from '../data/sneakerCareData';
import { clampComparisonPercent } from '../utils/booking';
import { ScrollReveal } from './ScrollReveal';

export function GallerySection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [splitPercent, setSplitPercent] = useState(50);
  const [beforeError, setBeforeError] = useState(false);
  const [afterError, setAfterError] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const isDraggingRef = useRef(false);

  const activePair = BEFORE_AFTER_GALLERY[activeIndex] || BEFORE_AFTER_GALLERY[0];

  const updateFromClientX = (clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect || rect.width <= 0) return;
    const rawPercent = ((clientX - rect.left) / rect.width) * 100;
    setSplitPercent(clampComparisonPercent(rawPercent));
  };

  const handleSelectPair = (idx: number) => {
    setActiveIndex(idx);
    setBeforeError(false);
    setAfterError(false);
    setSplitPercent(50);
  };

  return (
    <section
      id="gallery"
      className="scroll-mt-16 border-t border-white/10 bg-[#070A12] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-bold tracking-[0.2em] text-[#FF6B1A] uppercase">
                Before &amp; After Gallery
              </p>
              <h2
                className="mt-3 font-display font-extrabold tracking-tight text-white [text-wrap:balance]"
                style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', lineHeight: 1.15 }}
              >
                Inspect the Transformation Up Close
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-300">
                Slide across the frame to compare soiled uppers and yellowed midsoles against
                bright, studio-cleaned sneaker finishes.
              </p>
            </div>

            <p className="max-w-sm text-xs leading-relaxed text-slate-400">
              Illustrative studio care demonstrations—shown as visual capability previews
              rather than claimed customer commissions.
            </p>
          </div>
        </ScrollReveal>

        {/* Interactive Pair Tabs */}
        <div className="mt-8 flex flex-wrap gap-2">
          {BEFORE_AFTER_GALLERY.map((pair, idx) => (
            <button
              key={pair.id}
              type="button"
              onClick={() => handleSelectPair(idx)}
              className={`min-h-[40px] rounded-sm px-4 py-2 text-xs font-bold tracking-wider uppercase transition-colors ${
                activeIndex === idx
                  ? 'bg-[#FF6B1A] text-white'
                  : 'border border-white/15 bg-[#101729] text-slate-300 hover:border-[#FF6B1A]/60 hover:text-white'
              }`}
            >
              {pair.title}
            </button>
          ))}
        </div>

        <div className="mt-6 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          {/* Interactive Slider Showcase */}
          <div className="lg:col-span-8">
            <div
              ref={containerRef}
              onPointerDown={(e) => {
                isDraggingRef.current = true;
                e.currentTarget.setPointerCapture(e.pointerId);
                updateFromClientX(e.clientX);
              }}
              onPointerMove={(e) => {
                if (isDraggingRef.current) {
                  updateFromClientX(e.clientX);
                }
              }}
              onPointerUp={(e) => {
                isDraggingRef.current = false;
                if (e.currentTarget.hasPointerCapture(e.pointerId)) {
                  e.currentTarget.releasePointerCapture(e.pointerId);
                }
              }}
              className="group relative aspect-[4/3] w-full cursor-ew-resize select-none overflow-hidden rounded-sm border border-[#FF6B1A]/35 bg-[#101729]"
            >
              {/* After Layer */}
              <div className="absolute inset-0">
                {!afterError ? (
                  <img
                    src={activePair.afterImagePath}
                    alt={`${activePair.title} - after sneaker care`}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={() => setAfterError(true)}
                    className={`h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.02] ${
                      activePair.flipAfterToMatchAngle ? '-scale-x-100' : ''
                    }`}
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-[#101729] text-sm text-slate-200">
                    {activePair.afterLabel}
                  </div>
                )}
              </div>

              {/* Before Layer */}
              <div
                className="absolute inset-0"
                style={{ clipPath: `inset(0 ${100 - splitPercent}% 0 0)` }}
              >
                {!beforeError ? (
                  <img
                    src={activePair.beforeImagePath}
                    alt={`${activePair.title} - before sneaker care`}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={() => setBeforeError(true)}
                    className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-[#0B101C] text-sm text-slate-300">
                    {activePair.beforeLabel}
                  </div>
                )}
              </div>

              <div className="pointer-events-none absolute top-4 left-4 bg-[#070A12]/85 px-3 py-1.5 text-xs font-bold tracking-wider text-slate-200 uppercase backdrop-blur-sm">
                Before
              </div>
              <div className="pointer-events-none absolute top-4 right-4 bg-[#FF6B1A] px-3 py-1.5 text-xs font-bold tracking-wider text-white uppercase">
                After
              </div>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 w-0.5 bg-[#FF6B1A]"
                style={{ left: `${splitPercent}%` }}
              >
                <div className="absolute top-1/2 left-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#FF6B1A] bg-[#070A12] text-white shadow-lg">
                  <MoveHorizontal className="h-4 w-4 text-[#FF6B1A]" />
                </div>
              </div>
            </div>

            <div className="mt-4 flex flex-col gap-4 rounded-sm border border-white/10 bg-[#101729] p-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-1 items-center gap-3">
                <label
                  htmlFor="gallery-compare-range"
                  className="text-xs font-semibold text-slate-200 whitespace-nowrap"
                >
                  Compare Slider
                </label>
                <input
                  id="gallery-compare-range"
                  type="range"
                  min={5}
                  max={95}
                  value={splitPercent}
                  onChange={(e) => setSplitPercent(clampComparisonPercent(Number(e.target.value)))}
                  aria-label="Before and after comparison position"
                  className="h-2 w-full cursor-pointer accent-[#FF6B1A]"
                />
                <span className="w-10 text-right text-xs font-bold text-[#FF6B1A] tabular-nums">
                  {splitPercent}%
                </span>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setSplitPercent(90)}
                  className={`min-h-[36px] rounded-sm px-3 py-1.5 text-xs font-bold uppercase transition-colors ${
                    splitPercent >= 80
                      ? 'bg-[#FF6B1A] text-white'
                      : 'border border-white/15 text-slate-300 hover:border-[#FF6B1A]'
                  }`}
                >
                  Before
                </button>
                <button
                  type="button"
                  onClick={() => setSplitPercent(50)}
                  className={`min-h-[36px] rounded-sm px-3 py-1.5 text-xs font-bold uppercase transition-colors ${
                    splitPercent > 20 && splitPercent < 80
                      ? 'bg-[#FF6B1A] text-white'
                      : 'border border-white/15 text-slate-300 hover:border-[#FF6B1A]'
                  }`}
                >
                  50 / 50
                </button>
                <button
                  type="button"
                  onClick={() => setSplitPercent(10)}
                  className={`min-h-[36px] rounded-sm px-3 py-1.5 text-xs font-bold uppercase transition-colors ${
                    splitPercent <= 20
                      ? 'bg-[#FF6B1A] text-white'
                      : 'border border-white/15 text-slate-300 hover:border-[#FF6B1A]'
                  }`}
                >
                  After
                </button>
              </div>
            </div>
          </div>

          {/* Right: Side-by-Side Hover Detail Cards */}
          <div className="flex flex-col justify-between gap-5 lg:col-span-4">
            <div className="rounded-sm border border-white/10 bg-[#101729] p-6">
              <p className="text-xs font-bold tracking-[0.16em] text-[#FF6B1A] uppercase">
                {activePair.category}
              </p>
              <h3 className="mt-2 font-display text-xl font-extrabold text-white">
                {activePair.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                {activePair.summary}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="group overflow-hidden rounded-sm border border-white/10 bg-[#101729]">
                <img
                  src={activePair.beforeImagePath}
                  alt={activePair.beforeLabel}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <p className="p-2.5 text-xs font-semibold text-slate-300">
                  {activePair.beforeLabel}
                </p>
              </div>
              <div className="group overflow-hidden rounded-sm border border-[#FF6B1A]/40 bg-[#101729]">
                <img
                  src={activePair.afterImagePath}
                  alt={activePair.afterLabel}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <p className="p-2.5 text-xs font-semibold text-[#FF853D]">
                  {activePair.afterLabel}
                </p>
              </div>
            </div>

            <a
              href="#contact"
              className="inline-flex min-h-[48px] w-full items-center justify-center rounded-sm bg-[#FF6B1A] px-5 py-3 text-xs font-bold tracking-[0.08em] text-white uppercase transition-colors hover:bg-[#FF853D]"
            >
              Request Restoration Inspection
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
