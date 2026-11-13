export type LanguageCode = 'es' | 'en';
export type CurrencyCode = 'USD' | 'PEN' | 'EUR';
export type TravelScope = 'all' | 'nacional' | 'internacional';
export type TravelStyleId = 'all' | 'playas' | 'cultura' | 'aventura' | 'europa-asia' | 'naturaleza';

export interface BilingualText {
  es: string;
  en: string;
}

export interface ItineraryStep {
  badge: BilingualText;
  title: BilingualText;
  description: BilingualText;
}

export interface GlobalTour {
  id: string;
  slug: string;
  code: string;
  scope: 'nacional' | 'internacional';
  countryCode: string;
  countryName: BilingualText;
  airportCode: string;
  flightTime: BilingualText;
  styleTags: Exclude<TravelStyleId, 'all'>[];
  title: BilingualText;
  shortTitle: BilingualText;
  tagline: BilingualText;
  durationDays: number;
  durationLabel: BilingualText;
  bestSeason: BilingualText;
  difficulty: BilingualText;
  visaBadge: BilingualText;
  priceUsd: number;
  privatePriceUsd: number;
  originalPriceUsd?: number;
  promoBadge?: BilingualText;
  rating: number;
  reviewsCount: number;
  heroImage: string;
  gallery: string[];
  highlights: { es: string[]; en: string[] };
  stops: string[];
  itinerary: ItineraryStep[];
  included: { es: string[]; en: string[] };
  notIncluded: { es: string[]; en: string[] };
}

export interface WorldRegionHub {
  id: string;
  scope: 'nacional' | 'internacional';
  code: string;
  name: BilingualText;
  country: BilingualText;
  flightFromLima: BilingualText;
  climate: BilingualText;
  visaNote: BilingualText;
  summary: BilingualText;
  heroImage: string;
  lat: number;
  lng: number;
  zoom: number;
  samplePriceUsd: number;
  accentHex: string;
}
