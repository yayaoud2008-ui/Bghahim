import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { LOOKBOOK_FRAMES, type LookbookFrame } from '../data/catalog';
import { useReveal } from '../hooks/useReveal';
import { CrescentStarMark } from './CelestialMotifs';

function LookbookCard({
  frame,
  className = '',
  onSelect,
  delayMs = 0,
}: {
  frame: LookbookFrame;
  className?: string;
  onSelect: () => void;
  delayMs?: number;
}) {
  const [imgFailed, setImgFailed] = useState(false);
  const { ref, isVisible } = useReveal<HTMLButtonElement>(0.12);

  return (
    <button
      ref={ref}
      type="button"
      onClick={onSelect}
      className={`group relative block w-full text-left overflow-hidden bg-[#09090c] border border-[#d6dae2]/14 hover:border-[#e6e9ef]/40 celestial-card-glow cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#f5f2eb] reveal-item ${
        isVisible ? 'is-visible' : ''
      } ${className}`}
      style={{ transitionDelay: `${delayMs}ms` }}
    >
      {!imgFailed ? (
        <img
          src={frame.imageUrl}
          alt={frame.imageAlt}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-[1.03]"
        />
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center bg-[#09090c] text-[#a7adb8]">
          <CrescentStarMark className="w-10 h-10 mb-3 text-[#d6dae2]/40" />
          <span className="font-display text-xs uppercase tracking-[0.22em]">
            {frame.title}
          </span>
        </div>
      )}

      {/* Measured scrim for quiet caption readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/90 via-[#050505]/20 to-transparent opacity-90 group-hover:opacity-100 transition-opacity duration-500" />

      <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 flex flex-col gap-1.5">
        <span className="font-display text-[10px] uppercase tracking-[0.24em] text-[#c2c7d1]">
          {frame.edition}
        </span>
        <h3 className="font-display text-[19px] sm:text-[22px] tracking-[0.07em] text-[#f5f2eb] font-normal">
          {frame.title}
        </h3>
        <p className="text-[16px] text-[#d5d1c8] font-light max-w-md leading-snug">
          {frame.caption}
        </p>
      </div>
    </button>
  );
}

export function Lookbook() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const { ref: headingRef, isVisible: headingVisible } = useReveal<HTMLDivElement>(0.15);

  const activeFrame = activeIndex !== null ? LOOKBOOK_FRAMES[activeIndex] : null;

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveIndex(null);
      } else if (e.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev === null ? 0 : (prev + 1) % LOOKBOOK_FRAMES.length
        );
      } else if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null
            ? 0
            : (prev - 1 + LOOKBOOK_FRAMES.length) % LOOKBOOK_FRAMES.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex]);

  const handlePrev = () => {
    setActiveIndex((prev) =>
      prev === null ? 0 : (prev - 1 + LOOKBOOK_FRAMES.length) % LOOKBOOK_FRAMES.length
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) =>
      prev === null ? 0 : (prev + 1) % LOOKBOOK_FRAMES.length
    );
  };

  const [portraitOne, wideCampaign, detailHoodie, detailJacket] = LOOKBOOK_FRAMES;

  return (
    <section
      id="lookbook"
      aria-labelledby="lookbook-heading"
      className="relative z-10 py-24 sm:py-32 px-5 sm:px-8 max-w-7xl mx-auto"
    >
      <div
        ref={headingRef}
        className={`flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 reveal-item ${
          headingVisible ? 'is-visible' : ''
        }`}
      >
        <div className="max-w-xl">
          <span className="font-display text-[11px] uppercase tracking-[0.28em] text-[#b4bac4]">
            Lookbook
          </span>
          <h2
            id="lookbook-heading"
            className="mt-4 font-display font-normal text-[#f5f2eb] tracking-[0.07em] leading-[1.16]"
            style={{
              fontSize: 'clamp(1.9rem, 3.6vw, 3rem)',
              textWrap: 'balance',
            }}
          >
            After Midnight Editorial
          </h2>
        </div>

        <p className="text-[18px] leading-[1.6] text-[#c7c3ba] font-light max-w-sm">
          Placeholder campaign studies exploring monochrome tailoring beneath silver
          moonlight. Select any plate to view full frame.
        </p>
      </div>

      {/* Editorial Asymmetric Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-7">
        {/* Large wide campaign frame */}
        <LookbookCard
          frame={wideCampaign}
          onSelect={() => setActiveIndex(1)}
          className="lg:col-span-12 aspect-[16/10] sm:aspect-[16/9]"
          delayMs={0}
        />

        {/* Three balanced editorial portraits */}
        <LookbookCard
          frame={portraitOne}
          onSelect={() => setActiveIndex(0)}
          className="lg:col-span-4 aspect-[3/4]"
          delayMs={60}
        />
        <LookbookCard
          frame={detailHoodie}
          onSelect={() => setActiveIndex(2)}
          className="lg:col-span-4 aspect-[3/4]"
          delayMs={120}
        />
        <LookbookCard
          frame={detailJacket}
          onSelect={() => setActiveIndex(3)}
          className="lg:col-span-4 aspect-[3/4]"
          delayMs={180}
        />
      </div>

      {/* Fullscreen Editorial Lightbox */}
      {activeFrame && activeIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-[#050505]/95 backdrop-blur-md flex flex-col justify-between p-5 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={`Lookbook view: ${activeFrame.title}`}
        >
          {/* Top bar */}
          <div className="flex items-center justify-between gap-4">
            <span className="font-display text-[11px] uppercase tracking-[0.26em] text-[#c2c7d1] tabular-nums">
              {String(activeIndex + 1).padStart(2, '0')} /{' '}
              {String(LOOKBOOK_FRAMES.length).padStart(2, '0')} · {activeFrame.edition}
            </span>
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="Close lookbook viewer"
              className="w-11 h-11 inline-flex items-center justify-center border border-[#d6dae2]/25 text-[#f5f2eb] hover:border-[#f5f2eb] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4 stroke-[1.5]" />
            </button>
          </div>

          {/* Image center */}
          <div className="relative flex-1 min-h-0 flex items-center justify-center my-6">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous lookbook photo"
              className="hidden sm:inline-flex items-center justify-center w-12 h-12 border border-[#d6dae2]/25 text-[#f5f2eb] hover:border-[#f5f2eb] hover:bg-white/5 transition-colors cursor-pointer mr-6 shrink-0"
            >
              <ChevronLeft className="w-5 h-5 stroke-[1.25]" />
            </button>

            <div className="relative max-w-5xl max-h-full w-full h-full flex items-center justify-center">
              <img
                src={activeFrame.imageUrl}
                alt={activeFrame.imageAlt}
                referrerPolicy="no-referrer"
                className="max-w-full max-h-[70vh] object-contain border border-[#d6dae2]/14"
              />
            </div>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next lookbook photo"
              className="hidden sm:inline-flex items-center justify-center w-12 h-12 border border-[#d6dae2]/25 text-[#f5f2eb] hover:border-[#f5f2eb] hover:bg-white/5 transition-colors cursor-pointer ml-6 shrink-0"
            >
              <ChevronRight className="w-5 h-5 stroke-[1.25]" />
            </button>
          </div>

          {/* Caption + mobile nav */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-t border-[#d6dae2]/12 pt-5">
            <div>
              <h3 className="font-display text-lg tracking-[0.08em] text-[#f5f2eb]">
                {activeFrame.title}
              </h3>
              <p className="mt-1 text-[17px] text-[#ccc8be] font-light">
                {activeFrame.caption}
              </p>
            </div>

            <div className="flex sm:hidden items-center gap-3">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous lookbook photo"
                className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-1.5 border border-[#d6dae2]/25 text-[#f5f2eb] font-display text-[11px] uppercase tracking-[0.18em]"
              >
                <ChevronLeft className="w-4 h-4" />
                Prev
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next lookbook photo"
                className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-1.5 border border-[#d6dae2]/25 text-[#f5f2eb] font-display text-[11px] uppercase tracking-[0.18em]"
              >
                Next
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
