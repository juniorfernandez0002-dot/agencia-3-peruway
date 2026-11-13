import React, { createContext, useContext, useState } from 'react';
import type { CurrencyCode, LanguageCode } from '../types/travel';
import { UI_COPY } from '../data/translations';

const RATES: Record<CurrencyCode, number> = {
  USD: 1,
  PEN: 3.72,
  EUR: 0.92
};

const STORAGE_CART = 'brisa_cart_slugs_v1';
const WHATSAPP_NUMBER = '51984248890';

interface BrisaContextValue {
  lang: LanguageCode;
  setLang: (l: LanguageCode) => void;
  toggleLang: () => void;
  t: (typeof UI_COPY)['es'];
  currency: CurrencyCode;
  setCurrency: (c: CurrencyCode) => void;
  formatPrice: (usdAmount: number) => string;
  cartSlugs: string[];
  toggleCartSlug: (slug: string) => void;
  clearCart: () => void;
  travelersCount: number;
  setTravelersCount: (n: number) => void;
  travelDate: string;
  setTravelDate: (d: string) => void;
  buildWhatsAppUrl: (message: string) => string;
}

const BrisaContext = createContext<BrisaContextValue | null>(null);

export const BrisaProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLang] = useState<LanguageCode>('es');
  const [currency, setCurrency] = useState<CurrencyCode>('USD');
  const [travelersCount, setTravelersCount] = useState<number>(2);
  const [travelDate, setTravelDate] = useState<string>('2026-07-10');
  const [cartSlugs, setCartSlugs] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_CART);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed.slice(0, 6);
      }
    } catch {
      // ignore
    }
    return [];
  });

  const toggleLang = () => setLang((prev) => (prev === 'es' ? 'en' : 'es'));

  const formatPrice = (usdAmount: number): string => {
    const val = Math.round(usdAmount * RATES[currency]);
    if (currency === 'PEN') return `S/ ${val.toLocaleString('en-US')}`;
    if (currency === 'EUR') return `EUR €${val.toLocaleString('en-US')}`;
    return `USD $${val.toLocaleString('en-US')}`;
  };

  const toggleCartSlug = (slug: string) => {
    setCartSlugs((prev) => {
      const next = prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug].slice(0, 6);
      try {
        localStorage.setItem(STORAGE_CART, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const clearCart = () => {
    setCartSlugs([]);
    try {
      localStorage.removeItem(STORAGE_CART);
    } catch {
      // ignore
    }
  };

  const buildWhatsAppUrl = (message: string) =>
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

  return (
    <BrisaContext.Provider
      value={{
        lang,
        setLang,
        toggleLang,
        t: UI_COPY[lang],
        currency,
        setCurrency,
        formatPrice,
        cartSlugs,
        toggleCartSlug,
        clearCart,
        travelersCount,
        setTravelersCount,
        travelDate,
        setTravelDate,
        buildWhatsAppUrl
      }}
    >
      {children}
    </BrisaContext.Provider>
  );
};

export const useBrisa = (): BrisaContextValue => {
  const ctx = useContext(BrisaContext);
  if (!ctx) throw new Error('useBrisa must be used within BrisaProvider');
  return ctx;
};
