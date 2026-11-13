import React, { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Calendar,
  Check,
  ChevronDown,
  Clock,
  Globe,
  MapPin,
  Minus,
  Plane,
  Plus,
  ShoppingCart,
  SlidersHorizontal,
  Star,
  XCircle
} from 'lucide-react';
import { GLOBAL_TOURS } from '../data/toursData';
import { useBrisa } from '../context/BrisaContext';
import { WhatsAppLogo } from '../components/SocialIcons';

export const TourDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const {
    lang,
    t,
    formatPrice,
    cartSlugs,
    toggleCartSlug,
    travelersCount,
    setTravelersCount,
    buildWhatsAppUrl
  } = useBrisa();

  const tour = useMemo(
    () => GLOBAL_TOURS.find((item) => item.slug === slug) ?? GLOBAL_TOURS[0],
    [slug]
  );

  const [modality, setModality] = useState<'group' | 'private'>('group');
  const [selectedPhotoIdx, setSelectedPhotoIdx] = useState(0);
  const [openDayIdx, setOpenDayIdx] = useState(0);

  const isInCart = cartSlugs.includes(tour.slug);
  const unitPriceUsd = modality === 'group' ? tour.priceUsd : tour.privatePriceUsd;
  const totalEstimatedUsd = unitPriceUsd * travelersCount;

  const waQuoteMsg =
    lang === 'es'
      ? `Hola PeruWay Travel, quiero cotizar "${tour.title.es}" (${tour.code}) en formato ${
          modality === 'group' ? 'Grupal' : 'Privado'
        } para ${travelersCount} viajero(s).`
      : `Hello PeruWay Travel, please quote "${tour.title.en}" (${tour.code}) in ${
          modality === 'group' ? 'Small Group' : 'Private'
        } format for ${travelersCount} traveler(s).`;

  return (
    <div className="min-h-screen bg-[#F9FCFD] pb-24 lg:pb-16 pt-6 sm:pt-10">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        {/* Back link */}
        <Link
          to={tour.scope === 'nacional' ? '/catalogo?scope=nacional' : '/catalogo?scope=internacional'}
          className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#0284C7] hover:text-[#FF5E42] transition-colors mb-5"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{t.detail.back}</span>
        </Link>

        {/* Top Title + Meta */}
        <div className="mb-6 space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider text-white ${
                tour.scope === 'nacional' ? 'bg-[#0284C7]' : 'bg-[#FF5E42]'
              }`}
            >
              {tour.countryName[lang]} · {tour.airportCode}
            </span>
            <span className="px-3 py-1 rounded-full bg-white border border-[#0E2F44]/10 text-xs font-bold text-[#0E2F44] inline-flex items-center gap-1.5">
              <Plane className="w-3.5 h-3.5 text-[#0284C7]" />
              {tour.flightTime[lang]}
            </span>
            <span className="px-3 py-1 rounded-full bg-[#FFF6EB] border border-[#F59E0B]/25 text-xs font-bold text-[#0E2F44] inline-flex items-center gap-1 num-tabular">
              <Star className="w-3.5 h-3.5 fill-[#F59E0B] text-[#F59E0B]" />
              {tour.rating} ({tour.reviewsCount})
            </span>
          </div>

          <h1 className="font-display text-2xl sm:text-4xl font-extrabold text-[#0E2F44] leading-tight max-w-4xl">
            {tour.title[lang]}
          </h1>
          <p className="text-sm sm:text-base text-[#466375] max-w-3xl leading-relaxed">
            {tour.tagline[lang]}
          </p>
        </div>

        {/* Gallery Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 mb-10">
          <div className="lg:col-span-9 aspect-[16/9] sm:aspect-[21/10] rounded-3xl overflow-hidden bg-[#EDF7FC] border border-[#0E2F44]/10">
            <img
              src={tour.gallery[selectedPhotoIdx] || tour.heroImage}
              alt={tour.title[lang]}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-3 grid grid-cols-4 lg:grid-cols-1 gap-2.5">
            {tour.gallery.map((imgUrl, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setSelectedPhotoIdx(idx)}
                className={`relative rounded-2xl overflow-hidden aspect-square lg:aspect-[16/6.5] border-2 transition-all cursor-pointer ${
                  selectedPhotoIdx === idx
                    ? 'border-[#0284C7] shadow-sm'
                    : 'border-transparent opacity-75 hover:opacity-100'
                }`}
              >
                <img src={imgUrl} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Main Content + Sticky Checkout Sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Narrative */}
          <div className="lg:col-span-8 space-y-8">
            {/* Quick Fact Strip (Disciplined monochromatic #0D9488 / #0F172A) */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="bg-white rounded-2xl p-4 border border-[#0F172A]/10">
                <span className="flex items-center gap-1.5 text-[11px] font-bold uppercase text-[#0D9488]">
                  <Clock className="w-3.5 h-3.5" />
                  {t.boarding.days}
                </span>
                <span className="block font-display font-extrabold text-[#0F172A] mt-1">
                  {tour.durationLabel[lang]}
                </span>
              </div>
              <div className="bg-white rounded-2xl p-4 border border-[#0F172A]/10">
                <span className="flex items-center gap-1.5 text-[11px] font-bold uppercase text-[#0D9488]">
                  <Calendar className="w-3.5 h-3.5" />
                  {t.worldMap.season}
                </span>
                <span className="block font-display font-extrabold text-[#0F172A] mt-1 text-sm">
                  {tour.bestSeason[lang]}
                </span>
              </div>
              <div className="bg-white rounded-2xl p-4 border border-[#0F172A]/10">
                <span className="flex items-center gap-1.5 text-[11px] font-bold uppercase text-[#0D9488]">
                  <Globe className="w-3.5 h-3.5" />
                  {t.worldMap.visaInfo}
                </span>
                <span className="block font-bold text-[#0F172A] mt-1 text-xs">
                  {tour.visaBadge[lang]}
                </span>
              </div>
              <div className="bg-white rounded-2xl p-4 border border-[#0F172A]/10">
                <span className="flex items-center gap-1.5 text-[11px] font-bold uppercase text-[#0D9488]">
                  <MapPin className="w-3.5 h-3.5" />
                  {lang === 'es' ? 'Ritmo' : 'Pace'}
                </span>
                <span className="block font-display font-extrabold text-[#0F172A] mt-1 text-sm">
                  {tour.difficulty[lang]}
                </span>
              </div>
            </div>

            {/* Route Stops */}
            <div className="bg-white rounded-3xl p-6 border border-[#0E2F44]/10">
              <h2 className="font-display text-lg font-extrabold text-[#0E2F44] mb-3">
                {lang === 'es' ? 'Paradas clave de la ruta' : 'Key route stops'}
              </h2>
              <div className="flex flex-wrap gap-2">
                {tour.stops.map((stop) => (
                  <span
                    key={stop}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#EDF7FC] text-[#0E2F44] text-xs font-bold"
                  >
                    <MapPin className="w-3.5 h-3.5 text-[#0284C7]" />
                    {stop}
                  </span>
                ))}
              </div>

              <h3 className="font-display text-sm font-extrabold uppercase tracking-wider text-[#0284C7] mt-6 mb-3">
                {lang === 'es' ? 'Lo más especial del viaje' : 'Journey highlights'}
              </h3>
              <ul className="space-y-2.5">
                {tour.highlights[lang].map((hl, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-[#0E2F44]">
                    <span className="w-5 h-5 rounded-full bg-[#ECFAF5] text-[#10B981] flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5" />
                    </span>
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Interactive Itinerary Accordion */}
            <div className="bg-white rounded-3xl p-6 border border-[#0E2F44]/10">
              <h2 className="font-display text-xl font-extrabold text-[#0E2F44] mb-4">
                {t.detail.itinerary}
              </h2>
              <div className="space-y-3">
                {tour.itinerary.map((step, idx) => {
                  const isOpen = openDayIdx === idx;
                  return (
                    <div
                      key={idx}
                      className={`rounded-2xl border transition-colors ${
                        isOpen
                          ? 'border-[#0284C7]/35 bg-[#EDF7FC]/45'
                          : 'border-[#0E2F44]/10 bg-[#F9FCFD]'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setOpenDayIdx(isOpen ? -1 : idx)}
                        className="w-full px-4 py-3.5 flex items-center justify-between gap-3 text-left cursor-pointer"
                      >
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="px-2.5 py-1 rounded-full bg-[#0284C7] text-white text-[11px] font-extrabold">
                            {step.badge[lang]}
                          </span>
                          <span className="font-display font-bold text-sm sm:text-base text-[#0E2F44]">
                            {step.title[lang]}
                          </span>
                        </div>
                        <ChevronDown
                          className={`w-4 h-4 text-[#0284C7] shrink-0 transition-transform ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="px-4 pb-4 text-sm text-[#466375] leading-relaxed">
                          {step.description[lang]}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Included vs Not Included */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-[#ECFAF5] border border-[#10B981]/25 rounded-3xl p-6">
                <h3 className="font-display font-extrabold text-[#047857] mb-3">
                  {t.detail.included}
                </h3>
                <ul className="space-y-2 text-sm text-[#0E2F44]">
                  {tour.included[lang].map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-[#FFF6EB] border border-[#F59E0B]/25 rounded-3xl p-6">
                <h3 className="font-display font-extrabold text-[#B45309] mb-3">
                  {t.detail.notIncluded}
                </h3>
                <ul className="space-y-2 text-sm text-[#0E2F44]">
                  {tour.notIncluded[lang].map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <XCircle className="w-4 h-4 text-[#FF5E42] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Right Sticky Reservation Box */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 bg-white rounded-3xl border border-[#0E2F44]/12 shadow-md p-6 space-y-5">
            <div className="flex items-baseline justify-between border-b border-[#0E2F44]/10 pb-4">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#466375] block">
                  {t.explorer.fromLabel}
                </span>
                <span className="num-tabular font-display text-3xl font-extrabold text-[#0E2F44]">
                  {formatPrice(unitPriceUsd)}
                </span>
                <span className="text-xs text-[#466375] font-semibold">
                  {' '}
                  / {lang === 'es' ? 'persona' : 'guest'}
                </span>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-[#EDF7FC] text-[#0284C7] text-xs font-extrabold">
                {tour.code}
              </span>
            </div>

            {/* Group / Private Selector */}
            <div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#0284C7] block mb-2">
                {t.detail.modality}
              </span>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setModality('group')}
                  className={`py-2.5 px-3 rounded-2xl text-xs font-bold border transition-colors cursor-pointer ${
                    modality === 'group'
                      ? 'bg-[#0284C7] text-white border-[#0284C7]'
                      : 'bg-[#F9FCFD] text-[#0E2F44] border-[#0E2F44]/10'
                  }`}
                >
                  {t.detail.group}
                </button>
                <button
                  type="button"
                  onClick={() => setModality('private')}
                  className={`py-2.5 px-3 rounded-2xl text-xs font-bold border transition-colors cursor-pointer ${
                    modality === 'private'
                      ? 'bg-[#FF5E42] text-white border-[#FF5E42]'
                      : 'bg-[#F9FCFD] text-[#0E2F44] border-[#0E2F44]/10'
                  }`}
                >
                  {t.detail.privateOpt}
                </button>
              </div>
            </div>

            {/* Travelers Stepper */}
            <div className="flex items-center justify-between bg-[#F9FCFD] px-4 py-3 rounded-2xl border border-[#0E2F44]/10">
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#0E2F44]">
                {t.detail.travelers}
              </span>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setTravelersCount(Math.max(1, travelersCount - 1))}
                  aria-label="Decrease travelers"
                  className="w-7 h-7 rounded-full bg-white border border-[#0E2F44]/15 flex items-center justify-center hover:bg-[#0284C7] hover:text-white cursor-pointer"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="num-tabular font-display font-extrabold text-sm text-[#0E2F44]">
                  {travelersCount}
                </span>
                <button
                  type="button"
                  onClick={() => setTravelersCount(Math.min(12, travelersCount + 1))}
                  aria-label="Increase travelers"
                  className="w-7 h-7 rounded-full bg-white border border-[#0E2F44]/15 flex items-center justify-center hover:bg-[#0284C7] hover:text-white cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Estimated Total */}
            <div className="flex items-center justify-between bg-[#EDF7FC] px-4 py-3.5 rounded-2xl">
              <span className="text-xs font-extrabold uppercase text-[#0284C7]">
                {t.detail.totalEst}
              </span>
              <span className="num-tabular font-display text-xl font-extrabold text-[#0E2F44]">
                {formatPrice(totalEstimatedUsd)}
              </span>
            </div>

            {/* Action CTAs */}
            <div className="space-y-2.5">
              <button
                type="button"
                onClick={() => toggleCartSlug(tour.slug)}
                className={`w-full py-3.5 px-4 rounded-2xl font-bold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                  isInCart
                    ? 'bg-[#10B981] text-white'
                    : 'bg-[#0E2F44] hover:bg-[#0284C7] text-white'
                }`}
              >
                {isInCart ? (
                  <Check className="w-4 h-4" />
                ) : (
                  <ShoppingCart className="w-4 h-4" />
                )}
                <span>{isInCart ? t.explorer.inCart : t.explorer.addToCart}</span>
              </button>

              <a
                href={buildWhatsAppUrl(waQuoteMsg)}
                target="_blank"
                rel="noreferrer"
                className="w-full py-3.5 px-4 rounded-2xl bg-[#25D366] hover:bg-[#1EB958] text-white font-bold text-sm flex items-center justify-center gap-2 transition-colors"
              >
                <WhatsAppLogo className="w-4 h-4" />
                <span>{t.detail.waAsk}</span>
              </a>

              <Link
                to={`/planificador?scope=${tour.scope}&dest=${encodeURIComponent(
                  tour.shortTitle[lang]
                )}&days=${tour.durationDays}`}
                className="w-full py-3 px-4 rounded-2xl bg-[#FFF6EB] hover:bg-[#FFEAD2] text-[#0E2F44] font-bold text-xs flex items-center justify-center gap-2 transition-colors border border-[#F59E0B]/25"
              >
                <SlidersHorizontal className="w-3.5 h-3.5 text-[#FF5E42]" />
                <span>{t.boarding.ctaBuild}</span>
              </Link>
            </div>
          </aside>
        </div>
      </div>

      {/* Native Sticky Mobile Bottom Action Bar */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 backdrop-blur-md border-t border-[#0E2F44]/12 px-4 py-3 flex items-center justify-between gap-3">
        <div>
          <span className="text-[10px] font-bold uppercase text-[#466375] block">
            {t.detail.totalEst} ({travelersCount})
          </span>
          <span className="num-tabular font-display text-lg font-extrabold text-[#0E2F44]">
            {formatPrice(totalEstimatedUsd)}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => toggleCartSlug(tour.slug)}
            aria-label={t.explorer.addToCart}
            className={`p-3 rounded-xl border cursor-pointer ${
              isInCart
                ? 'bg-[#10B981] text-white border-[#10B981]'
                : 'bg-[#EDF7FC] text-[#0E2F44] border-[#0284C7]/20'
            }`}
          >
            {isInCart ? <Check className="w-4 h-4" /> : <ShoppingCart className="w-4 h-4" />}
          </button>
          <a
            href={buildWhatsAppUrl(waQuoteMsg)}
            target="_blank"
            rel="noreferrer"
            className="px-4 py-3 rounded-xl bg-[#25D366] text-white font-bold text-xs flex items-center gap-1.5"
          >
            <WhatsAppLogo className="w-4 h-4" />
            <span>{t.nav.planCta}</span>
          </a>
        </div>
      </div>
    </div>
  );
};
