import { useReveal } from '../hooks/useReveal';
import { CrescentStarMark } from './CelestialMotifs';

export function OurStory() {
  const { ref, isVisible } = useReveal<HTMLDivElement>(0.18);

  return (
    <section
      id="our-story"
      aria-labelledby="story-heading"
      className="relative z-10 py-28 sm:py-36 px-5 sm:px-8 overflow-hidden"
    >
      {/* Delicate ambient moonlight wash */}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(ellipse 60% 50% at 50% 50%, rgba(196, 204, 218, 0.055) 0%, rgba(5, 5, 5, 0) 72%)',
        }}
      />

      <div
        ref={ref}
        className={`relative max-w-3xl mx-auto text-center reveal-item ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="flex justify-center mb-8">
          <CrescentStarMark className="w-8 h-8 text-[#e4e7ed]/85" />
        </div>

        <span className="font-display text-[11px] uppercase tracking-[0.28em] text-[#b4bac4]">
          Our Story
        </span>

        <h2
          id="story-heading"
          className="mt-4 font-display font-normal text-[#f5f2eb] tracking-[0.07em] leading-[1.18]"
          style={{
            fontSize: 'clamp(1.85rem, 3.4vw, 2.75rem)',
            textWrap: 'balance',
          }}
        >
          Black Like the Night
        </h2>

        <div className="mt-12 border-t border-b border-[#d6dae2]/14 py-12 sm:py-16 px-2 sm:px-8">
          <p className="text-[21px] sm:text-[24px] leading-[1.72] font-light text-[#e7e3da] tracking-[0.012em]">
            KYZO WEAR began with a simple habit: looking up. On quiet nights, the moon
            and stars felt like the only things that never tried to be anything else.
            We wanted clothes that carry that same calm confidence. Black like the
            night, white like starlight. Every piece is made for those who shine
            without asking for attention. KYZO WEAR: wear your own sky.
          </p>
        </div>

        <p className="mt-9 font-display text-[11px] uppercase tracking-[0.3em] text-[#a7adb8]">
          Wear Your Own Sky
        </p>
      </div>
    </section>
  );
}
