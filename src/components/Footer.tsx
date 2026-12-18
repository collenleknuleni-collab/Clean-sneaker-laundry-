import { BUSINESS_CONTACT_INFO } from '../data/sneakerCareData';

const FOOTER_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Price List', href: '#price-list' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Clean Club', href: '#clean-club' },
  { label: 'Contact', href: '#contact' },
];

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#05070D] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-start">
          <div className="space-y-2">
            <a
              href="#home"
              className="font-display text-lg font-extrabold tracking-[0.14em] text-white uppercase"
            >
              CLEAN <span className="text-[#FF6B1A]">SNEAKER</span> LAUNDRY
            </a>
            <p className="font-display text-sm font-bold tracking-[0.2em] text-[#FF6B1A] uppercase">
              {BUSINESS_CONTACT_INFO.slogan}
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-300">
              <a
                href={BUSINESS_CONTACT_INFO.phoneHref}
                className="transition-colors hover:text-[#FF853D] tabular-nums"
              >
                {BUSINESS_CONTACT_INFO.phoneDisplay}
              </a>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <a
                href={BUSINESS_CONTACT_INFO.emailHref}
                className="transition-colors hover:text-[#FF853D]"
              >
                {BUSINESS_CONTACT_INFO.emailDisplay}
              </a>
            </div>
            <p className="text-xs text-slate-400">
              {BUSINESS_CONTACT_INFO.locationDisplay}
            </p>
          </div>

          <nav aria-label="Footer Navigation" className="flex flex-wrap gap-x-6 gap-y-3">
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-slate-300 transition-colors hover:text-[#FF853D]"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-3 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>
            &copy; {new Date().getFullYear()} {BUSINESS_CONTACT_INFO.businessName}. All
            rights reserved.
          </p>
          <p>Prices may vary based on shoe condition. All items quoted after inspection.</p>
        </div>
      </div>
    </footer>
  );
}
