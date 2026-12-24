import { useState } from 'react';
import { Check } from 'lucide-react';
import {
  PRODUCTS,
  formatDzd,
  type Product,
  type ProductCategory,
} from '../data/catalog';
import { useReveal } from '../hooks/useReveal';
import { PlaceholderGarmentPlate } from './CelestialMotifs';

type FilterOption = 'All' | ProductCategory;

const FILTER_OPTIONS: FilterOption[] = [
  'All',
  'Hoodies',
  'T-Shirts',
  'Jackets',
  'Accessories',
];

interface CollectionProps {
  onAddToCart: (product: Product, size: string) => void;
}

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product, size: string) => void;
  delayMs: number;
}

function ProductCard({ product, onAddToCart, delayMs }: ProductCardProps) {
  const [selectedSize, setSelectedSize] = useState<string>(product.defaultSize);
  const [justAdded, setJustAdded] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);
  const { ref, isVisible } = useReveal<HTMLElement>(0.1);

  const handleAdd = () => {
    onAddToCart(product, selectedSize);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1400);
  };

  return (
    <article
      ref={ref}
      className={`group flex flex-col bg-[#08080a] border border-[#d6dae2]/14 hover:border-[#e6e9ef]/35 celestial-card-glow reveal-item ${
        isVisible ? 'is-visible' : ''
      }`}
      style={{ transitionDelay: `${Math.min(delayMs, 260)}ms` }}
    >
      {/* Uniform 3:4 product visual */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#0a0a0d] border-b border-[#d6dae2]/10">
        {product.imageUrl && !imgFailed ? (
          <img
            src={product.imageUrl}
            alt={product.imageAlt}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <PlaceholderGarmentPlate variant={product.plateVariant ?? 'hoodie-constellation'} />
        )}

        {/* Quiet unboxed placeholder photo notice with subtle contrast scrim */}
        <div className="absolute inset-x-0 bottom-0 pt-10 pb-3 px-4 bg-gradient-to-t from-[#050505]/92 via-[#050505]/55 to-transparent flex items-center justify-between gap-2">
          <span className="font-body italic text-[13px] tracking-[0.03em] text-[#d6d3cb]/90">
            {product.photoNote}
          </span>
        </div>
      </div>

      {/* Contiguous product metadata and purchase controls */}
      <div className="flex flex-col flex-1 p-5 sm:p-6">
        <div className="text-[11px] font-display uppercase tracking-[0.2em] text-[#a7adb8]">
          <span>{product.category}</span>
          <span className="mx-2 text-[#6e7480]" aria-hidden="true">
            ·
          </span>
          <span className="normal-case font-body tracking-[0.04em] text-[14px] text-[#aeb3bc]">
            {product.subtitle.split(' · ')[0]}
          </span>
        </div>

        <h3 className="mt-2 font-display text-[17px] tracking-[0.06em] text-[#f5f2eb] font-normal">
          {product.name}
        </h3>

        <p className="mt-2 text-[16px] leading-[1.55] text-[#c7c3ba] font-light">
          {product.description}
        </p>

        {/* Placeholder DZD Price */}
        <div className="mt-5 pt-4 border-t border-[#d6dae2]/10 flex items-baseline justify-between gap-3">
          <span className="font-display text-[16px] tracking-[0.08em] text-[#f5f2eb] tabular-nums">
            {formatDzd(product.priceDzd)}
          </span>
          <span className="text-[13px] italic text-[#9fa5b1]">
            Placeholder price
          </span>
        </div>

        {/* Size Selector */}
        <div className="mt-4">
          <div className="flex items-center justify-between mb-2">
            <span className="font-display text-[10px] uppercase tracking-[0.2em] text-[#a7adb8]">
              Size
            </span>
            <span className="text-[13px] text-[#d7d3ca] tabular-nums">
              Selected: {selectedSize}
            </span>
          </div>
          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-label={`Select size for ${product.name}`}
          >
            {product.sizes.map((size) => {
              const active = selectedSize === size;
              return (
                <button
                  key={size}
                  type="button"
                  onClick={() => setSelectedSize(size)}
                  aria-pressed={active}
                  className={`min-w-[44px] min-h-[40px] px-3 font-display text-[11px] tracking-[0.12em] border transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#f5f2eb] ${
                    active
                      ? 'bg-[#f5f2eb] text-[#050505] border-[#f5f2eb]'
                      : 'bg-transparent text-[#d8d4cb] border-[#d6dae2]/22 hover:border-[#f5f2eb]/60 hover:text-white'
                  }`}
                >
                  {size}
                </button>
              );
            })}
          </div>
        </div>

        {/* Add to Cart Button pinned to card baseline */}
        <button
          type="button"
          onClick={handleAdd}
          className={`mt-6 w-full min-h-[44px] py-3 px-4 border font-display text-[11px] uppercase tracking-[0.22em] inline-flex items-center justify-center gap-2 transition-all duration-300 cursor-pointer celestial-glow focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#f5f2eb] ${
            justAdded
              ? 'bg-[#e7e3da] text-[#050505] border-[#e7e3da]'
              : 'bg-transparent text-[#f5f2eb] border-[#d6dae2]/35 hover:bg-[#f5f2eb] hover:text-[#050505] hover:border-[#f5f2eb]'
          }`}
        >
          {justAdded ? (
            <>
              <Check className="w-3.5 h-3.5 stroke-[1.75]" aria-hidden="true" />
              <span>Added to Bag</span>
            </>
          ) : (
            <span>Add to Cart</span>
          )}
        </button>
      </div>
    </article>
  );
}

