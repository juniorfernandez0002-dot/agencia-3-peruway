import React, { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  FacebookLogo,
  InstagramLogo,
  TikTokLogo,
  WhatsAppLogo,
  YouTubeLogo
} from './SocialIcons';
import { useBrisa } from '../context/BrisaContext';

interface PaintSplatterProps {
  color: string;
  isImpact: boolean;
}

/**
 * Refined Vertical-Bounded Paint Splashes:
 * Concentrates organic paint lobes and droplets above and below each card (`inset-x-1`)
 * so neighboring cards maintain crisp spacing and never collide or stain each other.
 */
const PaintSplatterBurst: React.FC<PaintSplatterProps> = ({ color, isImpact }) => {
  const verticalDroplets = [
    { cx: 52, cy: 36, dx: '-6px', dy: '-18px', r: 5.5 },
    { cx: 96, cy: 32, dx: '-2px', dy: '-22px', r: 4 },
    { cx: 154, cy: 30, dx: '2px', dy: '-24px', r: 6 },
    { cx: 210, cy: 34, dx: '5px', dy: '-20px', r: 4.5 },
    { cx: 252, cy: 38, dx: '6px', dy: '-16px', r: 5 },
    { cx: 60, cy: 144, dx: '-5px', dy: '18px', r: 5 },
    { cx: 118, cy: 148, dx: '-1px', dy: '22px', r: 4 },
    { cx: 176, cy: 148, dx: '3px', dy: '20px', r: 6 },
    { cx: 236, cy: 144, dx: '6px', dy: '16px', r: 4.5 }
  ];

  return (
    <svg
      viewBox="0 0 300 180"
      preserveAspectRatio="none"
      fill="none"
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-1 -inset-y-8 w-[calc(100%-0.5rem)] h-[calc(100%+4rem)] overflow-visible z-0"
    >
      {/* Top & Bottom Controlled Paint Lobe Silhouettes (Bounded horizontally within card span) */}
      <g className={isImpact ? 'animate-splash-burst' : 'opacity-0'}>
        <path
          d="M 52 52 C 58 24, 92 14, 114 34 C 136 16, 178 14, 194 38 C 218 20, 248 28, 252 52 Z"
          fill={color}
        />
        <path
          d="M 58 128 C 62 154, 98 164, 122 144 C 146 164, 184 162, 200 140 C 224 156, 248 148, 246 128 Z"
          fill={color}
        />
      </g>

      {/* Delicate Vertical Radial Splash Droplets */}
      {verticalDroplets.map((d, idx) => (
        <circle
          key={idx}
          cx={d.cx}
          cy={d.cy}
          r={d.r}
          fill={color}
          style={
            {
              '--dx': d.dx,
              '--dy': d.dy
            } as React.CSSProperties
          }
          className={isImpact ? 'animate-droplet-fly' : 'opacity-0'}
        />
      ))}
    </svg>
  );
};

export const SocialGatewaySection: React.FC = () => {
  const { lang, t, buildWhatsAppUrl } = useBrisa();
  const [activeBeat, setActiveBeat] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const channels = [
    {
      name: 'Instagram',
      handle: '@peruway.travel',
      desc: lang === 'es' ? 'Postales del mundo' : 'Daily world postcards',
      href: 'https://www.instagram.com/',
      icon: <InstagramLogo className="w-8 h-8 shrink-0" />,
      splashHex: '#E1306C',
      ringClass: 'border-[#E1306C]'
    },
    {
      name: 'TikTok',
      handle: '@peruwayviajes',
      desc: lang === 'es' ? 'Vuelos & tips 60s' : 'Flights & 60s guides',
      href: 'https://www.tiktok.com/',
      icon: <TikTokLogo className="w-8 h-8 shrink-0" />,
      splashHex: '#0D9488',
      ringClass: 'border-[#0D9488]'
    },
    {
      name: 'YouTube',
      handle: '@peruwayglobal',
      desc: lang === 'es' ? 'Rutas en 4K' : '4K travel films',
      href: 'https://www.youtube.com/',
      icon: <YouTubeLogo className="w-8 h-8 shrink-0" />,
      splashHex: '#EF4444',
      ringClass: 'border-[#EF4444]'
    },
    {
      name: 'Facebook',
      handle: '/peruwaytravel',
      desc: lang === 'es' ? 'Salidas grupales' : 'Group departures',
      href: 'https://www.facebook.com/',
      icon: <FacebookLogo className="w-8 h-8 shrink-0" />,
      splashHex: '#2563EB',
      ringClass: 'border-[#2563EB]'
    },
    {
      name: 'WhatsApp',
      handle: 'Concierge 24/7',
      desc: '+51 984 248 890',
      href: buildWhatsAppUrl(
        lang === 'es'
          ? 'Hola PeruWay Travel, vengo de sus redes y deseo cotizar un viaje.'
          : 'Hello PeruWay Travel, reaching out from social channels for a trip quote.'
      ),
      icon: <WhatsAppLogo className="w-8 h-8 shrink-0" />,
      splashHex: '#16A34A',
      ringClass: 'border-[#16A34A]'
    }
  ];

  // Smooth sequential spotlight stamp loop across cards (never stains adjacent neighbors)
  useEffect(() => {
    if (isHovered) return;
    const timer = window.setInterval(() => {
      setActiveBeat((prev) => (prev + 1) % channels.length);
    }, 1450);
    return () => window.clearInterval(timer);
  }, [isHovered, channels.length]);

  return (
    <section className="py-16 sm:py-20 bg-gradient-to-b from-[#F4F8FA] to-[#ECFEFF]/75 border-t border-[#0F172A]/8 overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <span className="eyebrow-brisa text-[#0D9488]">{t.social.eyebrow}</span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0F172A] mt-1">
              {t.social.title}
            </h2>
          </div>
          <p className="text-sm text-[#475569]">{t.social.subtitle}</p>
        </div>

        {/* Spacious 5-Card Grid with Bounded Active-Only Paint Burst */}
        <div
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 sm:gap-7 py-6"
        >
          {channels.map((c, idx) => {
            const isImpact = activeBeat === idx;
            return (
              <div key={c.name} className="relative">
                <PaintSplatterBurst color={c.splashHex} isImpact={isImpact} />

                <a
                  href={c.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseEnter={() => setActiveBeat(idx)}
                  className={`relative z-10 p-4 rounded-2xl bg-white border-2 shadow-sm flex items-center justify-between gap-3 transition-shadow duration-200 hover:shadow-lg ${
                    isImpact ? `animate-stamp-slam ${c.ringClass} shadow-lg` : 'border-[#0F172A]/12'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    {c.icon}
                    <div className="min-w-0">
                      <span className="font-display text-sm font-bold text-[#0F172A] block leading-tight">
                        {c.name}
                      </span>
                      <span className="text-[11px] font-bold text-[#0D9488] block mt-0.5">
                        {c.handle}
                      </span>
                      <p className="text-[11px] text-[#475569] mt-0.5 leading-snug">{c.desc}</p>
                    </div>
                  </div>
                  <ArrowUpRight
                    className={`w-4 h-4 shrink-0 transition-transform ${
                      isImpact
                        ? 'text-[#0F172A] translate-x-0.5 -translate-y-0.5'
                        : 'text-[#475569]'
                    }`}
                  />
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
