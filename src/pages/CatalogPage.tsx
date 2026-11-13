import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Compass, Globe, Search, SlidersHorizontal, Sparkles, X } from 'lucide-react';
import { GLOBAL_TOURS } from '../data/toursData';
import { TourWorldCard } from '../components/TourWorldCard';
import { QuickPreviewModal } from '../components/QuickPreviewModal';
import { useBrisa } from '../context/BrisaContext';
import type { GlobalTour, TravelScope, TravelStyleId } from '../types/travel';

export const CatalogPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { lang, t } = useBrisa();
  const [previewTour, setPreviewTour] = useState<GlobalTour | null>(null);
  const [sortBy, setSortBy] = useState<'popular' | 'price-asc' | 'duration-desc'>('popular');

  const activeScope = (searchParams.get('scope') as TravelScope) || 'all';
  const activeStyle = (searchParams.get('style') as TravelStyleId) || 'all';
  const queryText = searchParams.get('q') || '';

  const updateParam = (key: string, value: string) => {
    const next = new URLSearchParams(searchParams);
    if (!value || value === 'all') {
      next.delete(key);
    } else {
      next.set(key, value);
    }
    setSearchParams(next, { replace: true });
  };

  const styleOptions: { id: TravelStyleId; es: string; en: string }[] = [
    { id: 'all', es: 'Todos los estilos', en: 'All styles' },
    { id: 'cultura', es: 'Cultura & Historia', en: 'Culture & History' },
    { id: 'playas', es: 'Playas & Sol', en: 'Beaches & Sun' },
    { id: 'aventura', es: 'Aventura & Trek', en: 'Adventure' },
    { id: 'europa-asia', es: 'Europa & Asia', en: 'Europe & Asia' },
    { id: 'naturaleza', es: 'Selva & Naturaleza', en: 'Nature & Amazon' }
  ];

  const filteredTours = useMemo(() => {
    const normQuery = queryText.trim().toLowerCase();
    const list = GLOBAL_TOURS.filter((tour) => {
      if (activeScope !== 'all' && tour.scope !== activeScope) return false;
      if (activeStyle !== 'all' && !tour.styleTags.includes(activeStyle)) return false;
      if (normQuery) {
        const hay = [
          tour.title[lang],
          tour.shortTitle[lang],
          tour.countryName[lang],
          tour.airportCode,
          ...tour.stops
        ]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(normQuery)) return false;
      }
      return true;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.priceUsd - b.priceUsd);
    }
    if (sortBy === 'duration-desc') {
      return [...list].sort((a, b) => b.durationDays - a.durationDays);
    }
    return [...list].sort((a, b) => b.reviewsCount - a.reviewsCount);
  }, [activeScope, activeStyle, queryText, lang, sortBy]);

  return (
    <div className="min-h-screen bg-[#F9FCFD] py-10 sm:py-14">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        {/* Header */}
        <div className="bg-gradient-to-r from-[#FFF7ED] via-[#FFFEFC] to-[#ECFEFF] rounded-3xl border border-[#0D9488]/18 p-6 sm:p-8 mb-8">
          <span className="eyebrow-brisa text-[#0D9488]">{t.explorer.eyebrow}</span>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mt-2">
            <div>
              <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#0F172A]">
                {activeScope === 'nacional'
                  ? lang === 'es'
                    ? 'Rutas Nacionales por el Perú'
                    : 'Peru Domestic Journeys'
                  : activeScope === 'internacional'
                  ? lang === 'es'
                    ? 'Escapadas Internacionales'
                    : 'International Escapes'
                  : lang === 'es'
                  ? 'Catálogo Perú & El Mundo'
                  : 'Peru & Worldwide Catalog'}
              </h1>
              <p className="text-sm text-[#466375] mt-1.5">
                {lang === 'es'
                  ? `${filteredTours.length} experiencias curadas con asistencia bilingüe y operación directa.`
                  : `${filteredTours.length} curated trips with full bilingual support and direct logistics.`}
              </p>
            </div>

            {/* Scope switcher */}
            <div className="inline-flex flex-wrap gap-1.5 bg-white p-1.5 rounded-full border border-[#0E2F44]/10 shadow-2xs self-start">
              {(
                [
                  { id: 'all', label: t.explorer.allTab, icon: Sparkles },
                  { id: 'nacional', label: t.explorer.nationalTab, icon: Compass },
                  { id: 'internacional', label: t.explorer.internationalTab, icon: Globe }
                ] as const
              ).map((tab) => {
                const Icon = tab.icon;
                const active = activeScope === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => updateParam('scope', tab.id)}
                    className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold transition-colors cursor-pointer ${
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

          {/* Search & Style Filters Bar */}
          <div className="mt-6 pt-5 border-t border-[#0E2F44]/8 flex flex-col lg:flex-row gap-4 justify-between items-stretch lg:items-center">
            {/* Search Box */}
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-[#0284C7] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={queryText}
                onChange={(e) => updateParam('q', e.target.value)}
                placeholder={
                  lang === 'es'
                    ? 'Buscar destino, ciudad o país (ej. Cusco, Cartagena, Japón)...'
                    : 'Search city, country or hub (e.g. Cusco, Cartagena, Japan)...'
                }
                className="w-full pl-10 pr-9 py-2.5 rounded-2xl bg-white border border-[#0E2F44]/15 text-sm font-semibold text-[#0E2F44] focus:outline-none focus:border-[#0284C7]"
              />
              {queryText && (
                <button
                  type="button"
                  onClick={() => updateParam('q', '')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#466375] hover:text-[#FF5E42] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Style Chips */}
            <div className="flex flex-wrap items-center gap-1.5">
              {styleOptions.map((st) => {
                const active = activeStyle === st.id;
                return (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => updateParam('style', st.id)}
                    className={`px-3 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#0E2F44] text-white'
                        : 'bg-white border border-[#0E2F44]/10 text-[#466375] hover:text-[#0E2F44]'
                    }`}
                  >
                    {st[lang]}
                  </button>
                );
              })}
            </div>

            {/* Sort dropdown */}
            <div className="flex items-center gap-2 shrink-0 bg-white px-3 py-2 rounded-2xl border border-[#0E2F44]/12">
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#0284C7]" />
              <select
                aria-label="Sort trips"
                value={sortBy}
                onChange={(e) =>
                  setSortBy(e.target.value as 'popular' | 'price-asc' | 'duration-desc')
                }
                className="text-xs font-bold text-[#0E2F44] bg-transparent focus:outline-none cursor-pointer"
              >
                <option value="popular">
                  {lang === 'es' ? 'Más populares' : 'Most popular'}
                </option>
                <option value="price-asc">
                  {lang === 'es' ? 'Menor precio primero' : 'Lowest price first'}
                </option>
                <option value="duration-desc">
                  {lang === 'es' ? 'Mayor duración' : 'Longest duration'}
                </option>
              </select>
            </div>
          </div>
        </div>

        {/* Results Grid */}
        {filteredTours.length === 0 ? (
          <div className="bg-white rounded-3xl border border-[#0E2F44]/10 p-12 text-center space-y-3">
            <Globe className="w-10 h-10 text-[#0284C7] mx-auto" />
            <h2 className="font-display text-xl font-extrabold text-[#0E2F44]">
              {lang === 'es'
                ? 'No encontramos paquetes con ese filtro'
                : 'No matching trips found'}
            </h2>
            <p className="text-sm text-[#466375]">
              {lang === 'es'
                ? 'Prueba limpiando la búsqueda o explorando todo el catálogo Perú & Mundo.'
                : 'Try resetting your filters or browsing all domestic and international routes.'}
            </p>
            <button
              type="button"
              onClick={() => setSearchParams({}, { replace: true })}
              className="mt-2 px-5 py-2.5 rounded-full bg-[#0284C7] text-white text-xs font-bold cursor-pointer"
            >
              {lang === 'es' ? 'Restablecer filtros' : 'Reset filters'}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTours.map((tour) => (
              <TourWorldCard key={tour.slug} tour={tour} onQuickView={setPreviewTour} />
            ))}
          </div>
        )}
      </div>

      <QuickPreviewModal tour={previewTour} onClose={() => setPreviewTour(null)} />
    </div>
  );
};
