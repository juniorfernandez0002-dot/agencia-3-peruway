import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  Check,
  Clock,
  Eye,
  Plane,
  ShoppingCart,
  Sparkles,
  Star
} from 'lucide-react';
import type { GlobalTour } from '../types/travel';
import { useBrisa } from '../context/BrisaContext';
import { CountryFlag } from './CountryFlag';

interface TourWorldCardProps {
  tour: GlobalTour;
  onQuickView: (tour: GlobalTour) => void;
}

export const TourWorldCard: React.FC<TourWorldCardProps> = ({ tour, onQuickView }) => {
  const { lang, t, formatPrice, cartSlugs, toggleCartSlug } = useBrisa();
  const isInCart = cartSlugs.includes(tour.slug);

  const promoLabel = tour.promoBadge ? tour.promoBadge[lang] : tour.visaBadge[lang];

  return (
    <article className="group bg-[#F8FCFD] hover:bg-white rounded-[26px] border border-[#0F172A]/10 overflow-hidden shadow-2xs hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col">
      {/* Top Strip ABOVE Photo: Country SVG Flag + Eye-catching Promotional Pill */}
      <div className="px-4 pt-3.5 pb-2.5 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <CountryFlag code={tour.countryCode} className="w-6 h-4" />
          <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#0F172A] truncate">
            {tour.countryName[lang]}
          </span>
        </div>

        {/* Highlight Promo / Offer Pill at Top */}
        <span
          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider shrink-0 shadow-2xs ${
            tour.promoBadge
              ? 'bg-[#F97316] text-white'
              : 'bg-[#0F172A] text-white'
          }`}
        >
          {tour.promoBadge && <Sparkles className="w-3 h-3" />}
          <span>{promoLabel}</span>
        </span>
      </div>

      {/* Inset Framed Destination Photo */}
      <div className="relative aspect-[16/10] mx-3 rounded-2xl overflow-hidden bg-[#ECFEFF]">
        <Link to={`/viajes/${tour.slug}`} className="block w-full h-full">
          <img
            src={tour.heroImage}
            alt={tour.title[lang]}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </Link>

        {/* Bottom Overlay Strip inside Photo Frame: Airport Flight + Quick Action Buttons */}
        <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/95 text-[#0F172A] text-[10px] font-extrabold shadow-xs">
            <Plane className="w-3 h-3 text-[#0D9488]" />
            <span>LIM · {tour.airportCode}</span>
          </span>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => onQuickView(tour)}
              aria-label={t.explorer.quickView}
              className="w-8 h-8 rounded-full bg-white/95 hover:bg-white text-[#0F172A] flex items-center justify-center shadow-xs cursor-pointer"
            >
              <Eye className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => toggleCartSlug(tour.slug)}
              aria-label={isInCart ? t.explorer.inCart : t.explorer.addToCart}
              className={`w-8 h-8 rounded-full flex items-center justify-center shadow-xs transition-colors cursor-pointer ${
                isInCart
                  ? 'bg-[#0D9488] text-white'
                  : 'bg-white/95 hover:bg-[#0D9488] hover:text-white text-[#0F172A]'
              }`}
            >
              {isInCart ? <Check className="w-4 h-4" /> : <ShoppingCart className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-4 pt-3.5 flex-1 flex flex-col">
        <div className="flex items-center justify-between gap-2 text-[11px] font-semibold text-[#475569]">
          <span className="inline-flex items-center gap-1">
            <Clock className="w-3.5 h-3.5 text-[#0D9488]" />
            {tour.durationLabel[lang]}
          </span>
          <span className="inline-flex items-center gap-1 text-[#0F172A] font-bold num-tabular">
            <Star className="w-3.5 h-3.5 text-[#0D9488]" />
            {tour.rating.toFixed(2)}
          </span>
        </div>

        <Link to={`/viajes/${tour.slug}`} className="mt-1.5 block">
          <h3 className="font-display text-base font-extrabold text-[#0F172A] leading-snug group-hover:text-[#0D9488] transition-colors">
            {tour.shortTitle[lang]}
          </h3>
        </Link>

        <p className="text-xs text-[#475569] leading-relaxed mt-1.5 line-clamp-2 flex-1">
          {tour.tagline[lang]}
        </p>

        {/* Bottom Architectural Footer */}
        <div className="flex items-center justify-between gap-2 mt-4 pt-3 border-t border-[#0F172A]/8">
          <div>
            <span className="block text-[10px] font-bold uppercase tracking-wider text-[#475569]">
              {t.explorer.fromLabel}
            </span>
            <div className="flex items-baseline gap-1.5">
              <span className="num-tabular font-display text-xl font-extrabold text-[#0F172A]">
                {formatPrice(tour.priceUsd)}
              </span>
              {tour.originalPriceUsd && (
                <span className="num-tabular text-xs text-[#475569]/65 line-through">
                  {formatPrice(tour.originalPriceUsd)}
                </span>
              )}
            </div>
          </div>

          <Link
            to={`/viajes/${tour.slug}`}
            className="w-10 h-10 rounded-full bg-[#0D9488] hover:bg-[#F97316] text-white flex items-center justify-center transition-colors shrink-0 shadow-2xs"
            aria-label={t.explorer.exploreBtn}
          >
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </article>
  );
};