export function Collection({ onAddToCart }: CollectionProps) {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('All');
  const { ref: headingRef, isVisible: headingVisible } = useReveal<HTMLDivElement>(0.15);

  const visibleProducts =
    activeFilter === 'All'
      ? PRODUCTS
      : PRODUCTS.filter((item) => item.category === activeFilter);

  return (
    <section
      id="collection"
      aria-labelledby="collection-heading"
      className="relative z-10 py-24 sm:py-32 px-5 sm:px-8 max-w-7xl mx-auto"
    >
      <div
        ref={headingRef}
        className={`flex flex-col items-center text-center max-w-2xl mx-auto reveal-item ${
          headingVisible ? 'is-visible' : ''
        }`}
      >
        <span className="font-display text-[11px] uppercase tracking-[0.28em] text-[#b4bac4]">
          The Collection
        </span>
        <h2
          id="collection-heading"
          className="mt-4 font-display font-normal text-[#f5f2eb] tracking-[0.07em] leading-[1.16]"
          style={{
            fontSize: 'clamp(1.9rem, 3.6vw, 3rem)',
            textWrap: 'balance',
          }}
        >
          Garments of Night &amp; Starlight
        </h2>
        <p className="mt-5 text-[18px] leading-[1.65] text-[#c9c5bc] font-light">
          Minimalist silhouettes crafted in deep black and soft ivory. Product images
          and DZD amounts below are clearly marked placeholders while final studio
          photography and pricing are prepared.
        </p>
      </div>

      {/* Category Filter Tabs */}
      <div
        className="mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 border-b border-[#d6dae2]/14 pb-4"
        role="tablist"
        aria-label="Filter collection by category"
      >
        {FILTER_OPTIONS.map((option) => {
          const isActive = activeFilter === option;
          return (
            <button
              key={option}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveFilter(option)}
              className={`relative pb-2.5 min-h-[40px] font-display text-[11px] uppercase tracking-[0.22em] transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#f5f2eb] ${
                isActive
                  ? 'text-[#f5f2eb]'
                  : 'text-[#9ea4b0] hover:text-[#e7e3da]'
              }`}
            >
              {option}
              <span
                className={`absolute inset-x-0 -bottom-[1px] h-px bg-[#f5f2eb] transition-transform duration-300 ease-out origin-center ${
                  isActive ? 'scale-x-100' : 'scale-x-0'
                }`}
              />
            </button>
          );
        })}
      </div>

      {/* Product Grid */}
      <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8">
        {visibleProducts.map((product, idx) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={onAddToCart}
            delayMs={(idx % 3) * 80}
          />
        ))}
      </div>
    </section>
  );
}
