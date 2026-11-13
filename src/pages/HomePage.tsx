import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Compass, Globe, Plane, Sparkles } from 'lucide-react';
import { BrisaHeroStage } from '../components/BrisaHeroStage';
import { BrisaTransition } from '../components/BrisaTransition';
import { TourWorldCard } from '../components/TourWorldCard';
import { QuickPreviewModal } from '../components/QuickPreviewModal';
import { GlobalFlightRadarSection } from '../components/GlobalFlightRadarSection';
import { BoardingPassSimulator } from '../components/BoardingPassSimulator';
import { SocialGatewaySection } from '../components/SocialGatewaySection';
import { GLOBAL_TOURS } from '../data/toursData';
import { useBrisa } from '../context/BrisaContext';
import type { GlobalTour, TravelScope } from '../types/travel';

export const HomePage: React.FC = () => {
  const { lang, t, formatPrice } = useBrisa();
  const [explorerScope, setExplorerScope] = useState<TravelScope>('all');
  const [previewTour, setPreviewTour] = useState<GlobalTour | null>(null);

  const explorerTours = useMemo(() => {
    if (explorerScope === 'all') {
      return [
        GLOBAL_TOURS[0],
        GLOBAL_TOURS[6],
        GLOBAL_TOURS[1],
        GLOBAL_TOURS[7],
        GLOBAL_TOURS[10],
        GLOBAL_TOURS[11]
      ];
    }
    return GLOBAL_TOURS.filter((tour) => tour.scope === explorerScope).slice(0, 6);
  }, [explorerScope]);

  const featuredLeadTour = explorerTours[0] ?? GLOBAL_TOURS[0];
  const secondaryGridTours = explorerTours.slice(1, 4);

  return (
    <div className="bg-[#FFFEFC]">
      {/* 1. Asymmetric Mediterranean Arch Hero + Inline Search Capsule */}
      <BrisaHeroStage onQuickScopeSelect={setExplorerScope} />

      {/* 2. Instant Global Route Marquee Ticker */}
      <BrisaTransition variant="globalRibbon" />

      {/* 3. Architectural Numbered Ethos Row (Zero pastel 3-card cliché) */}
      <section className="border-b border-[#0F172A]/8 bg-[#FFFEFC]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#0F172A]/8">
          {t.mission.cards.map((card, idx) => (
            <div key={idx} className="py-7 md:px-6 first:md:pl-0 last:md:pr-0 flex gap-4">
              <span className="num-tabular font-display text-2xl font-extrabold text-[#F97316] shrink-0 leading-none pt-1">
                0{idx + 1}
              </span>
              <div>
                <h2 className="font-display text-base font-extrabold text-[#0F172A]">
                  {card.title}
                </h2>
                <p className="text-xs sm:text-sm text-[#475569] leading-relaxed mt-1">{card.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Curated Collection: Featured Split Journey + 3 Editorial Architectural Cards */}
      <section className="py-12 sm:py-16 bg-[#FFFEFC]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
            <div className="max-w-xl">
              <span className="eyebrow-brisa text-[#0D9488]">{t.explorer.eyebrow}</span>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0F172A] mt-1.5">
                {t.explorer.title}
              </h2>
            </div>

            <div className="inline-flex flex-wrap sm:flex-nowrap items-center gap-1.5 bg-[#ECFEFF] p-1.5 rounded-2xl sm:rounded-full border border-[#0D9488]/20 self-start lg:self-auto shrink-0">
              {(
                [
                  { id: 'all', label: t.explorer.allTab, icon: Sparkles },
                  { id: 'nacional', label: t.explorer.nationalTab, icon: Compass },
                  { id: 'internacional', label: t.explorer.internationalTab, icon: Globe }
                ] as const
              ).map((tab) => {
                const Icon = tab.icon;
                const active = explorerScope === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setExplorerScope(tab.id)}
                    className={`inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-bold whitespace-nowrap transition-colors cursor-pointer ${
                      active
                        ? tab.id === 'internacional'
                          ? 'bg-[#F97316] text-white'
                          : 'bg-[#0D9488] text-white'
                        : 'text-[#475569] hover:text-[#0F172A]'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Horizontal Spotlight Lead Journey Card (Gives asymmetric hierarchy) */}
          <div className="mb-8 rounded-3xl overflow-hidden bg-gradient-to-r from-[#FFF7ED] via-[#FFFEFC] to-[#ECFEFF] border border-[#0D9488]/20 grid grid-cols-1 lg:grid-cols-12 shadow-sm">
            <div className="lg:col-span-6 relative min-h-[250px] sm:min-h-[320px] bg-[#0F172A]">
              <img
                src={featuredLeadTour.heroImage}
                alt={featuredLeadTour.title[lang]}
                className="w-full h-full object-cover"
              />
              <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#FACC15] text-[#0F172A] text-[11px] font-extrabold uppercase tracking-wider shadow-xs">
                {lang === 'es' ? 'Salida Destacada' : 'Editor Spotlight'} · {featuredLeadTour.airportCode}
              </span>
            </div>
            <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-4">
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center gap-2 text-xs font-extrabold text-[#0D9488]">
                  <Plane className="w-4 h-4 text-[#F97316]" />
                  <span>{featuredLeadTour.countryName[lang]}</span>
                  <span className="text-[#475569]">· {featuredLeadTour.flightTime[lang]}</span>
                </div>
                <h3 className="font-display text-xl sm:text-2xl font-extrabold text-[#0F172A] leading-snug">
                  {featuredLeadTour.title[lang]}
                </h3>
                <p className="text-sm text-[#475569] leading-relaxed">
                  {featuredLeadTour.tagline[lang]}
                </p>
                <ul className="space-y-1.5 pt-1">
                  {featuredLeadTour.highlights[lang].slice(0, 2).map((hl, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs font-semibold text-[#0F172A]">
                      <Check className="w-4 h-4 text-[#0D9488] shrink-0" />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#0F172A]/10">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#475569] block">
                    {t.explorer.fromLabel}
                  </span>
                  <span className="num-tabular font-display text-2xl sm:text-3xl font-extrabold text-[#0F172A]">
                    {formatPrice(featuredLeadTour.priceUsd)}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setPreviewTour(featuredLeadTour)}
                    className="px-4 py-2.5 rounded-full bg-white border border-[#0F172A]/15 text-xs font-bold text-[#0F172A] hover:bg-[#FACC15] transition-colors cursor-pointer"
                  >
                    {t.explorer.quickView}
                  </button>
                  <Link
                    to={`/viajes/${featuredLeadTour.slug}`}
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#F97316] hover:bg-[#0D9488] text-white text-xs sm:text-sm font-bold transition-colors shadow-xs"
                  >
                    <span>{t.explorer.exploreBtn}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* 3-Column Editorial Postcards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {secondaryGridTours.map((tour) => (
              <TourWorldCard key={tour.slug} tour={tour} onQuickView={setPreviewTour} />
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              to={explorerScope === 'all' ? '/catalogo' : `/catalogo?scope=${explorerScope}`}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#0F172A] hover:bg-[#0D9488] text-white font-bold text-sm transition-colors shadow-2xs"
            >
              <span>{t.explorer.viewAllBtn}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Coastal Wave Transition -> World Flight Radar */}
      <BrisaTransition variant="coastalWave" topBg="#FFFEFC" bottomBg="#ECFEFF" />

      <GlobalFlightRadarSection />

      {/* 6. Dark Slate Contrast Studio -> Interactive Boarding Pass Simulator */}
      <BoardingPassSimulator />

      {/* 7. Cyan Studio -> Social Media Gateway */}
      <SocialGatewaySection />

      <QuickPreviewModal tour={previewTour} onClose={() => setPreviewTour(null)} />
    </div>
  );
};
