import React from 'react';

/**
 * PeruWay Travel Studio Emblem:
 * Unites an Andean twin mountain crest, Pacific globe horizon arc,
 * and ascending aircraft silhouette into a clean architectural badge.
 */
export const BrandLogoPeruWay: React.FC<{ className?: string }> = ({ className = 'w-10 h-10' }) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    role="img"
    aria-label="PeruWay Travel Crest Logo"
  >
    {/* Dark Indigo Precision Shield */}
    <rect x="2" y="2" width="60" height="60" rx="16" fill="#0F172A" />
    {/* Subtle Meridian Compass Circle */}
    <circle cx="32" cy="33" r="20" stroke="#0D9488" strokeWidth="2.2" strokeOpacity="0.85" />
    {/* Iconic Twin Andean Mountain Peaks */}
    <path
      d="M15 43L26 24L33 34.5L39 27L49 43H15Z"
      fill="#FFFFFF"
      fillOpacity="0.95"
    />
    {/* Laguna Valley Horizon */}
    <path
      d="M15 45.5C22 42 42 42 49 45.5"
      stroke="#2DD4BF"
      strokeWidth="2.6"
      strokeLinecap="round"
    />
    {/* Flight Trajectory + Minimalist Aircraft Nose */}
    <path
      d="M16 25C24 14 40 12 50 18"
      stroke="#F97316"
      strokeWidth="2.4"
      strokeLinecap="round"
    />
    <path
      d="M47 13L53 19L45 20.5L47.5 17.5L47 13Z"
      fill="#F97316"
    />
  </svg>
);

export const BrandLogoBrisa = BrandLogoPeruWay;
