import { useEffect, useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { KyzoLogo } from './CelestialMotifs';

interface NavbarProps {
  bagCount: number;
  onOpenBag: () => void;
}

const NAV_LINKS = [
  { label: 'Collection', href: '#collection' },
  { label: 'Our Story', href: '#our-story' },
  { label: 'Lookbook', href: '#lookbook' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({ bagCount, onOpenBag }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        scrolled || menuOpen
          ? 'bg-[#050505]/88 backdrop-blur-md border-b border-[#d6dae2]/14'
          : 'bg-gradient-to-b from-[#050505]/80 to-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-[68px] flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          aria-label="KYZO WEAR home"
          className="focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#e7e3da]/70 whitespace-nowrap shrink-0"
        >
          <KyzoLogo compact />
        </a>

        {/* Zone 2: Clean single-line nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative py-1 font-display text-[11px] uppercase tracking-[0.22em] text-[#d5d2ca] hover:text-[#f5f2eb] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#e7e3da]/70"
            >
              {link.label}
              <span className="absolute inset-x-0 bottom-0 h-px bg-[#e7e3da]/75 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300 ease-out" />
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary bag action (+ mobile menu toggle) */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenBag}
            aria-label={`Open shopping bag with ${bagCount} items`}
            className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] border border-[#d6dae2]/25 text-[#f5f2eb] font-display text-[11px] uppercase tracking-[0.2em] hover:border-[#f5f2eb]/70 hover:bg-[#f5f2eb]/5 transition-colors whitespace-nowrap shrink-0 cursor-pointer celestial-glow focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#f5f2eb]"
          >
            <ShoppingBag className="w-3.5 h-3.5 stroke-[1.5]" aria-hidden="true" />
            <span className="tabular-nums">Bag ({bagCount})</span>
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 border border-[#d6dae2]/20 text-[#f5f2eb] hover:border-[#f5f2eb]/60 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#f5f2eb]"
          >
            {menuOpen ? <X className="w-4 h-4 stroke-[1.5]" /> : <Menu className="w-4 h-4 stroke-[1.5]" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {menuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden bg-[#070709]/98 border-t border-[#d6dae2]/12 px-6 py-6 flex flex-col gap-1"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="py-3.5 font-display text-xs uppercase tracking-[0.24em] text-[#e7e3da] border-b border-[#d6dae2]/10 last:border-b-0 hover:text-white transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
