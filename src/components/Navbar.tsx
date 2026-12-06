import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Compass,
  Globe,
  Landmark,
  Menu,
  Mountain,
  Plane,
  ShoppingCart,
  Sun,
  Trash2,
  Trees,
  X
} from 'lucide-react';
import { BrandLogoBrisa } from './BrandLogoBrisa';
import { WhatsAppLogo } from './SocialIcons';
import { GLOBAL_TOURS } from '../data/toursData';
import { useBrisa } from '../context/BrisaContext';
import type { CurrencyCode } from '../types/travel';

type MegaKey = 'peru' | 'mundo' | 'styles' | null;

export const Navbar: React.FC = () => {
  const {
    lang,
    setLang,
    t,
    currency,
    setCurrency,
    formatPrice,
    cartSlugs,
    toggleCartSlug,
    clearCart,
    buildWhatsAppUrl
  } = useBrisa();

  const [openMenu, setOpenMenu] = useState<MegaKey>(null);
  const [prefsOpen, setPrefsOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileGroup, setMobileGroup] = useState<MegaKey>('peru');
  const headerRef = useRef<HTMLElement | null>(null);
  const location = useLocation();
  const navigate = useNavigate();

  const peruTours = GLOBAL_TOURS.filter((x) => x.scope === 'nacional').slice(0, 4);
  const worldTours = GLOBAL_TOURS.filter((x) => x.scope === 'internacional').slice(0, 4);
  const cartTours = GLOBAL_TOURS.filter((item) => cartSlugs.includes(item.slug));
  const cartTotalUsd = cartTours.reduce((acc, item) => acc + item.priceUsd, 0);

  const styleLinks = [
    {
      id: 'playas',
      title: lang === 'es' ? 'Playas & Caribe' : 'Beaches & Sun',
      sub: lang === 'es' ? 'Cartagena, Cancún, Punta Cana' : 'Cartagena, Cancun, Punta Cana',
      icon: Sun,
      badgeBg: 'bg-[#F4F8FA] text-[#0D9488] group-hover:bg-[#0D9488] group-hover:text-white'
    },
    {
      id: 'cultura',
      title: lang === 'es' ? 'Cultura & Historia' : 'Culture & Heritage',
      sub: lang === 'es' ? 'Machu Picchu, Lima, Cusco' : 'Machu Picchu, Lima, Cusco',
      icon: Landmark,
      badgeBg: 'bg-[#F4F8FA] text-[#0D9488] group-hover:bg-[#0D9488] group-hover:text-white'
    },
    {
      id: 'aventura',
      title: lang === 'es' ? 'Aventura & Andes' : 'Andean Adventure',
      sub: lang === 'es' ? 'Vinicunca, Paracas 4x4' : 'Rainbow Mtn, Paracas Dunes',
      icon: Mountain,
      badgeBg: 'bg-[#F4F8FA] text-[#0D9488] group-hover:bg-[#0D9488] group-hover:text-white'
    },
    {
      id: 'europa-asia',
      title: lang === 'es' ? 'Europa & Japón' : 'Europe & Japan',
      sub: lang === 'es' ? 'Madrid, París, Tokio, Kioto' : 'Madrid, Paris, Tokyo, Kyoto',
      icon: Plane,
      badgeBg: 'bg-[#F4F8FA] text-[#0D9488] group-hover:bg-[#0D9488] group-hover:text-white'
    },
    {
      id: 'naturaleza',
      title: lang === 'es' ? 'Selva & Lagos' : 'Amazon & Lakes',
      sub: lang === 'es' ? 'Tambopata Eco-Lodge' : 'Tambopata Rainforest',
      icon: Trees,
      badgeBg: 'bg-[#F4F8FA] text-[#0D9488] group-hover:bg-[#0D9488] group-hover:text-white'
    }
  ];

  useEffect(() => {
    setOpenMenu(null);
    setPrefsOpen(false);
    setMobileOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenMenu(null);
        setPrefsOpen(false);
        setCartOpen(false);
        setMobileOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
        setPrefsOpen(false);
      }
    };
    document.addEventListener('keydown', onEsc);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      document.removeEventListener('keydown', onEsc);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  const handleRadarNav = () => {
    setOpenMenu(null);
    setMobileOpen(false);
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        document.getElementById('brisa-radar-section')?.scrollIntoView({ behavior: 'smooth' });
      }, 150);
    } else {
      document.getElementById('brisa-radar-section')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        ref={headerRef}
        onMouseLeave={() => setOpenMenu(null)}
        className="sticky top-0 z-40 bg-[#FFFEFC]/95 backdrop-blur-md border-b border-[#0F172A]/8"
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 h-16 sm:h-[74px] flex items-center justify-between gap-2 sm:gap-3">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 sm:gap-3 group shrink-0 min-w-0">
            <BrandLogoBrisa className="w-8 h-8 sm:w-10 sm:h-10 shrink-0 transition-transform duration-300 group-hover:scale-105" />
            <div className="min-w-0">
              <span className="font-display text-lg sm:text-2xl font-extrabold tracking-tight text-[#0F172A] leading-none block">
                PERUWAY
              </span>
              <span className="hidden sm:block text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#0D9488] mt-0.5">
                TRAVEL · {t.brandTag}
              </span>
            </div>
          </Link>

          {/* Streamlined Navigation Links + Mega-Menu Triggers */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-7">
            {/* Mega-Menu Trigger 1: Perú Nacional */}
            <button
              type="button"
              onMouseEnter={() => {
                setOpenMenu('peru');
                setPrefsOpen(false);
              }}
              onClick={() => setOpenMenu((m) => (m === 'peru' ? null : 'peru'))}
              aria-expanded={openMenu === 'peru'}
              className={`inline-flex items-center gap-1 py-2 text-[13px] font-bold transition-colors cursor-pointer whitespace-nowrap ${
                openMenu === 'peru' ? 'text-[#0D9488]' : 'text-[#0F172A]/85 hover:text-[#0D9488]'
              }`}
            >
              <span>{t.nav.national}</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform ${
                  openMenu === 'peru' ? 'rotate-180 text-[#0D9488]' : ''
                }`}
              />
            </button>

            {/* Mega-Menu Trigger 2: Internacionales */}
            <button
              type="button"
              onMouseEnter={() => {
                setOpenMenu('mundo');
                setPrefsOpen(false);
              }}
              onClick={() => setOpenMenu((m) => (m === 'mundo' ? null : 'mundo'))}
              aria-expanded={openMenu === 'mundo'}
              className={`inline-flex items-center gap-1 py-2 text-[13px] font-bold transition-colors cursor-pointer whitespace-nowrap ${
                openMenu === 'mundo' ? 'text-[#F97316]' : 'text-[#0F172A]/85 hover:text-[#F97316]'
              }`}
            >
              <span>{t.nav.international}</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform ${
                  openMenu === 'mundo' ? 'rotate-180 text-[#F97316]' : ''
                }`}
              />
            </button>

            {/* Mega-Menu Trigger 3: Estilos */}
            <button
              type="button"
              onMouseEnter={() => {
                setOpenMenu('styles');
                setPrefsOpen(false);
              }}
              onClick={() => setOpenMenu((m) => (m === 'styles' ? null : 'styles'))}
              aria-expanded={openMenu === 'styles'}
              className={`inline-flex items-center gap-1 py-2 text-[13px] font-bold transition-colors cursor-pointer whitespace-nowrap ${
                openMenu === 'styles' ? 'text-[#0D9488]' : 'text-[#0F172A]/85 hover:text-[#0D9488]'
              }`}
            >
              <span>{lang === 'es' ? 'Estilos' : 'Styles'}</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform ${
                  openMenu === 'styles' ? 'rotate-180 text-[#0D9488]' : ''
                }`}
              />
            </button>

            {/* Section Link 4: Catálogo */}
            <Link
              to="/catalogo"
              onMouseEnter={() => setOpenMenu(null)}
              className={`py-2 text-[13px] font-bold transition-colors whitespace-nowrap ${
                location.pathname === '/catalogo' && !location.search
                  ? 'text-[#0D9488] underline decoration-2 underline-offset-8'
                  : 'text-[#0F172A]/85 hover:text-[#0D9488]'
              }`}
            >
              {t.nav.all}
            </Link>

            {/* Section Link 5: Nosotros */}
            <Link
              to="/nosotros"
              onMouseEnter={() => setOpenMenu(null)}
              className={`py-2 text-[13px] font-bold transition-colors whitespace-nowrap ${
                location.pathname === '/nosotros'
                  ? 'text-[#0D9488] underline decoration-2 underline-offset-8'
                  : 'text-[#0F172A]/85 hover:text-[#0D9488]'
              }`}
            >
              {t.nav.about}
            </Link>
          </nav>

          {/* Compact Right Utilities: Unified ES·USD Popover + Cart Icon + Planner CTA */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            {/* Unified Language & Currency Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setOpenMenu(null);
                  setPrefsOpen((v) => !v);
                }}
                aria-expanded={prefsOpen}
                aria-label="Language and currency preferences"
                className="inline-flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-full bg-[#F8FAFC] hover:bg-white border border-[#0F172A]/12 text-[#0F172A] text-[11px] sm:text-xs font-bold transition-colors cursor-pointer num-tabular"
              >
                <Globe className="w-3.5 h-3.5 text-[#0D9488] hidden sm:block" />
                <span className="uppercase">{lang}</span>
                <span className="text-[#0F172A]/25">·</span>
                <span>{currency}</span>
                <ChevronDown
                  className={`w-3 h-3 text-[#475569] transition-transform ${prefsOpen ? 'rotate-180' : ''}`}
                />
              </button>

              {prefsOpen && (
                <div className="absolute right-0 mt-2 w-52 bg-white rounded-2xl border border-[#0F172A]/12 shadow-xl p-3 space-y-3 z-50 text-left">
                  <div className="space-y-1.5">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#0D9488] block">
                      {lang === 'es' ? 'Idioma' : 'Language'}
                    </span>
                    <div className="grid grid-cols-2 gap-1 bg-[#F8FAFC] p-1 rounded-xl border border-[#0F172A]/8 text-xs font-bold">
                      <button
                        type="button"
                        onClick={() => setLang('es')}
                        className={`py-1.5 rounded-lg transition-colors cursor-pointer ${
                          lang === 'es' ? 'bg-[#0D9488] text-white' : 'text-[#475569] hover:text-[#0F172A]'
                        }`}
                      >
                        Español
                      </button>
                      <button
                        type="button"
                        onClick={() => setLang('en')}
                        className={`py-1.5 rounded-lg transition-colors cursor-pointer ${
                          lang === 'en' ? 'bg-[#0D9488] text-white' : 'text-[#475569] hover:text-[#0F172A]'
                        }`}
                      >
                        English
                      </button>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#F97316] block">
                      {lang === 'es' ? 'Moneda' : 'Currency'}
                    </span>
                    <div className="grid grid-cols-3 gap-1 bg-[#F8FAFC] p-1 rounded-xl border border-[#0F172A]/8 text-xs font-bold num-tabular">
                      {(['USD', 'PEN', 'EUR'] as CurrencyCode[]).map((c) => (
                        <button
                          key={c}
                          type="button"
                          onClick={() => setCurrency(c)}
                          className={`py-1.5 rounded-lg transition-colors cursor-pointer ${
                            currency === c ? 'bg-[#0F172A] text-white' : 'text-[#475569] hover:text-[#0F172A]'
                          }`}
                        >
                          {c}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Clean Shopping Cart Icon Button */}
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              aria-label={`${t.nav.cart} (${cartSlugs.length})`}
              className="relative inline-flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white hover:bg-[#FFF7ED] border border-[#0F172A]/12 text-[#0F172A] transition-colors cursor-pointer"
            >
              <ShoppingCart className="w-4 h-4 text-[#0F172A]" />
              <span className="num-tabular absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[#F97316] text-white text-[10px] font-extrabold flex items-center justify-center leading-none border-2 border-white">
                {cartSlugs.length}
              </span>
            </button>

            {/* Planificar Primary CTA */}
            <Link
              to="/planificador"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#F97316] hover:bg-[#0D9488] text-white text-xs font-bold shadow-xs transition-colors whitespace-nowrap"
            >
              <Compass className="w-3.5 h-3.5" />
              <span>{t.nav.planner}</span>
            </Link>

            {/* Mobile Hamburger */}
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Menu"
              className="lg:hidden p-1.5 sm:p-2 rounded-full bg-[#F8FAFC] border border-[#0F172A]/12 text-[#0F172A] cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* ============================================================
            DESKTOP POLISHED MEGA-MENU DROPDOWN PANEL
           ============================================================ */}
        <AnimatePresence>
          {openMenu && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="hidden lg:block absolute left-0 right-0 top-full bg-white/98 backdrop-blur-lg border-b border-[#0F172A]/12 shadow-xl"
            >
              <div className="max-w-[1440px] mx-auto px-8 py-6">
                {openMenu === 'peru' && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between border-b border-[#0F172A]/8 pb-3">
                      <div>
                        <span className="eyebrow-brisa text-[#0D9488]">
                          {lang === 'es' ? 'Colección Perú Nacional' : 'Peru Domestic Showcase'}
                        </span>
                        <h3 className="font-display text-lg font-extrabold text-[#0F172A]">
                          {lang === 'es'
                            ? 'Costa del Pacífico, Andes Sagrados & Selva Alta'
                            : 'Pacific Coast, Sacred Andes & Amazonia'}
                        </h3>
                      </div>
                      <Link
                        to="/catalogo?scope=nacional"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#ECFEFF] hover:bg-[#0D9488] hover:text-white text-[#0D9488] text-xs font-extrabold transition-colors"
                      >
                        <span>{lang === 'es' ? 'Ver los 6 viajes Perú' : 'All 6 Peru trips'}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>

                    <div className="grid grid-cols-4 gap-4">
                      {peruTours.map((tour) => (
                        <Link
                          key={tour.slug}
                          to={`/viajes/${tour.slug}`}
                          className="group p-2.5 rounded-2xl bg-[#FFFEFC] hover:bg-[#ECFEFF]/70 border border-[#0F172A]/8 hover:border-[#0D9488]/30 flex items-center gap-3 transition-all"
                        >
                          <img
                            src={tour.heroImage}
                            alt={tour.shortTitle[lang]}
                            className="w-16 h-16 rounded-xl object-cover shrink-0"
                          />
                          <div className="min-w-0">
                            <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#0D9488] block">
                              LIM · {tour.airportCode} · {tour.durationDays}D
                            </span>
                            <span className="font-display text-xs font-extrabold text-[#0F172A] group-hover:text-[#0D9488] block leading-snug mt-0.5">
                              {tour.shortTitle[lang]}
                            </span>
                            <span className="num-tabular text-xs font-extrabold text-[#F97316] block mt-0.5">
                              {formatPrice(tour.priceUsd)}
                            </span>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}

                {openMenu === 'mundo' && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between border-b border-[#0F172A]/8 pb-3">
                      <div>
                        <span className="eyebrow-brisa text-[#F97316]">
                          {lang === 'es' ? 'Rutas Internacionales' : 'Worldwide Escapes'}
                        </span>
                        <h3 className="font-display text-lg font-extrabold text-[#0F172A]">
                          {lang === 'es'
                            ? 'Caribe Turquesa, Sudamérica, Europa & Japón'
                            : 'Turquoise Caribbean, South America, Europe & Japan'}
                        </h3>
                      </div>
                      <Link
                        to="/catalogo?scope=internacional"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#FFF7ED] hover:bg-[#F97316] hover:text-white text-[#F97316] text-xs font-extrabold transition-colors"
                      >
                        <span>
                          {lang === 'es' ? 'Ver los 6 viajes Mundo' : 'All 6 Worldwide trips'}
                        </span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>

                    <div className="grid grid-cols-4 gap-4">
                      {worldTours.map((tour) => (
                        <Link
                          key={tour.slug}
                          to={`/viajes/${tour.slug}`}
                          className="group p-2.5 rounded-2xl bg-[#FFFEFC] hover:bg-[#FFF7ED] border border-[#0F172A]/8 hover:border-[#F97316]/35 flex items-center gap-3 transition-all"
                        >
                          <img
                            src={tour.heroImage}
                            alt={tour.shortTitle[lang]}
                            className="w-16 h-16 rounded-xl object-cover shrink-0"
                          />
                          <div className="min-w-0">
                            <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#F97316] block">
                              {tour.countryCode} · {tour.airportCode}
                            </span>
                            <span className="font-display text-xs font-extrabold text-[#0F172A] group-hover:text-[#F97316] block leading-snug mt-0.5">
                              {tour.shortTitle[lang]}
                            </span>
                            <span className="num-tabular text-xs font-extrabold text-[#0D9488] block mt-0.5">
                              {formatPrice(tour.priceUsd)}
                            </span>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}

                {openMenu === 'styles' && (
                  <div className="space-y-4">
                    <div className="grid grid-cols-5 gap-3">
                      {styleLinks.map((st) => {
                        const Icon = st.icon;
                        return (
                          <Link
                            key={st.id}
                            to={`/catalogo?style=${st.id}`}
                            className="group p-4 rounded-2xl bg-[#FFFEFC] hover:bg-[#F8FAFC] border border-[#0F172A]/10 hover:border-[#0D9488]/40 transition-all space-y-2.5"
                          >
                            <div
                              className={`w-10 h-10 rounded-xl ${st.badgeBg} flex items-center justify-center`}
                            >
                              <Icon className="w-5 h-5" />
                            </div>
                            <div>
                              <span className="font-display text-sm font-extrabold text-[#0F172A] group-hover:text-[#0D9488] block">
                                {st.title}
                              </span>
                              <span className="text-xs text-[#475569] block mt-0.5">{st.sub}</span>
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                    <div className="pt-3 border-t border-[#0F172A]/8 flex items-center justify-between">
                      <span className="text-xs text-[#475569] font-medium">
                        {lang === 'es'
                          ? '¿Prefieres explorar nuestras rutas aéreas desde Lima en el mapa interactivo?'
                          : 'Prefer to explore our flight routes from Lima on the interactive map?'}
                      </span>
                      <button
                        type="button"
                        onClick={handleRadarNav}
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#F8FAFC] hover:bg-[#0D9488] hover:text-white border border-[#0F172A]/10 text-xs font-bold text-[#0F172A] transition-colors cursor-pointer"
                      >
                        <Plane className="w-3.5 h-3.5" />
                        <span>{lang === 'es' ? 'Abrir Mapa Aéreo' : 'Open Flight Radar'}</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ============================================================
            MOBILE ACCORDION DRAWER (Polished Expandable Categories)
           ============================================================ */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.22 }}
              className="lg:hidden overflow-hidden bg-white border-b border-[#0F172A]/10 max-h-[82vh] overflow-y-auto"
            >
              <div className="px-4 py-4 space-y-3">
                {/* Accordion Group 1: Perú Nacional */}
                <div className="rounded-2xl border border-[#0F172A]/10 overflow-hidden bg-[#FFFEFC]">
                  <button
                    type="button"
                    onClick={() => setMobileGroup((g) => (g === 'peru' ? null : 'peru'))}
                    className="w-full px-4 py-3 flex items-center justify-between font-display text-sm font-extrabold text-[#0F172A] bg-[#ECFEFF]/70 cursor-pointer"
                  >
                    <span>{t.nav.national}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#0D9488] transition-transform ${
                        mobileGroup === 'peru' ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {mobileGroup === 'peru' && (
                    <div className="p-2.5 space-y-2">
                      {peruTours.map((tour) => (
                        <Link
                          key={tour.slug}
                          to={`/viajes/${tour.slug}`}
                          className="flex items-center gap-3 p-2 rounded-xl hover:bg-[#ECFEFF]/50"
                        >
                          <img
                            src={tour.heroImage}
                            alt={tour.shortTitle[lang]}
                            className="w-11 h-11 rounded-lg object-cover shrink-0"
                          />
                          <div className="min-w-0 flex-1">
                            <span className="font-bold text-xs text-[#0F172A] block truncate">
                              {tour.shortTitle[lang]}
                            </span>
                            <span className="num-tabular text-[11px] font-bold text-[#0D9488]">
                              {formatPrice(tour.priceUsd)}
                            </span>
                          </div>
                        </Link>
                      ))}
                      <Link
                        to="/catalogo?scope=nacional"
                        className="block text-center py-2 text-xs font-extrabold text-[#0D9488]"
                      >
                        {lang === 'es' ? 'Ver todo Perú ->' : 'View all Peru ->'}
                      </Link>
                    </div>
                  )}
                </div>

                {/* Accordion Group 2: Internacionales */}
                <div className="rounded-2xl border border-[#0F172A]/10 overflow-hidden bg-[#FFFEFC]">
                  <button
                    type="button"
                    onClick={() => setMobileGroup((g) => (g === 'mundo' ? null : 'mundo'))}
                    className="w-full px-4 py-3 flex items-center justify-between font-display text-sm font-extrabold text-[#0F172A] bg-[#FFF7ED] cursor-pointer"
                  >
                    <span>{t.nav.international}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#F97316] transition-transform ${
                        mobileGroup === 'mundo' ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {mobileGroup === 'mundo' && (
                    <div className="p-2.5 space-y-2">
                      {worldTours.map((tour) => (
                        <Link
                          key={tour.slug}
                          to={`/viajes/${tour.slug}`}
                          className="flex items-center gap-3 p-2 rounded-xl hover:bg-[#FFF7ED]"
                        >
                          <img
                            src={tour.heroImage}
                            alt={tour.shortTitle[lang]}
                            className="w-11 h-11 rounded-lg object-cover shrink-0"
                          />
                          <div className="min-w-0 flex-1">
                            <span className="font-bold text-xs text-[#0F172A] block truncate">
                              {tour.shortTitle[lang]}
                            </span>
                            <span className="num-tabular text-[11px] font-bold text-[#F97316]">
                              {formatPrice(tour.priceUsd)}
                            </span>
                          </div>
                        </Link>
                      ))}
                      <Link
                        to="/catalogo?scope=internacional"
                        className="block text-center py-2 text-xs font-extrabold text-[#F97316]"
                      >
                        {lang === 'es' ? 'Ver todo Internacional ->' : 'View all Worldwide ->'}
                      </Link>
                    </div>
                  )}
                </div>

                {/* Quick Direct Links */}
                <div className="grid grid-cols-3 gap-2 text-center">
                  <Link
                    to="/catalogo"
                    className="p-2.5 rounded-xl bg-[#F8FAFC] border border-[#0F172A]/8 text-xs font-bold text-[#0F172A]"
                  >
                    {t.nav.all}
                  </Link>
                  <button
                    type="button"
                    onClick={handleRadarNav}
                    className="p-2.5 rounded-xl bg-[#F8FAFC] border border-[#0F172A]/8 text-xs font-bold text-[#0F172A] cursor-pointer"
                  >
                    {lang === 'es' ? 'Mapa Aéreo' : 'Flight Map'}
                  </button>
                  <Link
                    to="/nosotros"
                    className="p-2.5 rounded-xl bg-[#F8FAFC] border border-[#0F172A]/8 text-xs font-bold text-[#0F172A]"
                  >
                    {t.nav.about}
                  </Link>
                </div>

                {/* Currency Switcher */}
                <div className="flex items-center justify-between p-2.5 rounded-xl bg-[#ECFEFF]">
                  <span className="text-xs font-bold text-[#0F172A]">
                    {lang === 'es' ? 'Moneda' : 'Currency'}
                  </span>
                  <div className="flex items-center gap-1 bg-white rounded-full p-0.5 text-xs font-bold num-tabular">
                    {(['USD', 'PEN', 'EUR'] as CurrencyCode[]).map((c) => (
                      <button
                        key={c}
                        type="button"
                        onClick={() => setCurrency(c)}
                        className={`px-2.5 py-1 rounded-full cursor-pointer ${
                          currency === c ? 'bg-[#0F172A] text-white' : 'text-[#475569]'
                        }`}
                      >
                        {c}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Action Row */}
                <div className="flex gap-2">
                  <a
                    href={buildWhatsAppUrl(
                      lang === 'es' ? 'Hola PeruWay Travel!' : 'Hello PeruWay Travel!'
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-2.5 rounded-xl bg-[#ECFDF5] border border-[#25D366]/45 text-[#0F172A] text-xs font-bold flex items-center justify-center gap-1.5"
                  >
                    <WhatsAppLogo className="w-4 h-4" />
                    <span>WhatsApp</span>
                  </a>
                  <Link
                    to="/planificador"
                    className="flex-1 py-2.5 rounded-xl bg-[#F97316] text-white text-xs font-bold flex items-center justify-center gap-1.5"
                  >
                    <Compass className="w-4 h-4" />
                    <span>{t.nav.planner}</span>
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Cart Slide-Over Drawer */}
      <AnimatePresence>
        {cartOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={(e) => {
              if (e.target === e.currentTarget) setCartOpen(false);
            }}
            className="fixed inset-0 z-50 bg-[#0F172A]/45 backdrop-blur-xs flex justify-end"
          >
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 300 }}
              className="w-full max-w-md bg-[#FFFEFC] h-full shadow-2xl border-l border-[#0F172A]/10 flex flex-col justify-between"
            >
              <div className="p-5 border-b border-[#0F172A]/10 flex items-center justify-between">
                <div>
                  <span className="eyebrow-brisa text-[#0D9488] block">{t.cart.tag}</span>
                  <h3 className="font-display text-2xl font-extrabold text-[#0F172A]">
                    {t.cart.title} ({cartTours.length})
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setCartOpen(false)}
                  aria-label="Close"
                  className="p-2 rounded-full bg-[#ECFEFF] hover:bg-[#F97316] hover:text-white text-[#0F172A] transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-5 space-y-3">
                {cartTours.length === 0 ? (
                  <div className="text-center py-16 space-y-3">
                    <div className="w-16 h-16 rounded-2xl bg-[#ECFEFF] text-[#0D9488] mx-auto flex items-center justify-center">
                      <ShoppingCart className="w-8 h-8" />
                    </div>
                    <h4 className="font-display text-lg font-bold text-[#0F172A]">
                      {t.cart.emptyTitle}
                    </h4>
                    <p className="text-sm text-[#475569] max-w-xs mx-auto">{t.cart.emptyDesc}</p>
                  </div>
                ) : (
                  cartTours.map((tour) => (
                    <div
                      key={tour.id}
                      className="p-3 rounded-2xl bg-white border border-[#0F172A]/10 shadow-xs flex gap-3.5 items-center"
                    >
                      <img
                        src={tour.heroImage}
                        alt={tour.shortTitle[lang]}
                        className="w-20 h-20 rounded-xl object-cover shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <span className="text-[11px] font-bold text-[#0D9488] num-tabular">
                          {tour.durationLabel[lang]} · {tour.countryName[lang]}
                        </span>
                        <Link
                          to={`/viajes/${tour.slug}`}
                          onClick={() => setCartOpen(false)}
                          className="font-display font-bold text-sm text-[#0F172A] hover:text-[#F97316] block truncate mt-0.5"
                        >
                          {tour.shortTitle[lang]}
                        </Link>
                        <div className="flex items-center justify-between mt-1.5">
                          <span className="font-bold text-sm text-[#F97316] num-tabular">
                            {formatPrice(tour.priceUsd)}
                          </span>
                          <button
                            type="button"
                            onClick={() => toggleCartSlug(tour.slug)}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-[#475569] hover:text-[#F97316] cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" /> {t.cart.remove}
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              <div className="p-5 bg-[#ECFEFF] border-t border-[#0F172A]/10 space-y-3">
                {cartTours.length > 0 && (
                  <div className="flex items-center justify-between text-sm font-bold text-[#0F172A] num-tabular">
                    <span>{t.cart.estimateLabel}</span>
                    <span className="text-lg text-[#F97316]">{formatPrice(cartTotalUsd)}</span>
                  </div>
                )}

                <Link
                  to="/planificador?cart=true"
                  onClick={() => setCartOpen(false)}
                  className="w-full py-3 rounded-xl bg-[#F97316] hover:bg-[#0D9488] text-white font-bold text-sm flex items-center justify-center gap-2 shadow-sm transition-colors"
                >
                  <span>{t.cart.quoteBtn}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>

                {cartTours.length > 0 && (
                  <button
                    type="button"
                    onClick={clearCart}
                    className="w-full py-2 text-xs font-semibold text-[#475569] hover:text-[#F97316] cursor-pointer"
                  >
                    {t.cart.clearBtn}
                  </button>
                )}
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
