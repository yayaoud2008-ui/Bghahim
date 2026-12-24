import { useEffect, useRef, useState } from 'react';
import { ArrowDown } from 'lucide-react';
import { HERO_IMAGE } from '../data/catalog';
import { CrescentStarMark } from './CelestialMotifs';

export function Hero() {
  const imageWrapRef = useRef<HTMLDivElement | null>(null);
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        const y = Math.min(window.scrollY || 0, window.innerHeight);
        if (imageWrapRef.current) {
          imageWrapRef.current.style.transform = `translate3d(0, ${y * 0.16}px, 0)`;
        }
        ticking = false;
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section
      id="top"
      aria-label="KYZO WEAR hero"
      className="relative min-h-[100svh] flex items-center overflow-hidden bg-[#050505]"
    >
      {/* Background moon campaign image with subtle scroll parallax */}
      <div
        ref={imageWrapRef}
        className="absolute inset-0 will-change-transform"
        aria-hidden="true"
      >
        {!imgFailed ? (
          <img
            src={HERO_IMAGE}
            alt="Minimalist silver crescent moon over a quiet obsidian night sky"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover object-[72%_42%] md:object-center hero-moon-motion opacity-95"
          />
        ) : (
          <div className="w-full h-full bg-[#050505] flex items-center justify-end pr-[12%]">
            <CrescentStarMark className="w-64 h-64 text-[#d6dae2]/35" />
          </div>
        )}
      </div>

      {/* Measured contrast scrims ensuring effortless ivory legibility */}
      <div
        className="absolute inset-0 bg-gradient-to-r from-[#050505]/92 via-[#050505]/58 to-[#050505]/18 pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#050505] via-[#050505]/70 to-transparent pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#050505]/75 to-transparent pointer-events-none"
        aria-hidden="true"
      />

      {/* Editorial Hero Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 pt-28 pb-20">
        <div className="max-w-2xl">
          <div className="flex items-center gap-3 mb-7 text-[#c5cbd6]">
            <CrescentStarMark className="w-4 h-4 text-[#e7e3da]" />
            <span className="font-display text-[11px] uppercase tracking-[0.28em]">
              Noir &amp; Starlight Edition
            </span>
          </div>

          <h1
            className="font-display font-normal text-[#f5f2eb] leading-[1.08] tracking-[0.06em]"
            style={{
              fontSize: 'clamp(2.5rem, 5.2vw, 4.75rem)',
              textWrap: 'balance',
            }}
          >
            Born Under the Night Sky
          </h1>

          <p className="mt-7 max-w-lg text-[19px] sm:text-[21px] leading-[1.6] font-light text-[#dcd8ce] tracking-[0.015em]">
            Black like the night, white like starlight. Quiet garments shaped for those
            who carry their own calm brilliance.
          </p>

          <div className="mt-11 flex flex-wrap items-center gap-6">
            <a
              href="#collection"
              className="inline-flex items-center justify-center px-8 py-4 min-h-[48px] bg-[#f5f2eb] text-[#050505] font-display text-[12px] uppercase tracking-[0.24em] hover:bg-white hover:shadow-[0_0_32px_rgba(245,242,235,0.28)] transition-all duration-300 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#f5f2eb] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505]"
            >
              Explore the Collection
            </a>
          </div>
        </div>
      </div>

      {/* Subtle scroll cue */}
      <a
        href="#collection"
        aria-label="Scroll to collection"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 inline-flex flex-col items-center gap-2 text-[#b8bec9]/80 hover:text-[#f5f2eb] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#f5f2eb]"
      >
        <span className="font-display text-[10px] uppercase tracking-[0.28em]">
          Scroll
        </span>
        <ArrowDown className="w-3.5 h-3.5 stroke-[1.25]" aria-hidden="true" />
      </a>
    </section>
  );
}
