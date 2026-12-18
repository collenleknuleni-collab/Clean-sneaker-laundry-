import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  selectedCount: number;
}

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Price List', href: '#price-list' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Clean Club', href: '#clean-club' },
];

export function Navbar({ selectedCount }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#070A12]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:gap-8 lg:px-8">
        {/* Zone 1: Single-element Brand Wordmark */}
        <a
          href="#home"
          className="font-display text-sm font-extrabold tracking-[0.14em] text-white whitespace-nowrap shrink-0 transition-colors hover:text-[#FF853D] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF6B1A] sm:text-base"
        >
          CLEAN <span className="text-[#FF6B1A]">SNEAKER</span> LAUNDRY
        </a>

        {/* Zone 2: Concise Single-Line Navigation Links */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-6 md:flex lg:gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 text-sm font-medium text-slate-300 whitespace-nowrap shrink-0 transition-colors duration-200 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF6B1A] after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-left after:scale-x-0 after:bg-[#FF6B1A] after:transition-transform after:duration-200 hover:after:scale-x-100"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Drawer Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            className="hidden min-h-[40px] items-center justify-center rounded-sm bg-[#FF6B1A] px-5 py-2 text-xs font-bold tracking-[0.08em] text-white uppercase whitespace-nowrap shrink-0 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FF853D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6B1A] sm:inline-flex"
          >
            {selectedCount > 0 ? `Book Quote (${selectedCount})` : 'Book Now'}
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-white/15 text-white transition-colors hover:border-[#FF6B1A] hover:text-[#FF853D] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav-menu"
          aria-label="Mobile Navigation"
          className="border-t border-white/10 bg-[#0B101C] px-4 py-4 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center border-b border-white/5 px-2 text-sm font-medium text-slate-200 hover:text-[#FF853D]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="mt-3 flex min-h-[44px] items-center justify-center rounded-sm bg-[#FF6B1A] px-5 py-2.5 text-xs font-bold tracking-[0.08em] text-white uppercase hover:bg-[#FF853D]"
            >
              {selectedCount > 0 ? `Contact & Book (${selectedCount})` : 'Contact & Book'}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
