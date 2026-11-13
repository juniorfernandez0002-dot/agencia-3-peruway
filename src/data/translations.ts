import type { LanguageCode } from '../types/travel';

export const UI_COPY: Record<
  LanguageCode,
  {
    brandTag: string;
    nav: {
      all: string;
      national: string;
      international: string;
      planner: string;
      about: string;
      cart: string;
      planCta: string;
    };
    hero: {
      eyebrow: string;
      titlePart1: string;
      titleHighlight: string;
      titlePart2: string;
      subtitle: string;
      ctaAll: string;
      ctaIntl: string;
      trustRating: string;
      trustSupport: string;
      trustFlex: string;
      scopeAll: string;
      scopeNat: string;
      scopeIntl: string;
    };
    search: {
      scopeLabel: string;
      destLabel: string;
      destAll: string;
      dateLabel: string;
      paxLabel: string;
      travelerSingular: string;
      travelerPlural: string;
      submitBtn: string;
    };
    explorer: {
      eyebrow: string;
      title: string;
      allTab: string;
      nationalTab: string;
      internationalTab: string;
      viewAllBtn: string;
      quickView: string;
      addToCart: string;
      inCart: string;
      fromLabel: string;
      exploreBtn: string;
    };
    worldMap: {
      eyebrow: string;
      title: string;
      subtitle: string;
      fromLima: string;
      season: string;
      visaInfo: string;
      exploreRegion: string;
      flightDuration: string;
    };
    boarding: {
      eyebrow: string;
      title: string;
      subtitle: string;
      origin: string;
      destination: string;
      pace: string;
      days: string;
      estimate: string;
      ctaBuild: string;
      ctaWa: string;
      paces: { relax: string; balance: string; bold: string };
    };
    mission: {
      eyebrow: string;
      title: string;
      cards: { title: string; desc: string }[];
    };
    social: {
      eyebrow: string;
      title: string;
      subtitle: string;
    };
    cart: {
      tag: string;
      title: string;
      emptyTitle: string;
      emptyDesc: string;
      estimateLabel: string;
      quoteBtn: string;
      clearBtn: string;
      remove: string;
    };
    footer: {
      desc: string;
      colNational: string;
      colIntl: string;
      colContact: string;
      waBtn: string;
      rights: string;
    };
    detail: {
      back: string;
      modality: string;
      group: string;
      privateOpt: string;
      travelers: string;
      itinerary: string;
      included: string;
      notIncluded: string;
      waAsk: string;
      totalEst: string;
    };
  }
