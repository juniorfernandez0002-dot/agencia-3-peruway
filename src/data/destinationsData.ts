import type { WorldRegionHub } from '../types/travel';
import { BRISA_MEDIA } from './mediaAssets';

export const WORLD_REGIONS: WorldRegionHub[] = [
  {
    id: 'peru-andes',
    scope: 'nacional',
    code: 'CUZ',
    name: { es: 'Cusco & Machu Picchu', en: 'Cusco & Machu Picchu' },
    country: { es: 'Perú · Nacional', en: 'Peru · Domestic' },
    flightFromLima: { es: '1h 20m vuelo desde Lima', en: '1h 20m flight from Lima' },
    climate: { es: '14°C – 21°C · Soleado Andino', en: '57°F – 70°F · Andean Sun' },
    visaNote: { es: 'DNI o Pasaporte Vigente', en: 'Valid Passport' },
    summary: {
      es: 'Valle Sagrado, trenes panorámicos hacia Machu Picchu y expediciones luminosas por la cordillera.',
      en: 'Sacred Valley terraces, scenic Vistadome trains to Machu Picchu and high Andean mountain trails.'
    },
    heroImage: BRISA_MEDIA.machuPicchu,
    lat: -13.5319,
    lng: -71.9675,
    zoom: 6,
    samplePriceUsd: 315,
    accentHex: '#0D9488'
  },
  {
    id: 'peru-costa',
    scope: 'nacional',
    code: 'ICA',
    name: { es: 'Paracas, Huacachina & Costa', en: 'Paracas, Huacachina & Coast' },
    country: { es: 'Perú · Nacional', en: 'Peru · Domestic' },
    flightFromLima: { es: '3h 30m ruta privada costa sur', en: '3h 30m scenic coast drive' },
    climate: { es: '22°C – 29°C · Sol Todo el Año', en: '72°F – 84°F · Sunny Year-Round' },
    visaNote: { es: 'DNI o Pasaporte Vigente', en: 'Valid ID / Passport' },
    summary: {
      es: 'Acantilados frente al océano Pacífico, Islas Ballestas y atardeceres en buggies por el desierto.',
      en: 'Dramatic Pacific cliffs, wildlife yachts at Ballestas Islands and sunset 4x4 dune adventures.'
    },
    heroImage: BRISA_MEDIA.huacachina,
    lat: -13.8409,
    lng: -76.2508,
    zoom: 6,
    samplePriceUsd: 118,
    accentHex: '#0D9488'
  },
  {
    id: 'cartagena',
    scope: 'internacional',
    code: 'CTG',
    name: { es: 'Cartagena & Islas del Rosario', en: 'Cartagena & Rosario Islands' },
    country: { es: 'Colombia', en: 'Colombia' },
    flightFromLima: { es: '3h 40m vuelo directo desde Lima', en: '3h 40m direct flight from Lima' },
    climate: { es: '27°C – 31°C · Brisa Caribeña', en: '81°F – 88°F · Caribbean Breeze' },
    visaNote: { es: 'Libre de visa (Perú/USA/UE)', en: 'Visa-free entry' },
    summary: {
      es: 'Balcones floridos de la ciudad amurallada, ritmos alegres en Getsemaní y aguas turquesa caribeñas.',
      en: 'Colorful walled-city balconies, vibrant Getsemani streets and crystal-clear Caribbean reefs.'
    },
    heroImage: BRISA_MEDIA.cartagena,
    lat: 10.391,
    lng: -75.4794,
    zoom: 5,
    samplePriceUsd: 590,
    accentHex: '#F97316'
  },
  {
    id: 'riviera-maya',
    scope: 'internacional',
    code: 'CUN',
    name: { es: 'Riviera Maya, Cancún & Tulum', en: 'Riviera Maya & Tulum' },
    country: { es: 'México', en: 'Mexico' },
    flightFromLima: { es: '5h 30m vuelo directo desde Lima', en: '5h 30m direct flight from Lima' },
    climate: { es: '25°C – 31°C · Caribe Turquesa', en: '77°F – 88°F · Turquoise Warmth' },
    visaNote: { es: 'Libre de visa para múltiples países', en: 'Streamlined tourist entry' },
    summary: {
      es: 'Resorts frente al mar turquesa, cenotes de agua cristalina y ruinas mayas mirando al océano.',
      en: 'Turquoise beachfront stays, crystal subterranean cenotes and clifftop Mayan temples.'
    },
    heroImage: BRISA_MEDIA.rivieraMaya,
    lat: 21.1619,
    lng: -86.8515,
    zoom: 5,
    samplePriceUsd: 780,
    accentHex: '#F97316'
  },
  {
    id: 'punta-cana',
    scope: 'internacional',
    code: 'PUJ',
    name: { es: 'Punta Cana & Isla Saona', en: 'Punta Cana & Saona Island' },
    country: { es: 'República Dominicana', en: 'Dominican Republic' },
    flightFromLima: { es: '5h 15m vuelo directo', en: '5h 15m direct flight' },
    climate: { es: '27°C – 30°C · Coco & Sol', en: '80°F – 86°F · Tropical Sun' },
    visaNote: { es: 'Libre de visa + E-Ticket digital', en: 'Visa-free + Digital E-Ticket' },
    summary: {
      es: 'Escapadas All-Inclusive frente a cocoteros y navegación en catamarán hacia la paradisíaca Isla Saona.',
      en: 'Palm-fringed all-inclusive resorts and catamaran sailing across shallow turquoise reefs.'
    },
    heroImage: BRISA_MEDIA.puntaCana,
    lat: 18.5601,
    lng: -68.3725,
    zoom: 5,
    samplePriceUsd: 890,
    accentHex: '#F97316'
  },
  {
    id: 'espana-europa',
    scope: 'internacional',
    code: 'MAD',
    name: { es: 'Madrid, Barcelona & París', en: 'Madrid, Barcelona & Paris' },
    country: { es: 'España & Francia · Europa', en: 'Spain & France · Europe' },
    flightFromLima: { es: '11h 45m vuelo directo a Madrid', en: '11h 45m non-stop to Madrid' },
    climate: { es: '15°C – 26°C · Primavera & Verano', en: '59°F – 79°F · Mild & Sunny' },
    visaNote: { es: 'Espacio Schengen (Sin visa corta)', en: 'Schengen Area (Visa-exempt)' },
    summary: {
      es: 'Trenes de alta velocidad entre plazas madrileñas, la costa modernista de Barcelona y bulevares parisinos.',
      en: 'High-speed trains linking vibrant Madrid plazas, Gaudi’s Barcelona and charming Parisian cafés.'
    },
    heroImage: BRISA_MEDIA.espana,
    lat: 40.4168,
    lng: -3.7038,
    zoom: 4,
    samplePriceUsd: 1680,
    accentHex: '#F97316'
  },
  {
    id: 'tokio-kioto',
    scope: 'internacional',
    code: 'HND',
    name: { es: 'Tokio, Kioto & Monte Fuji', en: 'Tokyo, Kyoto & Mt. Fuji' },
    country: { es: 'Japón · Asia', en: 'Japan · Asia' },
    flightFromLima: { es: 'Conexión vía USA o Europa', en: 'Seamless 1-stop connection' },
    climate: { es: '14°C – 24°C · Cerezos & Otoño', en: '57°F – 75°F · Cherry Blossom' },
    visaNote: { es: 'Asesoría visa / exención según pasaporte', en: 'Guided entry check' },
    summary: {
      es: 'El contraste perfecto entre santuarios serenos en Kioto, gastronomía callejera y tren bala Shinkansen.',
      en: 'Serene Kyoto bamboo trails, futuristic Tokyo districts and sleek Shinkansen bullet trains.'
    },
    heroImage: BRISA_MEDIA.japon,
    lat: 35.6762,
    lng: 139.6503,
    zoom: 4,
    samplePriceUsd: 2490,
    accentHex: '#F97316'
  },
  {
    id: 'patagonia',
    scope: 'internacional',
    code: 'BRC',
    name: { es: 'Bariloche & Lagos del Sur', en: 'Bariloche & Lake District' },
    country: { es: 'Argentina · Patagonia', en: 'Argentina · Patagonia' },
    flightFromLima: { es: '4h 30m vía Buenos Aires / Santiago', en: '4h 30m via Buenos Aires' },
    climate: { es: '8°C – 20°C · Aire Puro de Montaña', en: '46°F – 68°F · Crisp Alpine Air' },
    visaNote: { es: 'Ingreso libre con DNI o Pasaporte', en: 'Passport Visa-free entry' },
    summary: {
      es: 'Lagos cristalinos rodeados de bosques andino-patagónicos, miradores panorámicos y chocolate artesanal.',
      en: 'Glacial lakes nestled among alpine forests, scenic cable cars and artisan chocolate trails.'
    },
    heroImage: BRISA_MEDIA.patagonia,
    lat: -41.1335,
    lng: -71.3103,
    zoom: 5,
    samplePriceUsd: 920,
    accentHex: '#F97316'
  }
];
