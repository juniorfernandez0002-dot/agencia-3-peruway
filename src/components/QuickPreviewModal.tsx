import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Calendar,
  Check,
  Clock,
  Globe,
  Plane,
  ShoppingCart,
  Star,
  X
} from 'lucide-react';
import type { GlobalTour } from '../types/travel';
import { useBrisa } from '../context/BrisaContext';
import { WhatsAppLogo } from './SocialIcons';

interface QuickPreviewModalProps {
  tour: GlobalTour | null;
  onClose: () => void;
}

export const QuickPreviewModal: React.FC<QuickPreviewModalProps> = ({ tour, onClose }) => {
  const { lang, t, formatPrice, cartSlugs, toggleCartSlug, buildWhatsAppUrl } = useBrisa();

  useEffect(() => {
    if (!tour) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [tour, onClose]);

  const isInCart = tour ? cartSlugs.includes(tour.slug) : false;

  return (
    <AnimatePresence>
      {tour && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-[#0E2F44]/55 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="quick-preview-title"
            className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-[#0E2F44]/10"
          >
            <div className="relative aspect-[16/9] bg-[#EDF7FC]">
              <img
                src={tour.heroImage}
                alt={tour.title[lang]}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/92 text-[#0E2F44] flex items-center justify-center shadow-md cursor-pointer hover:scale-105 transition-transform"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="absolute bottom-4 left-4 flex flex-wrap gap-2">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider text-white ${
                    tour.scope === 'nacional' ? 'bg-[#0284C7]' : 'bg-[#FF5E42]'
                  }`}
                >
                  {tour.countryName[lang]} · {tour.airportCode}
                </span>
                <span className="px-3 py-1 rounded-full bg-white/92 text-[#0E2F44] text-xs font-bold">
                  {tour.durationLabel[lang]}
                </span>
              </div>
            </div>

            <div className="p-6 space-y-5">
              <div>
                <div className="flex items-center justify-between gap-2 text-xs font-bold text-[#466375]">
                  <span className="inline-flex items-center gap-1.5 text-[#0284C7]">
                    <Plane className="w-3.5 h-3.5" />
                    {tour.flightTime[lang]}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[#0E2F44] num-tabular">
                    <Star className="w-4 h-4 fill-[#F59E0B] text-[#F59E0B]" />
                    {tour.rating} ({tour.reviewsCount})
                  </span>
                </div>
                <h2
                  id="quick-preview-title"
                  className="font-display text-xl sm:text-2xl font-extrabold text-[#0E2F44] mt-1.5 leading-snug"
                >
                  {tour.title[lang]}
                </h2>
                <p className="text-sm text-[#466375] mt-2 leading-relaxed">{tour.tagline[lang]}</p>
              </div>

              {/* Quick meta (Monochromatic #0D9488 labels) */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-xs">
                <div className="p-3 rounded-2xl bg-[#F8FAFC] border border-[#0F172A]/10">
                  <span className="flex items-center gap-1 text-[#0D9488] font-bold">
                    <Calendar className="w-3.5 h-3.5" />
                    {t.worldMap.season}
                  </span>
                  <span className="block font-bold text-[#0F172A] mt-0.5">
                    {tour.bestSeason[lang]}
                  </span>
                </div>
                <div className="p-3 rounded-2xl bg-[#F8FAFC] border border-[#0F172A]/10">
                  <span className="flex items-center gap-1 text-[#0D9488] font-bold">
                    <Globe className="w-3.5 h-3.5" />
                    {t.worldMap.visaInfo}
                  </span>
                  <span className="block font-bold text-[#0F172A] mt-0.5">
                    {tour.visaBadge[lang]}
                  </span>
                </div>
                <div className="col-span-2 sm:col-span-1 p-3 rounded-2xl bg-[#F8FAFC] border border-[#0F172A]/10">
                  <span className="flex items-center gap-1 text-[#0D9488] font-bold">
                    <Clock className="w-3.5 h-3.5" />
                    {t.detail.group}
                  </span>
                  <span className="block num-tabular font-extrabold text-[#0F172A] mt-0.5 text-sm">
                    {formatPrice(tour.priceUsd)}
                  </span>
                </div>
              </div>

              {/* Highlights */}
              <div>
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#0284C7] mb-2">
                  {lang === 'es' ? 'Puntos destacados del viaje' : 'Journey highlights'}
                </h3>
                <ul className="space-y-2">
                  {tour.highlights[lang].map((hl, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-[#0E2F44]">
                      <Check className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Actions */}
              <div className="flex flex-wrap items-center gap-2.5 pt-2 border-t border-[#0E2F44]/10">
                <Link
                  to={`/viajes/${tour.slug}`}
                  onClick={onClose}
                  className="flex-1 min-w-[160px] py-3 px-4 rounded-2xl bg-[#0E2F44] hover:bg-[#0284C7] text-white font-bold text-sm flex items-center justify-center gap-1.5 transition-colors"
                >
                  <span>{t.explorer.exploreBtn}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>

                <button
                  type="button"
                  onClick={() => toggleCartSlug(tour.slug)}
                  className={`py-3 px-4 rounded-2xl font-bold text-sm flex items-center gap-1.5 border transition-colors cursor-pointer ${
                    isInCart
                      ? 'bg-[#ECFAF5] border-[#10B981] text-[#047857]'
                      : 'bg-white border-[#0E2F44]/15 text-[#0E2F44] hover:bg-[#EDF7FC]'
                  }`}
                >
                  {isInCart ? <Check className="w-4 h-4" /> : <ShoppingCart className="w-4 h-4" />}
                  <span>{isInCart ? t.explorer.inCart : t.explorer.addToCart}</span>
                </button>

                <a
                  href={buildWhatsAppUrl(
                    lang === 'es'
                      ? `Hola PeruWay Travel, me interesa ${tour.title.es} (${tour.code}).`
                      : `Hello PeruWay Travel, I'd like details for ${tour.title.en} (${tour.code}).`
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className="py-3 px-4 rounded-2xl bg-[#25D366] hover:bg-[#1EB958] text-white font-bold text-sm flex items-center gap-1.5 transition-colors"
                >
                  <WhatsAppLogo className="w-4 h-4" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
