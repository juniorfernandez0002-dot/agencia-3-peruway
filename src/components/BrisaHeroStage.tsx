import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Compass,
  Globe,
  Headphones,
  MapPin,
  Plane,
  Search,
  Sparkles,
  Star
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { GLOBAL_TOURS } from '../data/toursData';
import { useBrisa } from '../context/BrisaContext';
import { CountryFlag } from './CountryFlag';
import type { TravelScope } from '../types/travel';

interface BrisaHeroStageProps {
  onQuickScopeSelect?: (scope: TravelScope) => void;
}

export const BrisaHeroStage: React.FC<BrisaHeroStageProps> = ({ onQuickScopeSelect }) => {
  const { lang, t, formatPrice, travelDate, setTravelDate } = useBrisa();
  const navigate = useNavigate();

  const [spotlightScope, setSpotlightScope] = useState<TravelScope>('all');
  const [activeIdx, setActiveIdx] = useState(0);

  // Integrated Search Form Controls
  const [searchScope, setSearchScope] = useState<TravelScope>('all');
  const [searchRegion, setSearchRegion] = useState('all');

  const spotlightTours = useMemo(() => {
    if (spotlightScope === 'nacional') {
      return GLOBAL_TOURS.filter((x) => x.scope === 'nacional').slice(0, 3);
    }
    if (spotlightScope === 'internacional') {
      return GLOBAL_TOURS.filter((x) => x.scope === 'internacional').slice(0, 3);
    }
    return [
      GLOBAL_TOURS[6], // Cartagena Colombia
      GLOBAL_TOURS[0], // Perú Costa & Andes
      GLOBAL_TOURS[11] // Tokio & Kioto Japón
    ];
  }, [spotlightScope]);

  const activeTour = spotlightTours[activeIdx] ?? spotlightTours[0];
  const prevTour = spotlightTours[(activeIdx + spotlightTours.length - 1) % spotlightTours.length];
  const nextTour = spotlightTours[(activeIdx + 1) % spotlightTours.length];

  const handleScopeSwitch = (next: TravelScope) => {
    setSpotlightScope(next);
    setActiveIdx(0);
    onQuickScopeSelect?.(next);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchScope !== 'all') params.set('scope', searchScope);
    if (searchRegion !== 'all') params.set('q', searchRegion);
    navigate(`/catalogo${params.toString() ? `?${params.toString()}` : ''}`);
  };

  const quickCityTags = [
    { label: 'Machu Picchu', query: 'Cusco', scope: 'nacional' as TravelScope },
    { label: 'Cartagena', query: 'Cartagena', scope: 'internacional' as TravelScope },
    { label: 'Riviera Maya', query: 'Riviera Maya', scope: 'internacional' as TravelScope },
    { label: 'Tokio & Kioto', query: 'Japón', scope: 'internacional' as TravelScope }
  ];

  const regionOptions =
    lang === 'es'
      ? [
          { value: 'all', label: t.search.destAll },
          { value: 'Cusco', label: 'Perú · Cusco & Machu Picchu' },
          { value: 'Paracas', label: 'Perú · Paracas & Huacachina' },
          { value: 'Tambopata', label: 'Perú · Amazonas Tambopata' },
          { value: 'Cartagena', label: 'Colombia · Cartagena Caribe' },
          { value: 'Riviera Maya', label: 'México · Cancún & Tulum' },
          { value: 'Punta Cana', label: 'Rep. Dominicana · Punta Cana' },
          { value: 'Europa', label: 'Europa · Madrid, Barcelona & París' },
          { value: 'Japón', label: 'Asia · Tokio & Kioto' }
        ]
      : [
          { value: 'all', label: t.search.destAll },
          { value: 'Cusco', label: 'Peru · Cusco & Machu Picchu' },
          { value: 'Paracas', label: 'Peru · Paracas & Huacachina' },
          { value: 'Tambopata', label: 'Peru · Tambopata Amazon' },
          { value: 'Cartagena', label: 'Colombia · Cartagena Coast' },
          { value: 'Riviera Maya', label: 'Mexico · Cancun & Tulum' },
          { value: 'Punta Cana', label: 'Dom. Rep. · Punta Cana' },
          { value: 'Europa', label: 'Europe · Madrid, Barcelona & Paris' },
          { value: 'Japón', label: 'Asia · Tokyo & Kyoto' }
        ];

  return (
    <section className="relative bg-gradient-to-br from-[#FFF7ED] via-[#FFFEFC] to-[#ECFEFF] pt-6 sm:pt-9 pb-10 sm:pb-12 border-b border-[#0D9488]/12 overflow-hidden">
      {/* Vibrant Warm Sun & Lagoon Halo Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -right-16 w-[460px] h-[460px] rounded-full bg-[#FACC15]/18"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/4 w-[380px] h-[380px] rounded-full bg-[#0D9488]/10"
      />

      <div className="relative max-w-[1440px] mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* LEFT COLUMN: Clean Monochromatic Studio Typography + Integrated Search */}
          <div className="lg:col-span-5 space-y-5">
            <div className="flex items-center gap-2.5 text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#0D9488]">
              <span className="h-[2px] w-6 bg-[#0D9488] rounded-full" />
              <span>{t.hero.eyebrow}</span>
            </div>

            <h1 className="font-display text-3xl sm:text-[2.7rem] xl:text-[3.1rem] font-extrabold text-[#0F172A] leading-[1.06]">
              {t.hero.titlePart1}
              <span className="relative inline-block px-2 py-0.5 mx-0.5 bg-[#0D9488] text-white rounded-xl shadow-2xs">
                {t.hero.titleHighlight}
              </span>
              {t.hero.titlePart2}
            </h1>

            <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
              {t.hero.subtitle}
            </p>

            {/* Structured 2-Row Aesthetic Search Card */}
            <form
              id="brisa-search-bar"
              onSubmit={handleSearchSubmit}
              className="bg-white border border-[#0F172A]/10 rounded-2xl p-3 shadow-[0_14px_36px_rgba(15,23,42,0.06)] space-y-2.5"
            >
              {/* Row 1: Scope & Destination */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div className="bg-[#F8FAFC] rounded-xl px-3.5 py-2.5 border border-[#0F172A]/8 focus-within:border-[#0D9488] transition-colors">
                  <label
                    htmlFor="search-scope"
                    className="block text-[10px] font-extrabold uppercase tracking-wider text-[#0D9488]"
                  >
                    {t.search.scopeLabel}
                  </label>
                  <div className="flex items-center gap-2 mt-1">
                    <Globe className="w-4 h-4 text-[#0D9488] shrink-0" />
                    <select
                      id="search-scope"
                      value={searchScope}
                      onChange={(e) => setSearchScope(e.target.value as TravelScope)}
                      className="w-full bg-transparent text-xs sm:text-[13px] font-bold text-[#0F172A] focus:outline-none cursor-pointer truncate"
                    >
                      <option value="all">{t.hero.scopeAll}</option>
                      <option value="nacional">{t.hero.scopeNat}</option>
                      <option value="internacional">{t.hero.scopeIntl}</option>
                    </select>
                  </div>
                </div>

                <div className="bg-[#F8FAFC] rounded-xl px-3.5 py-2.5 border border-[#0F172A]/8 focus-within:border-[#0D9488] transition-colors">
                  <label
                    htmlFor="search-region"
                    className="block text-[10px] font-extrabold uppercase tracking-wider text-[#0D9488]"
                  >
                    {t.search.destLabel}
                  </label>
                  <div className="flex items-center gap-2 mt-1">
                    <MapPin className="w-4 h-4 text-[#0D9488] shrink-0" />
                    <select
                      id="search-region"
                      value={searchRegion}
                      onChange={(e) => setSearchRegion(e.target.value)}
                      className="w-full bg-transparent text-xs sm:text-[13px] font-bold text-[#0F172A] focus:outline-none cursor-pointer truncate"
                    >
                      {regionOptions.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Row 2: Travel Date + Full-Height Aligned CTA */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-stretch">
                <div className="sm:col-span-7 bg-[#F8FAFC] rounded-xl px-3.5 py-2.5 border border-[#0F172A]/8 focus-within:border-[#0D9488] transition-colors">
                  <label
                    htmlFor="search-date"
                    className="block text-[10px] font-extrabold uppercase tracking-wider text-[#0D9488]"
                  >
                    {t.search.dateLabel}
                  </label>
                  <div className="flex items-center gap-2 mt-1">
                    <Calendar className="w-4 h-4 text-[#0D9488] shrink-0" />
                    <input
                      id="search-date"
                      type="date"
                      value={travelDate}
                      onChange={(e) => setTravelDate(e.target.value)}
                      className="w-full bg-transparent text-xs sm:text-[13px] font-bold text-[#0F172A] focus:outline-none num-tabular cursor-pointer"
                    />
                  </div>
                </div>

                <div className="sm:col-span-5">
                  <button
                    type="submit"
                    className="w-full h-full min-h-[54px] px-4 rounded-xl bg-[#F97316] hover:bg-[#0D9488] text-white font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors shadow-xs cursor-pointer"
                  >
                    <Search className="w-4 h-4 shrink-0" />
                    <span>{t.search.submitBtn}</span>
                  </button>
                </div>
              </div>
            </form>

            {/* Clean Single-Line Quick Route Shortcuts */}
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#0D9488] mr-1">
                {lang === 'es' ? 'Populares:' : 'Popular:'}
              </span>
              {quickCityTags.map((tag) => (
                <Link
                  key={tag.query}
                  to={`/catalogo?scope=${tag.scope}&q=${encodeURIComponent(tag.query)}`}
                  className="px-2.5 py-1 rounded-full bg-white hover:bg-[#0D9488] hover:text-white text-[#0F172A] border border-[#0F172A]/10 text-[11px] font-bold transition-colors whitespace-nowrap"
                >
                  {tag.label}
                </Link>
              ))}
            </div>

            {/* Consistent Cohesive Trust Metrics */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-bold text-[#0F172A]">
              <span className="inline-flex items-center gap-1.5">
                <Star className="w-4 h-4 text-[#0D9488]" />
                {t.hero.trustRating}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Headphones className="w-4 h-4 text-[#0D9488]" />
                {t.hero.trustSupport}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Plane className="w-4 h-4 text-[#0D9488]" />
                {t.hero.trustFlex}
              </span>
            </div>
          </div>

          {/* RIGHT COLUMN: SURPRISING TRIPLE MEDITERRANEAN ARCH MOSAIC & FLOATING BOARDING TAG */}
          <div className="lg:col-span-7 space-y-4">
            {/* Top Controls: Scope Switch + Prev/Next */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex flex-wrap items-center gap-1 bg-white border border-[#0D9488]/20 rounded-2xl sm:rounded-full p-1 shadow-2xs">
                {(
                  [
                    { id: 'all', label: t.hero.scopeAll, icon: Sparkles },
                    { id: 'nacional', label: t.hero.scopeNat, icon: Compass },
                    { id: 'internacional', label: t.hero.scopeIntl, icon: Globe }
                  ] as const
                ).map((item) => {
                  const Icon = item.icon;
                  const active = spotlightScope === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleScopeSwitch(item.id)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] sm:text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#0D9488] text-white'
                          : 'text-[#475569] hover:text-[#0F172A]'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() =>
                    setActiveIdx((i) => (i + spotlightTours.length - 1) % spotlightTours.length)
                  }
                  aria-label="Previous destination"
                  className="w-8 h-8 rounded-full bg-white hover:bg-[#0D9488] hover:text-white border border-[#0F172A]/12 text-[#0F172A] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveIdx((i) => (i + 1) % spotlightTours.length)}
                  aria-label="Next destination"
                  className="w-8 h-8 rounded-full bg-white hover:bg-[#F97316] hover:text-white border border-[#0F172A]/12 text-[#0F172A] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Desktop & Tablet: 3 Staggered Mediterranean Arch Portals */}
            <div className="relative py-2">
              <div className="grid grid-cols-12 gap-3 sm:gap-4 items-center">
                {/* Left Arch Wing (Clickable side wing on sm+) */}
                <button
                  type="button"
                  onClick={() =>
                    setActiveIdx((i) => (i + spotlightTours.length - 1) % spotlightTours.length)
                  }
                  className="hidden sm:block col-span-3 translate-y-5 group text-left cursor-pointer"
                >
                  <div className="relative h-[265px] lg:h-[300px] rounded-t-[110px] rounded-b-3xl overflow-hidden border-[3px] border-[#0D9488]/30 shadow-md bg-[#0F172A]">
                    <img
                      src={prevTour.heroImage}
                      alt={prevTour.shortTitle[lang]}
                      decoding="async"
                      className="w-full h-full object-cover opacity-85 group-hover:opacity-100 group-hover:scale-105 transition-all duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/85 via-transparent to-transparent" />
                    <div className="absolute bottom-3 left-3 right-3 text-white">
                      <span className="text-[10px] font-extrabold uppercase text-[#22D3EE] block">
                        {prevTour.airportCode}
                      </span>
                      <span className="font-display text-xs font-extrabold leading-tight block mt-0.5">
                        {prevTour.shortTitle[lang]}
                      </span>
                    </div>
                  </div>
                </button>

                {/* Center Primary Curved Arch Portal */}
                <div className="col-span-12 sm:col-span-6 -translate-y-1">
                  <div className="relative h-[350px] sm:h-[385px] lg:h-[420px] rounded-t-[160px] rounded-b-[32px] overflow-hidden border-[4px] border-white shadow-2xl bg-[#0F172A]">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeTour.slug}
                        initial={{ opacity: 0.35, scale: 1.04 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0.35 }}
                        transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                        className="w-full h-full relative"
                      >
                        <img
                          src={activeTour.heroImage}
                          alt={activeTour.shortTitle[lang]}
                          decoding="async"
                          fetchPriority="high"
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/88 via-[#0F172A]/15 to-transparent" />

                        {/* Center Arch Crown Badge */}
                        <div className="absolute top-6 left-1/2 -translate-x-1/2">
                          <span
                            className={`inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-[11px] font-extrabold uppercase tracking-wider text-white shadow-md whitespace-nowrap ${
                              activeTour.scope === 'nacional' ? 'bg-[#0D9488]' : 'bg-[#F97316]'
                            }`}
                          >
                            <span>LIM</span>
                            <Plane className="w-3 h-3" />
                            <span>{activeTour.airportCode}</span>
                          </span>
                        </div>

                        {/* Floating Destination Pass inside bottom of Arch */}
                        <Link
                          to={`/viajes/${activeTour.slug}`}
                          className="group absolute bottom-4 left-4 right-4 bg-white/95 hover:bg-white backdrop-blur-md rounded-2xl p-4 shadow-lg transition-colors block"
                        >
                          <div className="flex items-center justify-between gap-2 text-[10px] font-extrabold uppercase tracking-wider text-[#0D9488]">
                            <span className="inline-flex items-center gap-1.5">
                              <CountryFlag code={activeTour.countryCode} className="w-5 h-3.5" />
                              <span>
                                {activeTour.countryName[lang]} · {activeTour.durationLabel[lang]}
                              </span>
                            </span>
                            <span className="text-[#F97316]">{activeTour.visaBadge[lang]}</span>
                          </div>
                          <h2 className="font-display text-base sm:text-lg font-extrabold text-[#0F172A] leading-tight mt-1 group-hover:text-[#0D9488] transition-colors">
                            {activeTour.shortTitle[lang]}
                          </h2>
                          <div className="flex items-center justify-between mt-2.5 pt-2 border-t border-[#0F172A]/10">
                            <span className="num-tabular font-display text-lg font-extrabold text-[#0F172A]">
                              {t.explorer.fromLabel} {formatPrice(activeTour.priceUsd)}
                            </span>
                            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#F97316] text-white text-xs font-bold">
                              <span>{t.explorer.exploreBtn}</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </span>
                          </div>
                        </Link>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>

                {/* Right Arch Wing (Clickable side wing on sm+) */}
                <button
                  type="button"
                  onClick={() => setActiveIdx((i) => (i + 1) % spotlightTours.length)}
                  className="hidden sm:block col-span-3 translate-y-6 group text-left cursor-pointer"
                >
                  <div className="relative h-[265px] lg:h-[300px] rounded-t-[110px] rounded-b-3xl overflow-hidden border-[3px] border-[#F97316]/35 shadow-md bg-[#0F172A]">
                    <img
                      src={nextTour.heroImage}
                      alt={nextTour.shortTitle[lang]}
                      decoding="async"
                      className="w-full h-full object-cover opacity-85 group-hover:opacity-100 group-hover:scale-105 transition-all duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/85 via-transparent to-transparent" />
                    <div className="absolute bottom-3 left-3 right-3 text-white">
                      <span className="text-[10px] font-extrabold uppercase text-[#FACC15] block">
                        {nextTour.airportCode}
                      </span>
                      <span className="font-display text-xs font-extrabold leading-tight block mt-0.5">
                        {nextTour.shortTitle[lang]}
                      </span>
                    </div>
                  </div>
                </button>
              </div>

              {/* Mobile Quick Thumbnail Pill Bar under the Center Arch */}
              <div className="sm:hidden flex justify-center gap-2 mt-3">
                {spotlightTours.map((tour, idx) => (
                  <button
                    key={tour.slug}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    className={`px-3 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                      idx === activeIdx
                        ? 'bg-[#0D9488] text-white'
                        : 'bg-white border border-[#0F172A]/12 text-[#0F172A]'
                    }`}
                  >
                    {tour.airportCode} · {tour.countryCode}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
