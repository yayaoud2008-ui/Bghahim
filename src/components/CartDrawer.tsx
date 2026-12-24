import { useEffect, useState, type FormEvent } from 'react';
import { Check, Minus, Plus, Trash2, X } from 'lucide-react';
import { formatDzd, type Product } from '../data/catalog';
import { CrescentStarMark, PlaceholderGarmentPlate } from './CelestialMotifs';

export interface CartItem {
  key: string;
  product: Product;
  size: string;
  quantity: number;
}

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onClearCart: () => void;
}

interface InquiryFormState {
  fullName: string;
  phone: string;
  city: string;
}

export function CartDrawer({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [step, setStep] = useState<'bag' | 'inquiry' | 'confirmed'>('bag');
  const [form, setForm] = useState<InquiryFormState>({
    fullName: '',
    phone: '',
    city: '',
  });
  const [error, setError] = useState('');
  const [confirmedRef, setConfirmedRef] = useState('');
  const [confirmedTotal, setConfirmedTotal] = useState(0);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    if (!open && step === 'confirmed') {
      setStep('bag');
    }
  }, [open, step]);

  if (!open) return null;

  const subtotal = items.reduce(
    (sum, item) => sum + item.product.priceDzd * item.quantity,
    0
  );

  const handleInquirySubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!form.fullName.trim() || !form.phone.trim() || !form.city.trim()) {
      setError('Please complete your name, phone number, and city.');
      return;
    }
    setError('');
    const code = `KW-${String(Math.floor(1000 + Math.random() * 9000))}`;
    setConfirmedRef(code);
    setConfirmedTotal(subtotal);
    setStep('confirmed');
    onClearCart();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping bag"
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close shopping bag"
        onClick={onClose}
        className="absolute inset-0 bg-black/72 backdrop-blur-[2px] cursor-pointer"
      />

      {/* Drawer panel */}
      <aside className="relative z-10 w-full max-w-md h-full bg-[#08080b] border-l border-[#d6dae2]/18 flex flex-col text-[#f5f2eb]">
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#d6dae2]/14 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <CrescentStarMark className="w-4 h-4 text-[#d8dce4]" />
            <h2 className="font-display text-[13px] uppercase tracking-[0.24em]">
              {step === 'bag'
                ? 'Your Bag'
                : step === 'inquiry'
                ? 'Order Request'
                : 'Request Recorded'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close bag"
            className="w-10 h-10 inline-flex items-center justify-center border border-[#d6dae2]/18 text-[#dcd8cf] hover:text-white hover:border-[#f5f2eb]/60 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#f5f2eb]"
          >
            <X className="w-4 h-4 stroke-[1.5]" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {step === 'confirmed' ? (
            <div className="py-12 text-center flex flex-col items-center">
              <div className="w-12 h-12 rounded-full border border-[#e7e3da]/45 flex items-center justify-center text-[#f5f2eb]">
                <Check className="w-5 h-5 stroke-[1.5]" />
              </div>
              <h3 className="mt-6 font-display text-lg tracking-[0.12em]">
                Reference {confirmedRef}
              </h3>
              <p className="mt-4 text-[17px] leading-[1.6] text-[#ccc8be] max-w-xs">
                Thank you, {form.fullName}. Your preview order summary has been saved
                locally for {form.city}. Estimated placeholder total:{' '}
                <span className="text-[#f5f2eb] tabular-nums">
                  {formatDzd(confirmedTotal)}
                </span>
                .
              </p>
              <p className="mt-4 text-[14px] italic text-[#9fa5b1] max-w-xs">
                Note: This is a front-end preview request. No payment has been charged.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-8 px-7 py-3 min-h-[44px] border border-[#d6dae2]/35 font-display text-[11px] uppercase tracking-[0.22em] hover:bg-[#f5f2eb] hover:text-[#050505] transition-colors cursor-pointer"
              >
                Continue Exploring
              </button>
            </div>
          ) : step === 'inquiry' ? (
            <form onSubmit={handleInquirySubmit} className="space-y-6">
              <p className="text-[16px] leading-[1.6] text-[#ccc8be]">
                Enter your details below to preview an order reservation summary. Final
                pricing in DZD and shipping confirmation happen before dispatch.
              </p>

              <div>
                <label
                  htmlFor="kw-name"
                  className="block font-display text-[10px] uppercase tracking-[0.22em] text-[#b4bac4] mb-2"
                >
                  Full Name
                </label>
                <input
                  id="kw-name"
                  type="text"
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  placeholder="Your name"
                  className="w-full bg-transparent border-b border-[#d6dae2]/28 focus:border-[#f5f2eb] py-2.5 text-[17px] text-[#f5f2eb] placeholder:text-[#7c828e] focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="kw-phone"
                  className="block font-display text-[10px] uppercase tracking-[0.22em] text-[#b4bac4] mb-2"
                >
                  Phone Number
                </label>
                <input
                  id="kw-phone"
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="+213 ..."
                  className="w-full bg-transparent border-b border-[#d6dae2]/28 focus:border-[#f5f2eb] py-2.5 text-[17px] text-[#f5f2eb] placeholder:text-[#7c828e] focus:outline-none transition-colors tabular-nums"
                />
              </div>

              <div>
                <label
                  htmlFor="kw-city"
                  className="block font-display text-[10px] uppercase tracking-[0.22em] text-[#b4bac4] mb-2"
                >
                  Wilaya / City
                </label>
                <input
                  id="kw-city"
                  type="text"
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                  placeholder="Algiers, Oran, Constantine..."
                  className="w-full bg-transparent border-b border-[#d6dae2]/28 focus:border-[#f5f2eb] py-2.5 text-[17px] text-[#f5f2eb] placeholder:text-[#7c828e] focus:outline-none transition-colors"
                />
              </div>

              {error && (
                <p className="text-[14px] text-[#f5f2eb] border border-[#d6dae2]/30 px-3 py-2 bg-[#141418]">
                  {error}
                </p>
              )}

              <div className="pt-4 flex flex-col gap-3">
                <button
                  type="submit"
                  className="w-full min-h-[46px] py-3 bg-[#f5f2eb] text-[#050505] font-display text-[11px] uppercase tracking-[0.22em] hover:bg-white transition-colors cursor-pointer"
                >
                  Confirm Preview Request
                </button>
                <button
                  type="button"
                  onClick={() => setStep('bag')}
                  className="w-full min-h-[42px] py-2.5 border border-[#d6dae2]/22 text-[#d8d4cb] font-display text-[11px] uppercase tracking-[0.2em] hover:border-[#f5f2eb]/60 transition-colors cursor-pointer"
                >
                  Back to Bag
                </button>
              </div>
            </form>
          ) : items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-16">
              <CrescentStarMark className="w-9 h-9 text-[#8c929e]" />
              <p className="mt-5 font-display text-[14px] uppercase tracking-[0.2em] text-[#e7e3da]">
                Your bag is quiet
              </p>
              <p className="mt-2.5 text-[17px] text-[#a7adb8] max-w-xs">
                Explore the collection to select pieces crafted under the night sky.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-7 px-6 py-3 min-h-[44px] border border-[#d6dae2]/30 font-display text-[11px] uppercase tracking-[0.22em] text-[#f5f2eb] hover:bg-[#f5f2eb] hover:text-[#050505] transition-colors cursor-pointer"
              >
                Browse Collection
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-[#d6dae2]/12">
              {items.map((item) => (
                <li key={item.key} className="py-5 first:pt-0 flex gap-4">
                  <div className="w-20 aspect-[3/4] shrink-0 overflow-hidden bg-[#0c0c10] border border-[#d6dae2]/14">
                    {item.product.imageUrl ? (
                      <img
                        src={item.product.imageUrl}
                        alt={item.product.imageAlt}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <PlaceholderGarmentPlate
                        variant={item.product.plateVariant ?? 'hoodie-constellation'}
                      />
                    )}
                  </div>

                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-display text-[13px] tracking-[0.08em] text-[#f5f2eb] leading-snug">
                          {item.product.name}
                        </h3>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.key)}
                          aria-label={`Remove ${item.product.name} size ${item.size}`}
                          className="p-1.5 text-[#8f95a1] hover:text-[#f5f2eb] transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5 stroke-[1.5]" />
                        </button>
                      </div>
                      <p className="mt-1 text-[14px] text-[#a7adb8]">
                        Size {item.size} ·{' '}
                        <span className="tabular-nums text-[#dcd8cf]">
                          {formatDzd(item.product.priceDzd)}
                        </span>
                      </p>
                    </div>

                    <div className="mt-3 flex items-center justify-between gap-3">
                      <div className="inline-flex items-center border border-[#d6dae2]/20">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.key, -1)}
                          aria-label={`Decrease quantity of ${item.product.name}`}
                          className="w-9 h-9 inline-flex items-center justify-center text-[#dcd8cf] hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-8 text-center text-[14px] font-display tabular-nums text-[#f5f2eb]">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.key, 1)}
                          aria-label={`Increase quantity of ${item.product.name}`}
                          className="w-9 h-9 inline-flex items-center justify-center text-[#dcd8cf] hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <span className="font-display text-[13px] tracking-[0.06em] text-[#f5f2eb] tabular-nums">
                        {formatDzd(item.product.priceDzd * item.quantity)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer summary */}
        {step === 'bag' && items.length > 0 && (
          <div className="px-6 py-5 border-t border-[#d6dae2]/14 bg-[#060608]">
            <div className="flex items-baseline justify-between gap-4">
              <span className="font-display text-[11px] uppercase tracking-[0.22em] text-[#b4bac4]">
                Estimated Subtotal
              </span>
              <span className="font-display text-[18px] tracking-[0.08em] text-[#f5f2eb] tabular-nums">
                {formatDzd(subtotal)}
              </span>
            </div>
            <p className="mt-2 text-[13px] italic text-[#9fa5b1] leading-snug">
              Placeholder pricing in DZD. Final totals and delivery terms are confirmed
              before order fulfillment.
            </p>
            <button
              type="button"
              onClick={() => setStep('inquiry')}
              className="mt-5 w-full min-h-[46px] py-3 bg-[#f5f2eb] text-[#050505] font-display text-[11px] uppercase tracking-[0.24em] hover:bg-white transition-colors cursor-pointer celestial-glow"
            >
              Request Order Summary
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
