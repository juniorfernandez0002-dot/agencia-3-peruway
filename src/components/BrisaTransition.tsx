import React from 'react';
import { CountryFlag } from './CountryFlag';
import { useBrisa } from '../context/BrisaContext';

interface BrisaTransitionProps {
  variant: 'coastalWave' | 'flightArc' | 'globalRibbon';
  topBg?: string;
  bottomBg?: string;
}

export const BrisaTransition: React.FC<BrisaTransitionProps> = ({
  variant,
  topBg = '#FFFEFC',
  bottomBg = '#ECFEFF'
}) => {
  const { lang } = useBrisa();

  if (variant === 'coastalWave') {
    return (
      <div
        aria-hidden="true"
        className="w-full overflow-hidden leading-none select-none"
        style={{ backgroundColor: topBg }}
      >
        <svg
          viewBox="0 0 1440 84"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="block w-full h-11 sm:h-16 md:h-20"
        >
          <path
            d="M0 32C240 68 480 4 720 34C960 64 1200 12 1440 38V84H0V32Z"
            fill={bottomBg}
            fillOpacity="0.55"
          />
          <path
            d="M0 54C210 18 460 76 740 42C1020 8 1260 64 1440 40V84H0V54Z"
            fill={bottomBg}
          />
          <path
            d="M0 54C210 18 460 76 740 42C1020 8 1260 64 1440 40"
            stroke="#0D9488"
            strokeOpacity="0.2"
            strokeWidth="1.5"
          />
        </svg>
      </div>
    );
  }

  if (variant === 'flightArc') {
    return (
      <div
        aria-hidden="true"
        className="relative w-full overflow-hidden leading-none select-none"
        style={{ backgroundColor: topBg }}
      >
        <svg
          viewBox="0 0 1440 76"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="block w-full h-10 sm:h-14 md:h-16"
        >
          <path d="M0 64 Q 720 -12 1440 48 L 1440 76 L 0 76 Z" fill={bottomBg} />
          <path
            d="M0 56 Q 720 -6 1440 42"
            stroke="#F97316"
            strokeOpacity="0.35"
            strokeWidth="2"
            strokeDasharray="6 8"
          />
        </svg>
      </div>
    );
  }

  // Cheerful Wavy Country-Flag Destination Ribbon (Non-tech, warm, travel-authentic)
  const marqueeRoutes =
    lang === 'es'
      ? [
          { code: 'PE', label: 'PERÚ · CUSCO & MACHU PICCHU' },
          { code: 'CO', label: 'COLOMBIA · CARTAGENA & ROSARIO' },
          { code: 'MX', label: 'MÉXICO · RIVIERA MAYA & CENOTES' },
          { code: 'DO', label: 'CARIBE · PUNTA CANA & SAONA' },
          { code: 'ES', label: 'EUROPA · MADRID, BARCELONA & PARÍS' },
          { code: 'JP', label: 'JAPÓN · TOKIO, KIOTO & MT. FUJI' },
          { code: 'BR', label: 'BRASIL · RÍO & BÚZIOS' },
          { code: 'AR', label: 'PATAGONIA · BARILOCHE & LAGOS' }
        ]
      : [
          { code: 'PE', label: 'PERU · CUSCO & MACHU PICCHU' },
          { code: 'CO', label: 'COLOMBIA · CARTAGENA & ROSARIO' },
          { code: 'MX', label: 'MEXICO · RIVIERA MAYA & CENOTES' },
          { code: 'DO', label: 'CARIBBEAN · PUNTA CANA & SAONA' },
          { code: 'ES', label: 'EUROPE · MADRID, BARCELONA & PARIS' },
          { code: 'JP', label: 'JAPAN · TOKYO, KYOTO & MT. FUJI' },
          { code: 'BR', label: 'BRAZIL · RIO & BUZIOS COAST' },
          { code: 'AR', label: 'PATAGONIA · BARILOCHE LAKES' }
        ];

  return (
    <div id="brisa-wavy-ribbon" className="relative w-full overflow-hidden select-none bg-[#FFFEFC]">
      {/* Top Gentle Scalloped Wave Edge into Cheerful Lagoon Teal + Sunlit Breeze Ribbon */}
      <svg
        viewBox="0 0 1440 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="block w-full h-4 sm:h-6"
      >
        <path
          d="M0 24C180 2 360 28 540 16C720 4 900 28 1080 14C1260 0 1350 22 1440 12V28H0V24Z"
          fill="#E0F7F4"
        />
      </svg>

      <div className="bg-gradient-to-r from-[#E0F7F4] via-[#FEF9E7] to-[#FFEEDD] py-3.5 sm:py-4 border-y border-[#0D9488]/12">
        <div className="flex w-max animate-brisa-marquee">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-6 sm:gap-8 pr-6 sm:pr-8 shrink-0">
              {marqueeRoutes.map((item, idx) => (
                <div
                  key={`${dup}-${idx}`}
                  className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/95 border border-[#0F172A]/10 shadow-2xs shrink-0"
                >
                  <CountryFlag code={item.code} className="w-6 h-4" />
                  <span className="text-[11px] sm:text-xs font-extrabold tracking-[0.1em] uppercase text-[#0F172A] whitespace-nowrap">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Gentle Scalloped Wave Edge back out to Ivory Canvas */}
      <svg
        viewBox="0 0 1440 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="block w-full h-4 sm:h-6"
      >
        <path
          d="M0 4C180 26 360 0 540 12C720 24 900 0 1080 14C1260 28 1350 6 1440 16V0H0V4Z"
          fill="#FFEEDD"
          fillOpacity="0.65"
        />
      </svg>
    </div>
  );
};