> = {
  es: {
    brandTag: 'Perú & El Mundo',
    nav: {
      all: 'Catálogo',
      national: 'Perú Nacional',
      international: 'Internacionales',
      planner: 'Diseñar Viaje',
      about: 'Nosotros',
      cart: 'Carrito',
      planCta: 'Cotizar'
    },
    hero: {
      eyebrow: 'Lima · Cusco · Caribe · Europa · Japón',
      titlePart1: 'Viajes inolvidables por ',
      titleHighlight: 'Perú y el mundo',
      titlePart2: ' pensados para disfrutar sin prisas.',
      subtitle:
        'Desde Machu Picchu, Paracas y Tambopata hasta Cartagena, Riviera Maya, Europa y Japón. Vuelos, hoteles boutique y asistencia 24/7 en español e inglés.',
      ctaAll: 'Explorar Destinos',
      ctaIntl: 'Ver Internacionales',
      trustRating: '4.97 · Viajeros Felices',
      trustSupport: 'Asistencia ES / EN 24/7',
      trustFlex: 'Vuelos + Hoteles + Tours',
      scopeAll: 'Todos',
      scopeNat: 'Perú Nacional',
      scopeIntl: 'Internacional'
    },
    search: {
      scopeLabel: '1. Alcance del Viaje',
      destLabel: '2. Región o País',
      destAll: 'Todos los destinos',
      dateLabel: '3. Fecha de Salida',
      paxLabel: '4. Viajeros',
      travelerSingular: 'Viajero',
      travelerPlural: 'Viajeros',
      submitBtn: 'Buscar'
    },
    explorer: {
      eyebrow: 'Colección PeruWay 2026',
      title: '¿Despegamos por el Perú o cruzamos fronteras?',
      allTab: 'Todos los Destinos',
      nationalTab: 'Perú Nacional',
      internationalTab: 'Internacionales',
      viewAllBtn: 'Abrir catálogo completo',
      quickView: 'Vista rápida',
      addToCart: 'Agregar al carrito',
      inCart: 'En tu carrito',
      fromLabel: 'Desde',
      exploreBtn: 'Ver viaje'
    },
    worldMap: {
      eyebrow: 'Radar Interactivo Global',
      title: 'Rutas conectadas desde Lima hacia Perú y el Mundo',
      subtitle: 'Toca cualquier ciudad en nuestro mapa aéreo para ver vuelos, clima y requisitos.',
      fromLima: 'Salida desde Lima (LIM)',
      season: 'Mejor temporada',
      visaInfo: 'Documentación',
      exploreRegion: 'Ver paquetes aquí',
      flightDuration: 'Vuelo est.'
    },
    boarding: {
      eyebrow: 'Simulador Vivo de Tarjeta de Embarque',
      title: 'Previsualiza tu próxima escapada en segundos',
      subtitle: 'Alterna entre destinos nacionales e internacionales, ritmo y duración para estimar tu viaje.',
      origin: 'ORIGEN',
      destination: 'DESTINO SELECCIONADO',
      pace: 'Ritmo de viaje',
      days: 'Duración',
      estimate: 'Estimado ref. / persona',
      ctaBuild: 'Personalizar en Planificador',
      ctaWa: 'Consultar por WhatsApp',
      paces: { relax: 'Relax', balance: 'Equilibrio', bold: 'Explorador' }
    },
    mission: {
      eyebrow: 'Identidad & Filosofía PeruWay Travel',
      title: 'Un puente bilingüe, ligero y humano para viajar mejor',
      cards: [
        {
          title: 'Nacional e Internacional en un solo equipo',
          desc: 'Combina rutas auténticas dentro del Perú con escapadas al Caribe, Europa o Asia sin cambiar de operador.'
        },
        {
          title: 'Atención bilingüe real 24/7',
          desc: 'Guías certificados, traslados y concierges operativos en Español e Inglés durante todo tu itinerario.'
        },
        {
          title: 'Curaduría de autor y cero turismo en masa',
          desc: 'Hoteles con luz y encanto local, boletos aéreos verificados y grupos reducidos en cada salida.'
        }
      ]
    },
    social: {
      eyebrow: 'Pasarela de Redes Sociales',
      title: 'Aterriza en nuestras historias diarias',
      subtitle: 'Playas turquesas, cumbres andinas y tips reales de aeropuerto en nuestras redes.'
    },
    cart: {
      tag: 'CARRITO DE VIAJES',
      title: 'Tu Carrito',
      emptyTitle: 'Tu maleta está vacía',
      emptyDesc: 'Agrega destinos nacionales o internacionales al carrito para armar y cotizar tu itinerario.',
      estimateLabel: 'Estimado base / persona:',
      quoteBtn: 'Cotizar este Carrito',
      clearBtn: 'Vaciar carrito',
      remove: 'Quitar'
    },
    footer: {
      desc: 'Agencia bilingüe de viajes nacionales por Perú e internacionales por América, Caribe, Europa y Asia con diseño alegre y operación directa.',
      colNational: 'Perú Nacional',
      colIntl: 'Mundo Internacional',
      colContact: 'Contacto Bilingüe',
      waBtn: 'WhatsApp Directo',
      rights: 'PERUWAY TRAVEL · Lima · Cusco · Mundo'
    },
    detail: {
      back: 'Volver al catálogo',
      modality: 'Formato del viaje',
      group: 'Grupal Pequeño',
      privateOpt: 'Privado a Medida',
      travelers: 'Viajeros',
      itinerary: 'Itinerario interactivo',
      included: 'Qué incluye',
      notIncluded: 'No incluye',
      waAsk: 'Consultar por WhatsApp',
      totalEst: 'Total estimado'
    }
  },
  en: {
    brandTag: 'Peru & Worldwide',
    nav: {
      all: 'Catalog',
      national: 'Peru Domestic',
      international: 'International',
      planner: 'Trip Builder',
      about: 'About Us',
      cart: 'Cart',
      planCta: 'Plan Trip'
    },
    hero: {
      eyebrow: 'Lima · Cusco · Caribbean · Europe · Japan',
      titlePart1: 'Extraordinary trips across ',
      titleHighlight: 'Peru & the World',
      titlePart2: ' crafted at your own pace.',
      subtitle:
        'From Machu Picchu, Paracas and the Amazon to Cartagena, Riviera Maya, Spain and Japan. Flights, boutique stays and 24/7 support in English and Spanish.',
      ctaAll: 'Explore Destinations',
      ctaIntl: 'Worldwide Trips',
      trustRating: '4.97 · Happy Travelers',
      trustSupport: '24/7 ES / EN Support',
      trustFlex: 'Flights + Hotels + Tours',
      scopeAll: 'All Trips',
      scopeNat: 'Peru Domestic',
      scopeIntl: 'International'
    },
    search: {
      scopeLabel: '1. Travel Scope',
      destLabel: '2. Region or Country',
      destAll: 'All destinations',
      dateLabel: '3. Departure Date',
      paxLabel: '4. Travelers',
      travelerSingular: 'Traveler',
      travelerPlural: 'Travelers',
      submitBtn: 'Search'
    },
    explorer: {
      eyebrow: 'PeruWay 2026 Collection',
      title: 'Exploring Peru or flying across borders?',
      allTab: 'All Destinations',
      nationalTab: 'Peru Domestic',
      internationalTab: 'International',
      viewAllBtn: 'Open full catalog',
      quickView: 'Quick preview',
      addToCart: 'Add to cart',
      inCart: 'In your cart',
      fromLabel: 'From',
      exploreBtn: 'Explore'
    },
    worldMap: {
      eyebrow: 'Interactive Global Flight Radar',
      title: 'Routes connecting Lima across Peru and the World',
      subtitle: 'Tap any destination pin on our air-route map to preview flight times, weather and entry notes.',
      fromLima: 'Departing Lima (LIM)',
      season: 'Best season',
      visaInfo: 'Entry requirement',
      exploreRegion: 'View trips here',
      flightDuration: 'Est. flight'
    },
    boarding: {
      eyebrow: 'Live Boarding Pass Simulator',
      title: 'Preview your next escape in seconds',
      subtitle: 'Switch between domestic and international routes, travel pace and length to estimate your trip.',
      origin: 'ORIGIN',
      destination: 'SELECTED DESTINATION',
      pace: 'Travel pace',
      days: 'Duration',
      estimate: 'Est. rate / person',
      ctaBuild: 'Customize in Trip Builder',
      ctaWa: 'Ask via WhatsApp',
      paces: { relax: 'Relaxed', balance: 'Balanced', bold: 'Explorer' }
    },
    mission: {
      eyebrow: 'PeruWay Travel Ethos',
      title: 'A bright, bilingual bridge to travel better everywhere',
      cards: [
        {
          title: 'Peru & Global Trips Under One Roof',
          desc: 'Seamlessly combine iconic Peruvian wonders with Caribbean beaches, European cities or Japan.'
        },
        {
          title: 'Real Bilingual Concierge 24/7',
          desc: 'Certified English and Spanish guides, smooth airport transfers and live WhatsApp assistance.'
        },
        {
          title: 'Boutique Curation, Zero Mass Crowds',
          desc: 'Sunlit boutique hotels, verified flight connections and intimate group sizes every step of the way.'
        }
      ]
    },
    social: {
      eyebrow: 'Social Media Gateway',
      title: 'Join our daily travel stories',
      subtitle: 'Turquoise coasts, Andean peaks and real airport tips across our official channels.'
    },
    cart: {
      tag: 'TRAVEL CART',
      title: 'Your Cart',
      emptyTitle: 'Your carry-on is empty',
      emptyDesc: 'Add domestic Peru tours or international getaways to your cart to build one seamless quote.',
      estimateLabel: 'Est. base / person:',
      quoteBtn: 'Quote This Cart',
      clearBtn: 'Clear cart',
      remove: 'Remove'
    },
    footer: {
      desc: 'Bilingual travel studio curating colorful journeys across Peru, the Caribbean, South America, Europe and Japan with direct concierge care.',
      colNational: 'Peru Domestic',
      colIntl: 'Worldwide Escapes',
      colContact: 'Bilingual Desk',
      waBtn: 'Direct WhatsApp',
      rights: 'PERUWAY TRAVEL · Lima · Cusco · Global'
    },
    detail: {
      back: 'Back to catalog',
      modality: 'Trip style',
      group: 'Small Group',
      privateOpt: 'Tailor-Made Private',
      travelers: 'Travelers',
      itinerary: 'Interactive Itinerary',
      included: 'Included',
      notIncluded: 'Not Included',
      waAsk: 'Ask via WhatsApp',
      totalEst: 'Estimated total'
    }
  }
};
