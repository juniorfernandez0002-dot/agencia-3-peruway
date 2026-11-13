import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Compass,
  Globe,
  Headphones,
  HeartHandshake,
  Plane,
  ShieldCheck,
  Sparkles
} from 'lucide-react';
import { BRISA_MEDIA } from '../data/mediaAssets';
import { useBrisa } from '../context/BrisaContext';

export const AboutPage: React.FC = () => {
  const { lang, t } = useBrisa();

  const pillars = [
    {
      icon: Compass,
      accent: 'bg-[#0D9488]',
      cardBg: 'bg-white',
      title: lang === 'es' ? 'Perú Nacional sin atajos' : 'Deep Domestic Peru',
      desc:
        lang === 'es'
          ? 'Operación propia desde Lima, Paracas, Cusco y Tambopata con boletos ferroviarios y accesos verificados.'
          : 'Direct on-the-ground logistics across Lima, Paracas, Cusco and Tambopata with verified permits.'
    },
    {
      icon: Globe,
      accent: 'bg-[#0D9488]',
      cardBg: 'bg-white',
      title: lang === 'es' ? 'Puente hacia el Mundo' : 'Worldwide Flight Network',
      desc:
        lang === 'es'
          ? 'Vuelos internacionales conectados hacia Cartagena, Riviera Maya, Punta Cana, Brasil, Europa y Japón.'
          : 'Thoughtful international packages linking Cartagena, Riviera Maya, Punta Cana, Europe and Japan.'
    },
    {
      icon: Headphones,
      accent: 'bg-[#0D9488]',
      cardBg: 'bg-white',
      title: lang === 'es' ? 'Atención Bilingüe 24/7' : 'True Bilingual Care 24/7',
      desc:
        lang === 'es'
          ? 'Atención humana en español e inglés desde la primera cotización hasta tu vuelo de retorno.'
          : 'Seamless English and Spanish concierge care from your initial draft until your flight home.'
    },
    {
      icon: ShieldCheck,
      accent: 'bg-[#0D9488]',
      cardBg: 'bg-white',
      title: lang === 'es' ? 'Claridad Total en Tarifas' : 'Crystal-Clear Pricing',
      desc:
        lang === 'es'
          ? 'Visualiza montos en USD, PEN o EUR en vivo, agrega tus rutas al carrito y personaliza a medida.'
          : 'Toggle live pricing in USD, PEN or EUR, build your travel cart and adjust comfort tiers freely.'
    }
  ];

  const stats = [
    {
      value: '12+',
      label: lang === 'es' ? 'Rutas Perú & Mundo' : 'Peru & Global Routes'
    },
    {
      value: '4.97',
      label: lang === 'es' ? 'Calificación Viajeros' : 'Traveler Score'
    },
    {
      value: '24/7',
      label: lang === 'es' ? 'Concierge ES / EN' : 'ES / EN Support'
    },
    {
      value: '100%',
      label: lang === 'es' ? 'Hoteles Curados' : 'Handpicked Stays'
    }
  ];

  return (
    <div className="min-h-screen bg-[#F9FCFD] py-10 sm:py-16">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 space-y-12">
        {/* Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-gradient-to-br from-[#EDF7FC] via-white to-[#FFF6EB] rounded-3xl border border-[#0E2F44]/10 p-6 sm:p-10">
          <div className="lg:col-span-6 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#0284C7]/20">
              <Sparkles className="w-3.5 h-3.5 text-[#FF5E42]" />
              <span className="eyebrow-brisa text-[#0284C7]">{t.mission.eyebrow}</span>
            </div>
            <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-[#0E2F44] leading-tight">
              {lang === 'es'
                ? 'Nacimos para conectar el corazón del Perú con el mundo entero.'
                : 'Born to connect Peru’s heartland with sunlit corners across the world.'}
            </h1>
            <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
              {lang === 'es'
                ? 'En PeruWay Travel diseñamos escapadas luminosas, bilingües y libres de complicaciones. Creemos que planificar un viaje a Machu Picchu, relajarte en Punta Cana o recorrer Tokio debe sentirse tan vibrante como el viaje mismo.'
                : 'At PeruWay Travel we craft joyful, bilingual journeys free of friction. Planning a sunrise over Machu Picchu, ocean days in Cartagena or bullet-train hops across Japan should feel just as vivid as traveling itself.'}
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                to="/planificador"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#FF5E42] hover:bg-[#e54b30] text-white font-bold text-sm transition-colors"
              >
                <span>{t.nav.planner}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/catalogo"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white border border-[#0E2F44]/15 text-[#0E2F44] font-bold text-sm hover:bg-[#EDF7FC] transition-colors"
              >
                <span>{t.nav.all}</span>
              </Link>
            </div>
          </div>

          {/* Twin Postcards */}
          <div className="lg:col-span-6 grid grid-cols-2 gap-3 sm:gap-4">
            <div className="space-y-3 sm:space-y-4">
              <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-md border border-white">
                <img
                  src={BRISA_MEDIA.machuPicchu}
                  alt="Machu Picchu Peru"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="bg-white rounded-2xl p-4 border border-[#0E2F44]/10 flex items-center gap-3">
                <Award className="w-6 h-6 text-[#0284C7] shrink-0" />
                <div>
                  <span className="font-display font-extrabold text-sm text-[#0E2F44] block">
                    {lang === 'es' ? 'Perú Nacional' : 'Peru Domestic'}
                  </span>
                  <span className="text-xs text-[#466375]">Cusco · Lima · Costa</span>
                </div>
              </div>
            </div>

            <div className="space-y-3 sm:space-y-4 pt-6">
              <div className="bg-white rounded-2xl p-4 border border-[#0E2F44]/10 flex items-center gap-3">
                <Plane className="w-6 h-6 text-[#FF5E42] shrink-0" />
                <div>
                  <span className="font-display font-extrabold text-sm text-[#0E2F44] block">
                    {lang === 'es' ? 'Internacionales' : 'Global Escapes'}
                  </span>
                  <span className="text-xs text-[#466375]">Caribe · Europa · Japón</span>
                </div>
              </div>
              <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-md border border-white">
                <img
                  src={BRISA_MEDIA.cartagena}
                  alt="Cartagena Colombia"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Stat Numbers */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((st, idx) => (
            <div
              key={idx}
              className="bg-white rounded-3xl p-6 border border-[#0E2F44]/10 text-center shadow-2xs"
            >
              <span className="num-tabular font-display text-3xl sm:text-4xl font-extrabold text-[#0284C7] block">
                {st.value}
              </span>
              <span className="text-xs font-bold uppercase tracking-wider text-[#466375] mt-1 block">
                {st.label}
              </span>
            </div>
          ))}
        </div>

        {/* 4 Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {pillars.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className={`${item.cardBg} rounded-3xl p-6 border border-[#0E2F44]/10 space-y-3`}
              >
                <div
                  className={`w-11 h-11 rounded-2xl ${item.accent} text-white flex items-center justify-center`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <h2 className="font-display text-lg font-extrabold text-[#0E2F44]">{item.title}</h2>
                <p className="text-sm text-[#466375] leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>

        {/* Final Banner */}
        <div className="bg-[#0E2F44] rounded-3xl p-8 sm:p-10 text-white flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-[#38BDF8]">
              <HeartHandshake className="w-4 h-4" />
              <span>{lang === 'es' ? 'Viajes a tu medida' : 'Tailored Journeys'}</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold">
              {lang === 'es'
                ? '¿Combinamos Perú con Caribe, Europa o Asia?'
                : 'Ready to mix Peru with the Caribbean, Europe or Asia?'}
            </h2>
          </div>
          <Link
            to="/planificador"
            className="px-6 py-3.5 rounded-full bg-[#FF5E42] hover:bg-[#e54b30] text-white font-bold text-sm inline-flex items-center gap-2 transition-colors shrink-0"
          >
            <span>{t.nav.planCta}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
};
