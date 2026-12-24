import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { KyzoLogo, StarDivider } from './CelestialMotifs';

const NEWSLETTER_KEY = 'kyzo_newsletter_email';

const SOCIAL_LINKS = [
  { label: 'Instagram', href: 'https://instagram.com' },
  { label: 'TikTok', href: 'https://tiktok.com' },
  { label: 'Pinterest', href: 'https://pinterest.com' },
];

export function Footer() {
  const [email, setEmail] = useState('');
  const [subscribedEmail, setSubscribedEmail] = useState<string | null>(() => {
    try {
      return localStorage.getItem(NEWSLETTER_KEY);
    } catch {
      return null;
    }
  });
  const [error, setError] = useState('');

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = email.trim();
    if (!cleaned || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubscribedEmail(cleaned);
    setEmail('');
    try {
      localStorage.setItem(NEWSLETTER_KEY, cleaned);
    } catch {
      // Ignore storage restrictions
    }
  };

  return (
    <footer
      id="contact"
      className="relative z-10 pt-20 pb-12 px-5 sm:px-8 border-t border-[#d6dae2]/14 bg-[#050505]"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-12">
          {/* Newsletter */}
          <div className="lg:col-span-6 max-w-lg">
            <span className="font-display text-[11px] uppercase tracking-[0.28em] text-[#b4bac4]">
              Newsletter
            </span>
            <h2 className="mt-4 font-display font-normal text-[26px] sm:text-[32px] tracking-[0.06em] text-[#f5f2eb] leading-tight">
              Quiet Dispatches Under the Moon
            </h2>
            <p className="mt-4 text-[18px] leading-[1.6] text-[#c7c3ba] font-light">
              Receive private notes ahead of new garment releases and lookbook
              editions. No noise, only starlight.
            </p>

            {subscribedEmail ? (
              <div className="mt-8 inline-flex items-center gap-3 py-3 px-4 border border-[#d6dae2]/25 text-[#f5f2eb]">
                <Check className="w-4 h-4 stroke-[1.5] shrink-0" aria-hidden="true" />
                <span className="text-[16px]">
                  Subscribed with <span className="italic">{subscribedEmail}</span>
                </span>
              </div>
            ) : (
              <form
                onSubmit={handleSubscribe}
                noValidate
                className="mt-8 flex flex-col sm:flex-row sm:items-end gap-4"
              >
                <div className="flex-1">
                  <label htmlFor="newsletter-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="newsletter-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError('');
                    }}
                    placeholder="Enter your email address"
                    className="w-full bg-transparent border-b border-[#d6dae2]/30 focus:border-[#f5f2eb] py-3 text-[18px] text-[#f5f2eb] placeholder:text-[#848a96] focus:outline-none transition-colors"
                  />
                </div>
                <button
                  type="submit"
                  className="px-7 py-3 min-h-[46px] border border-[#d6dae2]/40 text-[#f5f2eb] font-display text-[11px] uppercase tracking-[0.22em] hover:bg-[#f5f2eb] hover:text-[#050505] hover:border-[#f5f2eb] transition-colors whitespace-nowrap shrink-0 cursor-pointer celestial-glow focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#f5f2eb]"
                >
                  Subscribe
                </button>
              </form>
            )}

            {error && (
              <p className="mt-3 text-[15px] text-[#e7e3da]" role="alert">
                {error}
              </p>
            )}
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <span className="font-display text-[11px] uppercase tracking-[0.28em] text-[#b4bac4]">
              Contact
            </span>
            <ul className="mt-5 space-y-3 text-[18px] text-[#d6d2c9] font-light">
              <li>
                <a
                  href="mailto:contact@kyzowear.com"
                  className="hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#f5f2eb]"
                >
                  contact@kyzowear.com
                </a>
              </li>
              <li className="text-[#aeb3bc]">Algiers · Algeria</li>
              <li className="text-[15px] italic text-[#9399a5]">
                Placeholder contact email
              </li>
            </ul>
          </div>

          {/* Social */}
          <div className="lg:col-span-3">
            <span className="font-display text-[11px] uppercase tracking-[0.28em] text-[#b4bac4]">
              Follow
            </span>
            <ul className="mt-5 space-y-3">
              {SOCIAL_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="group inline-flex items-center gap-1.5 text-[18px] text-[#d6d2c9] hover:text-white transition-colors font-light focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#f5f2eb]"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight
                      className="w-3.5 h-3.5 text-[#8f95a1] group-hover:text-[#f5f2eb] transition-colors"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <StarDivider className="my-14" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <KyzoLogo compact />
          <p className="text-[15px] text-[#9fa5b1] font-light tracking-[0.03em]">
            © 2026 KYZO WEAR. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
