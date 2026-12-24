/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { StarDivider, StarfieldBackground } from './components/CelestialMotifs';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Collection } from './components/Collection';
import { OurStory } from './components/OurStory';
import { Lookbook } from './components/Lookbook';
import { Footer } from './components/Footer';
import { CartDrawer, type CartItem } from './components/CartDrawer';
import { PRODUCTS, type Product } from './data/catalog';

const CART_STORAGE_KEY = 'kyzo_wear_bag_v1';

interface StoredCartEntry {
  productId: string;
  size: string;
  quantity: number;
}

function loadInitialCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as StoredCartEntry[];
    if (!Array.isArray(parsed)) return [];
    return parsed
      .map((entry) => {
        const product = PRODUCTS.find((p) => p.id === entry.productId);
        if (!product || !entry.quantity || entry.quantity < 1) return null;
        return {
          key: `${product.id}__${entry.size}`,
          product,
          size: entry.size,
          quantity: entry.quantity,
        };
      })
      .filter((item): item is CartItem => item !== null);
  } catch {
    return [];
  }
}

export default function App() {
  const [cart, setCart] = useState<CartItem[]>(loadInitialCart);
  const [bagOpen, setBagOpen] = useState(false);

  useEffect(() => {
    try {
      const serializable: StoredCartEntry[] = cart.map((item) => ({
        productId: item.product.id,
        size: item.size,
        quantity: item.quantity,
      }));
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(serializable));
    } catch {
      // Ignore storage errors
    }
  }, [cart]);

  const bagCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleAddToCart = (product: Product, size: string) => {
    const key = `${product.id}__${size}`;
    setCart((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { key, product, size, quantity: 1 }];
    });
  };

  const handleUpdateQty = (key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  return (
    <div className="relative min-h-screen bg-[#050505] text-[#f5f2eb]">
      {/* Subtle fixed celestial starfield with gentle scroll parallax & occasional shooting star */}
      <StarfieldBackground />

      <Navbar bagCount={bagCount} onOpenBag={() => setBagOpen(true)} />

      <main className="relative z-10">
        <Hero />

        <div className="py-6 sm:py-10 bg-[#050505]">
          <StarDivider variant="moon" />
        </div>

        <Collection onAddToCart={handleAddToCart} />

        <div className="py-6 sm:py-10">
          <StarDivider variant="star" />
        </div>

        <OurStory />

        <div className="py-6 sm:py-10">
          <StarDivider variant="moon" />
        </div>

        <Lookbook />
      </main>

      <Footer />

      <CartDrawer
        open={bagOpen}
        items={cart}
        onClose={() => setBagOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />
    </div>
  );
}
