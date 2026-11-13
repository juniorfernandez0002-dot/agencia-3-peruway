import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Calendar,
  CheckCircle2,
  Compass,
  Globe,
  Minus,
  Plus,
  ShoppingCart,
  Sparkles,
  Users
} from 'lucide-react';
import { GLOBAL_TOURS } from '../data/toursData';
import { useBrisa } from '../context/BrisaContext';
import { WhatsAppLogo } from '../components/SocialIcons';

export const TripPlannerPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const {
    lang,
    t,
    formatPrice,
    cartSlugs,
    travelersCount,
    setTravelersCount,
    travelDate,
    setTravelDate,
    buildWhatsAppUrl
  } = useBrisa();

  const initialScope = searchParams.get('scope') || 'nacional';
  const initialDest = searchParams.get('dest') || '';
  const initialDays = Number(searchParams.get('days')) || 7;
  const fromCart = searchParams.get('cart') === 'true';

  const cartTours = useMemo(
    () => GLOBAL_TOURS.filter((x) => cartSlugs.includes(x.slug)),
    [cartSlugs]
  );

  const [scopeChoice, setScopeChoice] = useState<'nacional' | 'internacional' | 'combo'>(
    initialScope === 'internacional' ? 'internacional' : 'nacional'
  );
  const [destination, setDestination] = useState<string>(
    initialDest ||
      (cartTours.length > 0
        ? cartTours.map((c) => c.shortTitle[lang]).join(' + ')
        : 'Cusco & Machu Picchu')
  );
  const [days, setDays] = useState<number>(initialDays);
  const [hotelTier, setHotelTier] = useState<'3*' | '4*' | '5*'>('4*');
  const [travelerName, setTravelerName] = useState('');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const presetDestinations = useMemo(() => {
    if (scopeChoice === 'nacional') {
      return ['Cusco & Machu Picchu', 'Paracas & Huacachina', 'Selva Tambopata', 'Lima Gastronómica'];
    }
    if (scopeChoice === 'internacional') {
      return [
        'Cartagena & Rosario (CO)',
        'Riviera Maya & Cancún (MX)',
        'Punta Cana & Saona (DO)',
        'Madrid, Barcelona & París (EU)',
        'Tokio, Kioto & Fuji (JP)'
      ];
    }
    return ['Perú + Cartagena', 'Perú + Riviera Maya', 'Perú + España & París'];
  }, [scopeChoice]);

  const tierMultiplier = hotelTier === '5*' ? 1.45 : hotelTier === '4*' ? 1.15 : 0.95;
  const dailyRateUsd = scopeChoice === 'nacional' ? 125 : scopeChoice === 'combo' ? 210 : 185;
  const estPerPersonUsd = Math.round(days * dailyRateUsd * tierMultiplier);

  const composedMessage = useMemo(() => {
    const scopeLabel =
      scopeChoice === 'nacional'
        ? lang === 'es'
          ? 'Perú Nacional'
          : 'Peru Domestic'
        : scopeChoice === 'internacional'
        ? lang === 'es'
          ? 'Internacional'
          : 'International'
        : 'Combo Perú + Mundo';

    if (lang === 'es') {
      return `Hola PeruWay Travel (${scopeLabel}): Me gustaría diseñar un viaje a "${destination}" por ${days} días para ${travelersCount} viajero(s) saliendo aprox. ${travelDate}. Categoría hoteles: ${hotelTier}.${
        travelerName ? ` Mi nombre: ${travelerName}.` : ''
      }${notes ? ` Notas: ${notes}` : ''}`;
    }
    return `Hello PeruWay Travel (${scopeLabel}): I'd like to plan a ${days}-day trip to "${destination}" for ${travelersCount} guest(s) around ${travelDate}. Stay tier: ${hotelTier}.${
      travelerName ? ` Name: ${travelerName}.` : ''
    }${notes ? ` Notes: ${notes}` : ''}`;
  }, [scopeChoice, destination, days, travelersCount, travelDate, hotelTier, travelerName, notes, lang]);

  return (
    <div className="min-h-screen bg-[#F9FCFD] py-10 sm:py-14">
      <div className="max-w-5xl mx-auto px-4 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-8 space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EDF7FC] border border-[#0284C7]/20">
            <Sparkles className="w-3.5 h-3.5 text-[#FF5E42]" />
            <span className="eyebrow-brisa text-[#0284C7]">{t.nav.planner}</span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#0E2F44]">
            {lang === 'es'
              ? 'Diseña tu itinerario a medida por Perú o el mundo'
              : 'Tailor your custom route across Peru or Worldwide'}
          </h1>
          <p className="text-sm text-[#466375]">
            {lang === 'es'
              ? 'Personaliza alcance, hoteles, días y recibe una propuesta bilingüe directa en minutos.'
              : 'Choose trip scope, stays and duration to get a direct bilingual proposal in minutes.'}
          </p>
        </div>

        {/* Cart Summary Banner when arriving from Carrito */}
        {(fromCart || cartTours.length > 0) && (
          <div className="mb-6 bg-[#ECFAF5] border border-[#10B981]/30 rounded-3xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start gap-3">
              <ShoppingCart className="w-5 h-5 text-[#10B981] shrink-0 mt-0.5" />
              <div>
                <h2 className="font-display font-bold text-sm text-[#0E2F44]">
                  {lang === 'es'
                    ? `${cartTours.length} viaje(s) cargados desde tu Carrito:`
                    : `${cartTours.length} trip(s) synced from your Cart:`}
                </h2>
                <p className="text-xs text-[#466375] mt-0.5">
                  {cartTours.map((c) => c.shortTitle[lang]).join(' · ')}
                </p>
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Form Left */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
            }}
            className="lg:col-span-7 bg-white rounded-3xl border border-[#0E2F44]/10 p-6 sm:p-8 shadow-xs space-y-6"
          >
            {/* 1. Scope */}
            <div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#0284C7] block mb-2.5">
                {lang === 'es' ? '1. Elige el alcance' : '1. Choose trip scope'}
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {(
                  [
                    {
                      id: 'nacional',
                      label: lang === 'es' ? 'Perú Nacional' : 'Peru Domestic',
                      icon: Compass
                    },
                    {
                      id: 'internacional',
                      label: lang === 'es' ? 'Internacional' : 'International',
                      icon: Globe
                    },
                    {
                      id: 'combo',
                      label: lang === 'es' ? 'Perú + Mundo' : 'Peru + Global',
                      icon: Sparkles
                    }
                  ] as const
                ).map((item) => {
                  const Icon = item.icon;
                  const active = scopeChoice === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setScopeChoice(item.id)}
                      className={`py-3 px-4 rounded-2xl font-bold text-xs flex items-center justify-center gap-2 border transition-colors cursor-pointer ${
                        active
                          ? item.id === 'internacional'
                            ? 'bg-[#FF5E42] text-white border-[#FF5E42]'
                            : 'bg-[#0284C7] text-white border-[#0284C7]'
                          : 'bg-[#F9FCFD] text-[#0E2F44] border-[#0E2F44]/10'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Destination chips + custom input */}
            <div className="space-y-2.5">
              <label
                htmlFor="planner-dest"
                className="text-xs font-extrabold uppercase tracking-wider text-[#0284C7] block"
              >
                {lang === 'es' ? '2. Destino o países de interés' : '2. Destination or countries'}
              </label>
              <div className="flex flex-wrap gap-1.5">
                {presetDestinations.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setDestination(preset)}
                    className={`px-3 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                      destination === preset
                        ? 'bg-[#0E2F44] text-white'
                        : 'bg-[#EDF7FC] text-[#0E2F44] hover:bg-[#DCEFF8]'
                    }`}
                  >
                    {preset}
                  </button>
                ))}
              </div>
              <input
                id="planner-dest"
                type="text"
                required
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                className="w-full px-4 py-3 rounded-2xl bg-[#F9FCFD] border border-[#0E2F44]/15 text-sm font-semibold text-[#0E2F44] focus:outline-none focus:border-[#0284C7]"
              />
            </div>

            {/* 3. Dates, Days & Travelers */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label
                  htmlFor="planner-date"
                  className="text-xs font-extrabold uppercase tracking-wider text-[#0284C7] block mb-1.5"
                >
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    {lang === 'es' ? 'Salida aprox.' : 'Est. Departure'}
                  </span>
                </label>
                <input
                  id="planner-date"
                  type="date"
                  value={travelDate}
                  onChange={(e) => setTravelDate(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-2xl bg-[#F9FCFD] border border-[#0E2F44]/15 text-sm font-bold text-[#0E2F44] num-tabular"
                />
              </div>

              <div>
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#0284C7] block mb-1.5">
                  {t.boarding.days}
                </span>
                <div className="flex items-center justify-between px-3 py-2 rounded-2xl bg-[#F9FCFD] border border-[#0E2F44]/15">
                  <button
                    type="button"
                    onClick={() => setDays((d) => Math.max(2, d - 1))}
                    aria-label="Less days"
                    className="w-6 h-6 rounded-full bg-white flex items-center justify-center border border-[#0E2F44]/10 cursor-pointer"
                  >
                    <Minus className="w-3 h-3" />
                  </button>
                  <span className="num-tabular font-bold text-sm">{days}D</span>
                  <button
                    type="button"
                    onClick={() => setDays((d) => Math.min(25, d + 1))}
                    aria-label="More days"
                    className="w-6 h-6 rounded-full bg-white flex items-center justify-center border border-[#0E2F44]/10 cursor-pointer"
                  >
                    <Plus className="w-3 h-3" />
                  </button>
                </div>
              </div>

              <div>
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#0284C7] block mb-1.5">
                  <span className="inline-flex items-center gap-1">
                    <Users className="w-3.5 h-3.5" />
                    {t.detail.travelers}
                  </span>
                </span>
                <div className="flex items-center justify-between px-3 py-2 rounded-2xl bg-[#F9FCFD] border border-[#0E2F44]/15">
                  <button
                    type="button"
                    onClick={() => setTravelersCount(Math.max(1, travelersCount - 1))}
                    aria-label="Less guests"
                    className="w-6 h-6 rounded-full bg-white flex items-center justify-center border border-[#0E2F44]/10 cursor-pointer"
                  >
                    <Minus className="w-3 h-3" />
                  </button>
                  <span className="num-tabular font-bold text-sm">{travelersCount}</span>
                  <button
                    type="button"
                    onClick={() => setTravelersCount(Math.min(16, travelersCount + 1))}
                    aria-label="More guests"
                    className="w-6 h-6 rounded-full bg-white flex items-center justify-center border border-[#0E2F44]/10 cursor-pointer"
                  >
                    <Plus className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </div>

            {/* 4. Hotel Tier + Notes */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#0284C7] block mb-1.5">
                  {lang === 'es' ? 'Nivel de hoteles' : 'Stay category'}
                </span>
                <div className="grid grid-cols-3 gap-1.5">
                  {(['3*', '4*', '5*'] as const).map((tier) => (
                    <button
                      key={tier}
                      type="button"
                      onClick={() => setHotelTier(tier)}
                      className={`py-2 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                        hotelTier === tier
                          ? 'bg-[#0E2F44] text-white border-[#0E2F44]'
                          : 'bg-[#F9FCFD] text-[#0E2F44] border-[#0E2F44]/10'
                      }`}
                    >
                      Boutique {tier}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label
                  htmlFor="planner-name"
                  className="text-xs font-extrabold uppercase tracking-wider text-[#0284C7] block mb-1.5"
                >
                  {lang === 'es' ? 'Tu nombre (opcional)' : 'Your name (optional)'}
                </label>
                <input
                  id="planner-name"
                  type="text"
                  value={travelerName}
                  onChange={(e) => setTravelerName(e.target.value)}
                  placeholder={lang === 'es' ? 'Ej. Valeria Gómez' : 'e.g. Alex Rivera'}
                  className="w-full px-3.5 py-2 rounded-2xl bg-[#F9FCFD] border border-[#0E2F44]/15 text-sm font-semibold text-[#0E2F44] focus:outline-none focus:border-[#0284C7]"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="planner-notes"
                className="text-xs font-extrabold uppercase tracking-wider text-[#0284C7] block mb-1.5"
              >
                {lang === 'es'
                  ? 'Preferencias de vuelos, ritmo o celebraciones'
                  : 'Flight preferences, pacing or special notes'}
              </label>
              <textarea
                id="planner-notes"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder={
                  lang === 'es'
                    ? 'Cuéntanos si celebran aniversario, si desean vuelos directos o noches extra...'
                    : 'Tell us about celebration dates, direct flight preferences or extra free days...'
                }
                className="w-full px-4 py-3 rounded-2xl bg-[#F9FCFD] border border-[#0E2F44]/15 text-sm text-[#0E2F44] focus:outline-none focus:border-[#0284C7]"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3.5 px-6 rounded-2xl bg-[#0E2F44] hover:bg-[#0284C7] text-white font-bold text-sm transition-colors cursor-pointer"
            >
              {lang === 'es' ? 'Generar Resumen de Cotización' : 'Generate Quote Summary'}
            </button>

            {submitted && (
              <div className="p-4 rounded-2xl bg-[#ECFAF5] border border-[#10B981]/35 flex items-start gap-3 text-xs text-[#047857]">
                <CheckCircle2 className="w-5 h-5 text-[#10B981] shrink-0" />
                <div>
                  <span className="font-extrabold block text-sm">
                    {lang === 'es'
                      ? '¡Propuesta lista para envío directo!'
                      : 'Proposal draft ready!'}
                  </span>
                  <span className="block mt-0.5 text-[#0E2F44]">
                    {lang === 'es'
                      ? 'Presiona "Enviar por WhatsApp" en la tarjeta lateral para hablar ahora mismo con nuestro equipo bilingüe.'
                      : 'Click "Send via WhatsApp" on the summary card to connect instantly with our bilingual concierge.'}
                  </span>
                </div>
              </div>
            )}
          </form>

          {/* Summary Right */}
          <aside className="lg:col-span-5 bg-white rounded-3xl border border-[#0E2F44]/12 p-6 sm:p-7 shadow-md space-y-5 lg:sticky lg:top-24">
            <span className="eyebrow-brisa text-[#FF5E42]">
              {lang === 'es' ? 'Vista previa en vivo' : 'Live estimate'}
            </span>
            <div>
              <h2 className="font-display text-xl font-extrabold text-[#0E2F44] leading-snug">
                {destination}
              </h2>
              <p className="text-xs font-semibold text-[#466375] mt-1">
                {days} {lang === 'es' ? 'días' : 'days'} · {travelersCount}{' '}
                {travelersCount === 1
                  ? t.search.travelerSingular
                  : t.search.travelerPlural}{' '}
                · Boutique {hotelTier}
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#EDF7FC] border border-[#0284C7]/15 space-y-1">
              <span className="text-[11px] font-bold uppercase text-[#0284C7]">
                {t.boarding.estimate}
              </span>
              <div className="num-tabular font-display text-3xl font-extrabold text-[#0E2F44]">
                {formatPrice(estPerPersonUsd)}
              </div>
              <span className="text-xs text-[#466375] block num-tabular">
                {t.detail.totalEst} ({travelersCount}):{' '}
                <strong className="text-[#0E2F44]">
                  {formatPrice(estPerPersonUsd * travelersCount)}
                </strong>
              </span>
            </div>

            <div className="p-3.5 rounded-2xl bg-[#F9FCFD] border border-[#0E2F44]/8 text-xs text-[#466375] leading-relaxed">
              {composedMessage}
            </div>

            <a
              href={buildWhatsAppUrl(composedMessage)}
              target="_blank"
              rel="noreferrer"
              className="w-full py-3.5 px-5 rounded-2xl bg-[#25D366] hover:bg-[#1EB958] text-white font-bold text-sm flex items-center justify-center gap-2 transition-colors shadow-xs"
            >
              <WhatsAppLogo className="w-4 h-4" />
              <span>
                {lang === 'es' ? 'Enviar cotización por WhatsApp' : 'Send Quote via WhatsApp'}
              </span>
            </a>
          </aside>
        </div>
      </div>
    </div>
  );
};
