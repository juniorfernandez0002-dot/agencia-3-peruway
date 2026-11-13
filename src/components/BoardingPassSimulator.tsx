import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Compass, Minus, Plane, Plus, SlidersHorizontal } from 'lucide-react';
import { WORLD_REGIONS } from '../data/destinationsData';
import { useBrisa } from '../context/BrisaContext';
import { WhatsAppLogo } from './SocialIcons';

type PaceKey = 'relax' | 'balance' | 'bold';

export const BoardingPassSimulator: React.FC = () => {
  const { lang, t, formatPrice, buildWhatsAppUrl } = useBrisa();
  const [regionId, setRegionId] = useState<string>('espana-europa');
  const [pace, setPace] = useState<PaceKey>('balance');
  const [days, setDays] = useState<number>(7);

  const selectedRegion = useMemo(
    () => WORLD_REGIONS.find((r) => r.id === regionId) ?? WORLD_REGIONS[5],
    [regionId]
  );

  const paceMultiplier: Record<PaceKey, number> = {
    relax: 1.08,
    balance: 1.0,
    bold: 1.15
  };

  const dailyAddUsd = selectedRegion.scope === 'nacional' ? 95 : 165;
  const estimatedUsd = useMemo(() => {
    const base = selectedRegion.samplePriceUsd + Math.max(0, days - 4) * dailyAddUsd;
    return Math.round(base * paceMultiplier[pace]);
  }, [selectedRegion, days, dailyAddUsd, pace]);

  const plannerLink = `/planificador?scope=${selectedRegion.scope}&dest=${encodeURIComponent(
    selectedRegion.name[lang]
  )}&days=${days}&pace=${pace}`;

  return (
    <section className="py-16 sm:py-20 bg-[#FFFEFC] text-[#0F172A] border-t border-[#0F172A]/8">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Studio Controls */}
          <div className="lg:col-span-5 space-y-5">
            <div>
              <span className="eyebrow-brisa text-[#0D9488]">{t.boarding.eyebrow}</span>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0F172A] mt-2">
                {t.boarding.title}
              </h2>
              <p className="text-sm text-[#475569] mt-2 leading-relaxed">{t.boarding.subtitle}</p>
            </div>

            {/* Destination Selector */}
            <div className="space-y-2">
              <label
                htmlFor="boarding-dest-select"
                className="text-xs font-extrabold uppercase tracking-wider text-[#0D9488] block"
              >
                {t.boarding.destination}
              </label>
              <select
                id="boarding-dest-select"
                value={regionId}
                onChange={(e) => setRegionId(e.target.value)}
                className="w-full px-4 py-3 rounded-2xl bg-[#F8FAFC] border border-[#0F172A]/12 font-bold text-sm text-[#0F172A] focus:outline-none focus:border-[#0D9488] cursor-pointer"
              >
                {WORLD_REGIONS.map((reg) => (
                  <option key={reg.id} value={reg.id}>
                    {reg.scope === 'nacional'
                      ? lang === 'es'
                        ? '[Perú Nacional] '
                        : '[Peru Domestic] '
                      : '[Internacional] '}
                    {reg.name[lang]} ({reg.code})
                  </option>
                ))}
              </select>
            </div>

            {/* Pace Selector + Days Stepper */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#0D9488] block mb-2">
                  {t.boarding.pace}
                </span>
                <div className="grid grid-cols-3 gap-1 bg-[#F4F8FA] p-1 rounded-2xl border border-[#0F172A]/10">
                  {(['relax', 'balance', 'bold'] as PaceKey[]).map((key) => {
                    const active = pace === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setPace(key)}
                        className={`py-2 px-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#0F172A] text-white'
                            : 'text-[#475569] hover:text-[#0F172A]'
                        }`}
                      >
                        {t.boarding.paces[key]}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#0D9488] block mb-2">
                  {t.boarding.days}
                </span>
                <div className="flex items-center justify-between bg-[#F4F8FA] px-3 py-1.5 rounded-2xl border border-[#0F172A]/10">
                  <button
                    type="button"
                    onClick={() => setDays((d) => Math.max(3, d - 1))}
                    aria-label="Minus 1 day"
                    className="w-8 h-8 rounded-full bg-white hover:bg-[#0D9488] hover:text-white text-[#0F172A] border border-[#0F172A]/10 flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="num-tabular font-display font-extrabold text-sm text-[#0F172A]">
                    {days} {lang === 'es' ? 'Días' : 'Days'}
                  </span>
                  <button
                    type="button"
                    onClick={() => setDays((d) => Math.min(18, d + 1))}
                    aria-label="Plus 1 day"
                    className="w-8 h-8 rounded-full bg-white hover:bg-[#0D9488] hover:text-white text-[#0F172A] border border-[#0F172A]/10 flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right Perforated Boarding Pass Card */}
          <div className="lg:col-span-7">
            <div className="bg-white text-[#0F172A] rounded-[28px] border border-[#0F172A]/12 shadow-xl overflow-hidden">
              <div
                className={`px-6 py-4 flex flex-wrap items-center justify-between gap-2 ${
                  selectedRegion.scope === 'nacional'
                    ? 'bg-[#0D9488] text-white'
                    : 'bg-[#0F172A] text-white'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Plane className="w-5 h-5" />
                  <span className="font-display font-extrabold tracking-wider text-xs sm:text-sm uppercase">
                    PERUWAY BOARDING PASS ·{' '}
                    {selectedRegion.scope === 'nacional'
                      ? lang === 'es'
                        ? 'PERÚ NACIONAL'
                        : 'PERU DOMESTIC'
                      : 'INTERNATIONAL'}
                  </span>
                </div>
                <span className="px-3 py-1 rounded-full bg-black/10 text-[11px] font-extrabold uppercase tracking-wider">
                  {t.boarding.paces[pace]} · {days}D
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12">
                <div className="md:col-span-8 p-6 sm:p-7 space-y-5 border-b md:border-b-0 md:border-r border-dashed border-[#0F172A]/20">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#475569]">
                        {t.boarding.origin}
                      </span>
                      <div className="font-display text-3xl sm:text-4xl font-extrabold text-[#0F172A]">
                        LIM
                      </div>
                      <span className="text-xs font-semibold text-[#475569]">Lima, Perú</span>
                    </div>

                    <div className="flex-1 flex flex-col items-center px-2">
                      <span className="text-[10px] font-bold text-[#0891B2] mb-1 text-center">
                        {selectedRegion.flightFromLima[lang]}
                      </span>
                      <div className="w-full flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-[#0F172A]" />
                        <div className="flex-1 border-t-2 border-dashed border-[#0891B2]/50" />
                        <Plane className="w-4 h-4 text-[#0891B2] shrink-0" />
                        <div className="flex-1 border-t-2 border-dashed border-[#0891B2]/50" />
                        <span className="w-2 h-2 rounded-full bg-[#10B981]" />
                      </div>
                    </div>

                    <div className="text-right">
                      <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#475569]">
                        DEST
                      </span>
                      <div className="font-display text-3xl sm:text-4xl font-extrabold text-[#0891B2]">
                        {selectedRegion.code}
                      </div>
                      <span className="text-xs font-semibold text-[#475569] block max-w-[130px] truncate">
                        {selectedRegion.name[lang]}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-3 border-t border-[#0F172A]/10 text-xs">
                    <div>
                      <span className="text-[#475569] font-semibold block">
                        {t.worldMap.visaInfo}
                      </span>
                      <span className="font-bold text-[#0F172A] mt-0.5 block">
                        {selectedRegion.visaNote[lang]}
                      </span>
                    </div>
                    <div>
                      <span className="text-[#475569] font-semibold block">
                        {lang === 'es' ? 'Clima esperado' : 'Weather'}
                      </span>
                      <span className="font-bold text-[#0F172A] mt-0.5 block">
                        {selectedRegion.climate[lang]}
                      </span>
                    </div>
                    <div className="col-span-2 sm:col-span-1">
                      <span className="text-[#475569] font-semibold block flex items-center gap-1">
                        <Calendar className="w-3 h-3 text-[#0891B2]" />
                        {t.boarding.days}
                      </span>
                      <span className="font-bold text-[#0F172A] mt-0.5 block num-tabular">
                        {days} {lang === 'es' ? 'Días' : 'Days'}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="md:col-span-4 p-6 bg-[#F8FCFD] flex flex-col justify-between gap-4">
                  <div>
                    <div className="flex items-center justify-between text-xs font-bold text-[#475569]">
                      <span>{t.boarding.estimate}</span>
                      <Compass className="w-4 h-4 text-[#0891B2]" />
                    </div>
                    <div className="num-tabular font-display text-3xl font-extrabold text-[#0F172A] mt-1">
                      {formatPrice(estimatedUsd)}
                    </div>
                    <span className="text-[11px] font-medium text-[#475569] block mt-0.5">
                      {lang === 'es' ? 'Hoteles + traslados + tours' : 'Stays + logistics + tours'}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <Link
                      to={plannerLink}
                      className="w-full py-2.5 px-4 rounded-xl bg-[#0F172A] hover:bg-[#0891B2] text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <SlidersHorizontal className="w-3.5 h-3.5 text-[#FEF08A]" />
                      <span>{t.boarding.ctaBuild}</span>
                    </Link>

                    <a
                      href={buildWhatsAppUrl(
                        lang === 'es'
                          ? `Hola PeruWay Travel, cotizar ${selectedRegion.name.es} (${selectedRegion.code}) por ${days} días en ritmo ${t.boarding.paces[pace]}.`
                          : `Hello PeruWay Travel, quote ${selectedRegion.name.en} (${selectedRegion.code}) for ${days} days at ${t.boarding.paces[pace]} pace.`
                      )}
                      target="_blank"
                      rel="noreferrer"
                      className="w-full py-2.5 px-4 rounded-xl bg-[#25D366] hover:bg-[#1EB958] text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <WhatsAppLogo className="w-4 h-4" />
                      <span>{t.boarding.ctaWa}</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
