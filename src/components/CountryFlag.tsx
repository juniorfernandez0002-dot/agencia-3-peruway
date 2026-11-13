import React from 'react';

interface CountryFlagProps {
  code: string;
  className?: string;
}

/** Pure vector SVG country flags (zero Unicode emojis) */
export const CountryFlag: React.FC<CountryFlagProps> = ({ code, className = 'w-6 h-4' }) => {
  const c = code.toUpperCase();

  return (
    <span
      className={`inline-flex overflow-hidden rounded-[4px] border border-[#0F172A]/15 shadow-2xs shrink-0 ${className}`}
      aria-hidden="true"
    >
      {c === 'PE' && (
        <svg viewBox="0 0 24 16" className="w-full h-full">
          <rect width="8" height="16" x="0" fill="#D91023" />
          <rect width="8" height="16" x="8" fill="#FFFFFF" />
          <rect width="8" height="16" x="16" fill="#D91023" />
          <circle cx="12" cy="8" r="2" fill="#EAB308" />
        </svg>
      )}
      {c === 'CO' && (
        <svg viewBox="0 0 24 16" className="w-full h-full">
          <rect width="24" height="8" y="0" fill="#FCD116" />
          <rect width="24" height="4" y="8" fill="#003893" />
          <rect width="24" height="4" y="12" fill="#CE1126" />
        </svg>
      )}
      {c === 'MX' && (
        <svg viewBox="0 0 24 16" className="w-full h-full">
          <rect width="8" height="16" x="0" fill="#006847" />
          <rect width="8" height="16" x="8" fill="#FFFFFF" />
          <rect width="8" height="16" x="16" fill="#CE1126" />
          <circle cx="12" cy="8" r="2.2" fill="#8B5A2B" />
        </svg>
      )}
      {c === 'DO' && (
        <svg viewBox="0 0 24 16" className="w-full h-full">
          <rect width="24" height="16" fill="#FFFFFF" />
          <rect width="10" height="6.5" x="0" y="0" fill="#002D62" />
          <rect width="10" height="6.5" x="14" y="0" fill="#CE1126" />
          <rect width="10" height="6.5" x="0" y="9.5" fill="#CE1126" />
          <rect width="10" height="6.5" x="14" y="9.5" fill="#002D62" />
          <circle cx="12" cy="8" r="1.4" fill="#16A34A" />
        </svg>
      )}
      {c === 'BR' && (
        <svg viewBox="0 0 24 16" className="w-full h-full">
          <rect width="24" height="16" fill="#009C3B" />
          <polygon points="12,2 21,8 12,14 3,8" fill="#FFDF00" />
          <circle cx="12" cy="8" r="3.4" fill="#002776" />
        </svg>
      )}
      {c === 'ES' && (
        <svg viewBox="0 0 24 16" className="w-full h-full">
          <rect width="24" height="4" y="0" fill="#AA151B" />
          <rect width="24" height="8" y="4" fill="#F1BF00" />
          <rect width="24" height="4" y="12" fill="#AA151B" />
          <rect width="3" height="4" x="5" y="6" rx="0.8" fill="#AA151B" />
        </svg>
      )}
      {c === 'JP' && (
        <svg viewBox="0 0 24 16" className="w-full h-full">
          <rect width="24" height="16" fill="#FFFFFF" />
          <circle cx="12" cy="8" r="4.5" fill="#BC002D" />
        </svg>
      )}
      {c === 'AR' && (
        <svg viewBox="0 0 24 16" className="w-full h-full">
          <rect width="24" height="5.3" y="0" fill="#74ACDF" />
          <rect width="24" height="5.4" y="5.3" fill="#FFFFFF" />
          <rect width="24" height="5.3" y="10.7" fill="#74ACDF" />
          <circle cx="12" cy="8" r="1.9" fill="#F6B40E" />
        </svg>
      )}
    </span>
  );
};
