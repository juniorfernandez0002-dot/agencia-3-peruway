import React from 'react';
import { Link } from 'react-router-dom';
import { Globe, Mail, MapPin, Phone } from 'lucide-react';
import { BrandLogoBrisa } from './BrandLogoBrisa';
import {
  FacebookLogo,
  InstagramLogo,
  TikTokLogo,
  WhatsAppLogo,
  YouTubeLogo
} from './SocialIcons';
import { useBrisa } from '../context/BrisaContext';

export const Footer: React.FC = () => {
  const { lang, setLang, t, buildWhatsAppUrl } = useBrisa();

  const nationalLinks = [
    {
      label: lang === 'es' ? 'Perú Costa & Andes (9D)' : 'Peru Coast & Andes (9D)',
      to: '/viajes/peru-brisa-9-dias-lima-paracas-cusco-machu-picchu'
    },
    {
      label: lang === 'es' ? 'Machu Picchu Vistadome' : 'Machu Picchu Vistadome',
      to: '/viajes/machu-picchu-amanecer-vistadome-cusco'
    },
    {
      label: lang === 'es' ? 'Paracas & Huacachina' : 'Paracas & Huacachina',
      to: '/viajes/paracas-ballestas-huacachina-full-day-lima'
    },
    {
      label: lang === 'es' ? 'Amazonas Tambopata' : 'Tambopata Amazon',
      to: '/viajes/selva-tambopata-eco-lodge-lago-sandoval'
    }
  ];

  const intlLinks = [
    {
      label: lang === 'es' ? 'Cartagena & Rosario' : 'Cartagena & Rosario Islands',
      to: '/viajes/cartagena-islas-del-rosario-colombia-4-dias'
    },
    {
      label: lang === 'es' ? 'Riviera Maya & Cenotes' : 'Riviera Maya & Cenotes',
      to: '/viajes/riviera-maya-cancun-chichen-itza-cenotes-5-dias'
    },
    {
      label: lang === 'es' ? 'Madrid, Barcelona & París' : 'Madrid, Barcelona & Paris',
      to: '/viajes/madrid-barcelona-paris-europa-8-dias'
    },
    {
      label: lang === 'es' ? 'Tokio, Kioto & Mt. Fuji' : 'Tokyo, Kyoto & Mt. Fuji',
      to: '/viajes/tokio-kioto-monte-fuji-japon-9-dias'
    }
  ];

  return (
    <footer className="bg-[#0F172A] text-white pt-14 pb-10 border-t border-white/10">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-10 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="inline-flex items-center gap-3">
              <div className="p-1.5 rounded-2xl bg-white">
                <BrandLogoBrisa className="w-8 h-8" />
              </div>
              <div>
                <span className="font-display text-2xl font-extrabold tracking-tight block leading-none">
                  PERUWAY
                </span>
                <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#2DD4BF] block mt-0.5">
                  TRAVEL · {t.brandTag}
                </span>
              </div>
            </Link>
            <p className="text-sm text-white/75 leading-relaxed max-w-sm">{t.footer.desc}</p>

            {/* Social Icons */}
            <div className="flex items-center gap-2.5 pt-1">
              <a
                href={buildWhatsAppUrl('Hola PeruWay Travel')}
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#25D366] text-white flex items-center justify-center transition-colors"
              >
                <WhatsAppLogo className="w-4 h-4" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-white hover:text-[#0F172A] flex items-center justify-center transition-colors"
              >
                <InstagramLogo className="w-4 h-4" />
              </a>
              <a
                href="https://tiktok.com"
                target="_blank"
                rel="noreferrer"
                aria-label="TikTok"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-white hover:text-[#0F172A] flex items-center justify-center transition-colors"
              >
                <TikTokLogo className="w-4 h-4" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-white hover:text-[#FF0000] flex items-center justify-center transition-colors"
              >
                <YouTubeLogo className="w-4 h-4" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-white hover:text-[#1877F2] flex items-center justify-center transition-colors"
              >
                <FacebookLogo className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Peru National Column */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#2DD4BF]">
              {t.footer.colNational}
            </h3>
            <ul className="space-y-2.5 text-sm">
              {nationalLinks.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-white/80 hover:text-white hover:underline underline-offset-4 transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* International Column */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#2DD4BF]">
              {t.footer.colIntl}
            </h3>
            <ul className="space-y-2.5 text-sm">
              {intlLinks.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-white/80 hover:text-white hover:underline underline-offset-4 transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Bilingual Contact Column */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#2DD4BF]">
              {t.footer.colContact}
            </h3>
            <div className="space-y-2 text-xs text-white/80">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#2DD4BF] shrink-0 mt-0.5" />
                <span>Miraflores, Lima · Cusco</span>
              </p>
              <p className="flex items-center gap-2 num-tabular">
                <Phone className="w-4 h-4 text-[#2DD4BF] shrink-0" />
                <span>+51 984 123 456</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#2DD4BF] shrink-0" />
                <span>hola@peruwaytravel.com</span>
              </p>
            </div>

            <a
              href={buildWhatsAppUrl(
                lang === 'es'
                  ? 'Hola PeruWay Travel, deseo asistencia.'
                  : 'Hello PeruWay Travel, need trip advice.'
              )}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#25D366] hover:bg-[#1EB958] text-white text-xs font-bold transition-colors mt-1"
            >
              <WhatsAppLogo className="w-4 h-4" />
              <span>{t.footer.waBtn}</span>
            </a>
          </div>
        </div>

        {/* Bottom Copyright & Language Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/65">
          <span>{t.footer.rights} · 2026</span>
          <div className="flex items-center gap-3 flex-wrap justify-center">
            <span className="text-white/40 text-[9.5px] font-sans font-normal tracking-tight">
              {lang === 'es' ? 'Diseñado & Desarrollado por' : 'Designed & Developed by'}{' '}
              <a
                href="https://www.myfriendinc.com"
                target="_blank"
                rel="noreferrer"
                className="text-white/50 hover:text-white/80 hover:underline transition-colors font-medium"
              >
                My Friend Inc.
              </a>
            </span>
            <span className="text-white/20">|</span>
            <div className="flex items-center gap-2">
              <Globe className="w-3.5 h-3.5 text-[#38BDF8]" />
              <button
                type="button"
                onClick={() => setLang(lang === 'es' ? 'en' : 'es')}
                className="font-bold text-white hover:text-[#38BDF8] transition-colors cursor-pointer"
              >
                {lang === 'es' ? 'Switch to English (EN)' : 'Cambiar a Español (ES)'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
