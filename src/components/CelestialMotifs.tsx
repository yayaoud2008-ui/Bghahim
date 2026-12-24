import { useEffect, useMemo, useRef } from 'react';
import type { PlateVariant } from '../data/catalog';

interface LogoProps {
  compact?: boolean;
  className?: string;
}

export function CrescentStarMark({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M17.8 4.4A9.6 9.6 0 1 0 23.6 19a8.2 8.2 0 0 1-5.8-14.6Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M21 5.6L21.55 7.45L23.4 8L21.55 8.55L21 10.4L20.45 8.55L18.6 8L20.45 7.45L21 5.6Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function KyzoLogo({ compact = false, className = '' }: LogoProps) {
  return (
    <span
      className={`inline-flex items-center gap-2.5 font-display uppercase whitespace-nowrap shrink-0 text-[#f5f2eb] ${
        compact ? 'text-[15px] tracking-[0.28em]' : 'text-[17px] tracking-[0.32em]'
      } ${className}`}
    >
      <CrescentStarMark className={compact ? 'w-[17px] h-[17px] text-[#e4e7ed]' : 'w-[19px] h-[19px] text-[#e4e7ed]'} />
      <span>KYZO WEAR</span>
    </span>
  );
}

export function StarDivider({
  variant = 'star',
  className = '',
}: {
  variant?: 'star' | 'moon';
  className?: string;
}) {
  return (
    <div
      className={`flex items-center justify-center gap-5 w-full max-w-4xl mx-auto px-6 ${className}`}
      aria-hidden="true"
    >
      <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#c7ccd6]/25 to-[#c7ccd6]/40" />
      {variant === 'moon' ? (
        <div className="flex items-center gap-2.5 text-[#d7dbe3]/80">
          <span className="w-1 h-1 rounded-full bg-[#c9ced8]/55" />
          <CrescentStarMark className="w-4 h-4" />
          <span className="w-1 h-1 rounded-full bg-[#c9ced8]/55" />
        </div>
      ) : (
        <div className="flex items-center gap-3 text-[#d7dbe3]/75">
          <span className="w-1 h-1 rounded-full bg-[#c9ced8]/45" />
          <svg viewBox="0 0 18 18" className="w-3.5 h-3.5" fill="currentColor">
            <path d="M9 0.5L10.35 7.65L17.5 9L10.35 10.35L9 17.5L7.65 10.35L0.5 9L7.65 7.65L9 0.5Z" />
          </svg>
          <span className="w-1 h-1 rounded-full bg-[#c9ced8]/45" />
        </div>
      )}
      <span className="h-px flex-1 bg-gradient-to-l from-transparent via-[#c7ccd6]/25 to-[#c7ccd6]/40" />
    </div>
  );
}

interface StarSpec {
  id: number;
  x: number;
  y: number;
  size: number;
  opacity: number;
  duration: string;
  delay: string;
  layer: 1 | 2;
}

function seededRandom(seed: number): () => number {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

export function StarfieldBackground() {
  const layerOneRef = useRef<HTMLDivElement | null>(null);
  const layerTwoRef = useRef<HTMLDivElement | null>(null);

  const stars = useMemo<StarSpec[]>(() => {
    const rand = seededRandom(4207);
    return Array.from({ length: 78 }, (_, idx) => {
      const layer: 1 | 2 = idx % 3 === 0 ? 2 : 1;
      const isLarger = rand() > 0.88;
      return {
        id: idx,
        x: Math.round(rand() * 10000) / 100,
        y: Math.round(rand() * 10000) / 100,
        size: isLarger ? 2.1 : rand() > 0.5 ? 1.4 : 1,
        opacity: Math.round((0.2 + rand() * 0.65) * 100) / 100,
        duration: `${(4 + rand() * 5.5).toFixed(1)}s`,
        delay: `${(rand() * 6).toFixed(1)}s`,
        layer,
      };
    });
  }, []);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let ticking = false;
    const handleScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        const scrollY = window.scrollY || 0;
        if (layerOneRef.current) {
          layerOneRef.current.style.transform = `translate3d(0, ${-(scrollY * 0.045)}px, 0)`;
        }
        if (layerTwoRef.current) {
          layerTwoRef.current.style.transform = `translate3d(0, ${-(scrollY * 0.095)}px, 0)`;
        }
        ticking = false;
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const layerOne = stars.filter((s) => s.layer === 1);
  const layerTwo = stars.filter((s) => s.layer === 2);

  return (
    <div
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Distant starfield layer */}
      <div
        ref={layerOneRef}
        className="absolute inset-x-0 -top-24 -bottom-24 will-change-transform"
      >
        {layerOne.map((star) => (
          <span
            key={star.id}
            className="absolute rounded-full bg-[#f5f2eb] star-twinkle"
            style={{
              left: `${star.x}%`,
              top: `${star.y}%`,
              width: `${star.size}px`,
              height: `${star.size}px`,
              opacity: star.opacity,
              ['--twinkle-duration' as string]: star.duration,
              ['--twinkle-delay' as string]: star.delay,
            }}
          />
        ))}
      </div>

      {/* Closer gentle parallax layer */}
      <div
        ref={layerTwoRef}
        className="absolute inset-x-0 -top-32 -bottom-32 will-change-transform"
      >
        {layerTwo.map((star) => (
          <span
            key={star.id}
            className="absolute rounded-full bg-[#e4e8ef] star-twinkle"
            style={{
              left: `${star.x}%`,
              top: `${star.y}%`,
              width: `${star.size}px`,
              height: `${star.size}px`,
              opacity: star.opacity,
              ['--twinkle-duration' as string]: star.duration,
              ['--twinkle-delay' as string]: star.delay,
            }}
          />
        ))}
      </div>

      {/* Occasional shooting stars */}
      <div className="shooting-star absolute top-[18%] right-[8%]" />
      <div className="shooting-star shooting-star-secondary absolute top-[44%] right-[22%]" />
    </div>
  );
}

/**
 * Refined minimalist atelier silhouette plate used for catalog slots without
 * dedicated photography yet. Styled deliberately as celestial draft artwork.
 */
export function PlaceholderGarmentPlate({ variant }: { variant: PlateVariant }) {
  return (
    <div className="relative w-full h-full flex items-center justify-center bg-[#09090c] overflow-hidden">
      {/* Subtle radial moonlight halo */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 42%, rgba(196, 204, 218, 0.085) 0%, rgba(10, 10, 13, 0) 64%)',
        }}
      />

      {/* Delicate corner registration ticks */}
      <span className="absolute top-4 left-4 w-3 h-3 border-t border-l border-[#cfd5e0]/25" />
      <span className="absolute top-4 right-4 w-3 h-3 border-t border-r border-[#cfd5e0]/25" />
      <span className="absolute bottom-11 left-4 w-3 h-3 border-b border-l border-[#cfd5e0]/25" />
      <span className="absolute bottom-11 right-4 w-3 h-3 border-b border-r border-[#cfd5e0]/25" />

      {/* Faint constellation backdrop dots */}
      <svg
        viewBox="0 0 300 400"
        className="w-[74%] h-[74%] text-[#e7e4dc]/85 transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <circle cx="52" cy="70" r="1.2" fill="currentColor" opacity="0.45" />
        <circle cx="248" cy="96" r="1.4" fill="currentColor" opacity="0.55" />
        <circle cx="228" cy="54" r="1" fill="currentColor" opacity="0.35" />
        <circle cx="68" cy="306" r="1.2" fill="currentColor" opacity="0.35" />
        <circle cx="238" cy="292" r="1.1" fill="currentColor" opacity="0.45" />

        {variant === 'hoodie-constellation' && (
          <>
            <path
              d="M116 96C116 74 132 62 150 62C168 62 184 74 184 96L222 114L244 226L212 232L198 168V302H102V168L88 232L56 226L78 114L116 96Z"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeLinejoin="round"
              fill="#111116"
            />
            <path
              d="M118 96C128 116 140 124 150 124C160 124 172 116 182 96"
              stroke="currentColor"
              strokeWidth="0.9"
              opacity="0.55"
            />
            {/* Minimal spine constellation */}
            <path
              d="M150 144L142 174L158 202L146 236L152 268"
              stroke="#f5f2eb"
              strokeWidth="0.8"
              opacity="0.6"
              strokeDasharray="2 3"
            />
            <circle cx="150" cy="144" r="2.2" fill="#f5f2eb" />
            <circle cx="142" cy="174" r="1.7" fill="#f5f2eb" />
            <circle cx="158" cy="202" r="2.4" fill="#f5f2eb" />
            <circle cx="146" cy="236" r="1.8" fill="#f5f2eb" />
            <circle cx="152" cy="268" r="2" fill="#f5f2eb" />
            <path
              d="M150 135L151.4 139.2L155.6 140.5L151.4 141.8L150 146L148.6 141.8L144.4 140.5L148.6 139.2L150 135Z"
              fill="#f5f2eb"
            />
          </>
        )}

        {variant === 'tee-lunar-back' && (
          <>
            <path
              d="M112 96C126 112 174 112 188 96L238 118L218 182L192 170V308H108V170L82 182L62 118L112 96Z"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeLinejoin="round"
              fill="#111116"
            />
            <path
              d="M114 97C128 118 172 118 186 97"
              stroke="currentColor"
              strokeWidth="0.8"
              opacity="0.5"
            />
            {/* Lunar arc emblem */}
            <circle
              cx="150"
              cy="192"
              r="34"
              stroke="currentColor"
              strokeWidth="0.65"
              opacity="0.3"
            />
            <path
              d="M158 168A24 24 0 1 0 172 208A20 20 0 0 1 158 168Z"
              stroke="#f5f2eb"
              strokeWidth="1.15"
              opacity="0.92"
            />
            <path
              d="M167 171L168.4 175.6L173 177L168.4 178.4L167 183L165.6 178.4L161 177L165.6 175.6L167 171Z"
              fill="#f5f2eb"
            />
          </>
        )}

        {variant === 'jacket-eclipse-coat' && (
          <>
            <path
              d="M118 68L150 96L182 68L228 92L244 252L214 258L202 156V334H98V156L86 258L56 252L72 92L118 68Z"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeLinejoin="round"
              fill="#111116"
            />
            <path d="M150 96V334" stroke="currentColor" strokeWidth="0.9" opacity="0.55" />
            <path d="M126 108L142 154L150 96" stroke="currentColor" strokeWidth="0.85" opacity="0.55" />
            <path d="M174 108L158 154L150 96" stroke="currentColor" strokeWidth="0.85" opacity="0.55" />
            <line x1="112" y1="226" x2="136" y2="226" stroke="currentColor" strokeWidth="0.9" opacity="0.6" />
            <line x1="164" y1="226" x2="188" y2="226" stroke="currentColor" strokeWidth="0.9" opacity="0.6" />
            {/* Tiny moon phase buttons */}
            <circle cx="142" cy="184" r="2.2" fill="#f5f2eb" opacity="0.7" />
            <circle cx="142" cy="212" r="2.2" stroke="#f5f2eb" strokeWidth="0.9" opacity="0.7" />
            <circle cx="142" cy="240" r="2.2" fill="#f5f2eb" opacity="0.7" />
          </>
        )}

        {variant === 'accessory-crescent-ring' && (
          <>
            <ellipse
              cx="150"
              cy="208"
              rx="66"
              ry="72"
              stroke="currentColor"
              strokeWidth="1.2"
              fill="#111116"
            />
            <ellipse
              cx="150"
              cy="208"
              rx="48"
              ry="54"
              stroke="currentColor"
              strokeWidth="0.9"
              fill="#09090c"
              opacity="0.9"
            />
            <path
              d="M150 136C166 136 179 144 185 156C174 149 162 146 150 146C138 146 126 149 115 156C121 144 134 136 150 136Z"
              fill="#f5f2eb"
              opacity="0.22"
            />
            <path
              d="M154 114A14 14 0 1 0 163 137A11.5 11.5 0 0 1 154 114Z"
              stroke="#f5f2eb"
              strokeWidth="1.15"
            />
            <path
              d="M161 116L161.9 119.1L165 120L161.9 120.9L161 124L160.1 120.9L157 120L160.1 119.1L161 116Z"
              fill="#f5f2eb"
            />
          </>
        )}

        {variant === 'accessory-star-cap' && (
          <>
            <path
              d="M68 228C68 156 104 126 150 126C196 126 232 156 232 228"
              stroke="currentColor"
              strokeWidth="1.2"
              fill="#111116"
            />
            <path
              d="M52 228C96 244 204 244 248 228C236 254 204 268 150 268C96 268 64 254 52 228Z"
              stroke="currentColor"
              strokeWidth="1.2"
              fill="#0f0f14"
            />
            <path d="M150 126V238" stroke="currentColor" strokeWidth="0.7" opacity="0.35" />
            <path d="M150 126C124 156 112 192 108 232" stroke="currentColor" strokeWidth="0.7" opacity="0.3" />
            <path d="M150 126C176 156 188 192 192 232" stroke="currentColor" strokeWidth="0.7" opacity="0.3" />
            <circle cx="150" cy="126" r="3" fill="#f5f2eb" opacity="0.65" />
            <path
              d="M150 176L152.2 183.8L160 186L152.2 188.2L150 196L147.8 188.2L140 186L147.8 183.8L150 176Z"
              fill="#f5f2eb"
            />
          </>
        )}
      </svg>
    </div>
  );
}
