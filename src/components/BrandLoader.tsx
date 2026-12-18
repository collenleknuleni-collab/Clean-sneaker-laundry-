export function BrandLoader() {
  return (
    <div
      aria-hidden="true"
      className="animate-brand-intro pointer-events-none fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#070A12]"
    >
      <div className="text-center">
        <p className="font-display text-xl font-extrabold tracking-[0.18em] text-white uppercase sm:text-2xl">
          CLEAN <span className="text-[#FF6B1A]">SNEAKER</span> LAUNDRY
        </p>
        <p className="mt-2 text-xs font-semibold tracking-[0.26em] text-slate-300 uppercase">
          WE CLEAN. YOU FLEX.
        </p>
        <div className="mx-auto mt-4 h-0.5 w-44 overflow-hidden bg-white/10">
          <div className="animate-brand-bar h-full w-full bg-[#FF6B1A]" />
        </div>
      </div>
    </div>
  );
}
