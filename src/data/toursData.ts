import type { GlobalTour } from '../types/travel';
import { BRISA_MEDIA } from './mediaAssets';

export const GLOBAL_TOURS: GlobalTour[] = [
  // =========================================================================
  // NACIONAL · PERÚ (6 EXPERIENCIAS EMBLEMÁTICAS)
  // =========================================================================
  {
    id: 'br-nac-01',
    slug: 'peru-brisa-9-dias-lima-paracas-cusco-machu-picchu',
    code: 'BR-PE-09',
    scope: 'nacional',
    countryCode: 'PE',
    countryName: { es: 'Perú · Nacional', en: 'Peru · Domestic' },
    airportCode: 'CUZ',
    flightTime: { es: 'Vuelo LIM–CUZ incluido (1h 20m)', en: 'Flight LIM–CUZ included (1h 20m)' },
    styleTags: ['cultura', 'aventura'],
    title: {
      es: 'Perú Sin Prisas: Lima, Paracas, Huacachina, Valle Sagrado & Machu Picchu',
      en: 'Slow Peru Highlights: Lima, Paracas, Huacachina, Sacred Valley & Machu Picchu'
    },
    shortTitle: { es: 'Perú Costa & Andes (9D)', en: 'Peru Coast & Andes (9D)' },
    tagline: {
      es: 'La combinación perfecta entre brisa del Pacífico, desierto de dunas y la magia viva de Machu Picchu.',
      en: 'An airy journey connecting Pacific cliffs, golden desert dunes and the wonder of Machu Picchu.'
    },
    durationDays: 9,
    durationLabel: { es: '9 Días / 8 Noches', en: '9 Days / 8 Nights' },
    bestSeason: { es: 'Abril – Noviembre', en: 'April – November' },
    difficulty: { es: 'Suave', en: 'Easy Pace' },
    visaBadge: { es: 'Ruta Nacional Perú', en: 'Peru Domestic Route' },
    priceUsd: 1190,
    privatePriceUsd: 1650,
    originalPriceUsd: 1360,
    promoBadge: { es: '-12% Top Perú', en: '-12% Best Seller' },
    rating: 4.97,
    reviewsCount: 342,
    heroImage: BRISA_MEDIA.machuPicchu,
    gallery: [BRISA_MEDIA.machuPicchu, BRISA_MEDIA.huacachina, BRISA_MEDIA.mirafloresLima, BRISA_MEDIA.moray],
    highlights: {
      es: [
        'Boleto oficial Circuito 2 en Machu Picchu y tren panorámico Vistadome',
        'Paseo en yate por Islas Ballestas y buggies 4x4 sobre dunas de Huacachina',
        'Hoteles boutique con desayuno y aclimatación progresiva sin prisas'
      ],
      en: [
        'Official Machu Picchu Circuit 2 entry and panoramic Vistadome train ride',
        'Ballestas Islands marine yacht tour plus sunset 4x4 dunes at Huacachina',
        'Curated boutique stays with daily breakfast and gentle altitude pacing'
      ]
    },
    stops: ['Lima', 'Paracas', 'Huacachina', 'Valle Sagrado', 'Machu Picchu', 'Cusco'],
    itinerary: [
      {
        badge: { es: 'Días 1–2', en: 'Days 1–2' },
        title: { es: 'Lima costera & experiencia culinaria', en: 'Coastal Lima & Culinary Walk' },
        description: {
          es: 'Recorrido por los acantilados de Miraflores, el arte de Barranco y cata artesanal de ceviche.',
          en: 'Cliffside walks through Miraflores, bohemian Barranco street art and signature ceviche tasting.'
        }
      },
      {
        badge: { es: 'Días 3–4', en: 'Days 3–4' },
        title: { es: 'Paracas & Oasis Huacachina', en: 'Paracas & Huacachina Oasis' },
        description: {
          es: 'Navegación matutina entre fauna marina, viñedo artesanal y atardecer en el oasis.',
          en: 'Morning wildlife cruise, artisan pisco vineyard visit and sunset over desert dunes.'
        }
      },
      {
        badge: { es: 'Días 5–9', en: 'Days 5–9' },
        title: { es: 'Valle Sagrado, Machu Picchu & Cusco', en: 'Sacred Valley, Machu Picchu & Cusco' },
        description: {
          es: 'Andenes de Moray, tren panorámico y visita completa por la ciudadela inca y Cusco.',
          en: 'Circular Moray terraces, panoramic Vistadome train and guided Machu Picchu & Cusco explore.'
        }
      }
    ],
    included: {
      es: ['8 noches hotel boutique + desayunos', 'Tren panorámico Vistadome', 'Entradas Machu Picchu, Ballestas y dunas', 'Guías bilingües ES/EN 24/7'],
      en: ['8 nights boutique hotels + breakfast', 'Panoramic Vistadome train', 'Machu Picchu, Ballestas & buggy tickets', '24/7 Bilingual ES/EN hosts']
    },
    notIncluded: {
      es: ['Almuerzos no indicados y extras personales'],
      en: ['Unspecified lunches & personal expenses']
    }
  },
  {
    id: 'br-nac-02',
    slug: 'machu-picchu-amanecer-vistadome-cusco',
    code: 'BR-PE-02',
    scope: 'nacional',
    countryCode: 'PE',
    countryName: { es: 'Perú · Cusco', en: 'Peru · Cusco' },
    airportCode: 'CUZ',
    flightTime: { es: 'Salidas diarias desde Cusco', en: 'Daily departures from Cusco' },
    styleTags: ['cultura'],
    title: {
      es: 'Machu Picchu Clásico & Tren Panorámico Vistadome (Full Day)',
      en: 'Classic Machu Picchu & Vistadome Panoramic Train (Full Day)'
    },
    shortTitle: { es: 'Machu Picchu Panorámico', en: 'Panoramic Machu Picchu' },
    tagline: {
      es: 'Ventanales panorámicos siguiendo el río Urubamba con ingreso confirmado al Circuito 2.',
      en: 'Glass-dome train journey along the Urubamba River with guaranteed Circuit 2 entry.'
    },
    durationDays: 1,
    durationLabel: { es: 'Full Day', en: 'Full Day' },
    bestSeason: { es: 'Todo el año', en: 'Year-round' },
    difficulty: { es: 'Suave', en: 'Easy' },
    visaBadge: { es: 'Cupo Oficial Mincetur', en: 'Official Circuit Permit' },
    priceUsd: 315,
    privatePriceUsd: 445,
    rating: 4.98,
    reviewsCount: 510,
    heroImage: BRISA_MEDIA.machuPicchuMist,
    gallery: [BRISA_MEDIA.machuPicchuMist, BRISA_MEDIA.machuPicchu],
    highlights: {
      es: ['Ventanales panorámicos 360° en tren ida y vuelta', 'Guía bilingüe certificado privado o en grupo máx. 8', 'Bus Consettur y entrada Circuito 2 incluidos'],
      en: ['Round-trip glass-dome Vistadome train', 'Certified ES/EN guide in small group (max 8)', 'Consettur shuttle bus & Circuit 2 permit included']
    },
    stops: ['Cusco', 'Ollantaytambo', 'Aguas Calientes', 'Machu Picchu'],
    itinerary: [
      { badge: { es: '05:00 h', en: '05:00 AM' }, title: { es: 'Traslado al Valle Sagrado', en: 'Transfer to Sacred Valley' }, description: { es: 'Recojo en hotel rumbo a la estación de Ollantaytambo.', en: 'Direct hotel pickup heading to Ollantaytambo station.' } },
      { badge: { es: '10:00 h', en: '10:00 AM' }, title: { es: 'Visita guiada Circuito 2', en: 'Guided Circuit 2 Exploration' }, description: { es: '2.5 horas admirando terrazas, templos y las vistas icónicas de Huayna Picchu.', en: '2.5 hours discovering terraces, temples and iconic Huayna Picchu views.' } }
    ],
    included: {
      es: ['Traslados puerta a puerta', 'Tren Vistadome ida/vuelta', 'Buses y boleto Machu Picchu'],
      en: ['Door-to-door transfers', 'Round-trip Vistadome train', 'Shuttles & official permit']
    },
    notIncluded: {
      es: ['Almuerzo en Aguas Calientes'],
      en: ['Lunch in Aguas Calientes']
    }
  },
  {
    id: 'br-nac-03',
    slug: 'montana-siete-colores-vinicunca-valle-rojo',
    code: 'BR-PE-07',
    scope: 'nacional',
    countryCode: 'PE',
    countryName: { es: 'Perú · Cusco', en: 'Peru · Cusco' },
    airportCode: 'CUZ',
    flightTime: { es: 'Excursión desde Cusco', en: 'Day trip from Cusco' },
    styleTags: ['aventura', 'naturaleza'],
    title: {
      es: 'Montaña de 7 Colores (Vinicunca) & Mirador Valle Rojo',
      en: 'Rainbow Mountain (Vinicunca) & Red Valley Trek'
    },
    shortTitle: { es: 'Vinicunca & Valle Rojo', en: 'Rainbow Mountain Trek' },
    tagline: {
      es: 'Primera salida al alba para caminar entre minerales arcoíris lejos de las multitudes.',
      en: 'Early sunrise departure to hike vibrant mineral peaks before crowds arrive.'
    },
    durationDays: 1,
    durationLabel: { es: 'Full Day', en: 'Full Day' },
    bestSeason: { es: 'Abril – Noviembre', en: 'April – November' },
    difficulty: { es: 'Moderada', en: 'Moderate' },
    visaBadge: { es: '5,036 m · Oxígeno Incluido', en: '5,036 m · Oxygen Equipped' },
    priceUsd: 68,
    privatePriceUsd: 165,
    rating: 4.95,
    reviewsCount: 380,
    heroImage: BRISA_MEDIA.vinicunca,
    gallery: [BRISA_MEDIA.vinicunca, BRISA_MEDIA.cuscoPlaza],
    highlights: {
      es: ['Salida 04:00 h para vistas limpias', 'Desayuno y almuerzo andino de temporada', 'Bastones y balón de oxígeno en ruta'],
      en: ['04:00 AM first-wave departure', 'Warm Andean breakfast and buffet lunch', 'Trekking poles & emergency oxygen aboard']
    },
    stops: ['Cusipata', 'Phulawasipata', 'Cumbre Vinicunca', 'Valle Rojo'],
    itinerary: [
      { badge: { es: '04:00 h', en: '04:00 AM' }, title: { es: 'Partida matutina', en: 'Early Departure' }, description: { es: 'Viaje hacia el corredor del Ausangate con desayuno tibio en ruta.', en: 'Scenic morning drive with warm Andean breakfast stop.' } },
      { badge: { es: '09:30 h', en: '09:30 AM' }, title: { es: 'Cima Vinicunca & Valle Rojo', en: 'Summit & Red Valley View' }, description: { es: 'Tiempo amplio para fotografías frente a la cordillera multicolor.', en: 'Ample summit time taking panoramic photos across mineral ridges.' } }
    ],
    included: {
      es: ['Transporte turístico', 'Desayuno + almuerzo andino', 'Guía ES/EN + oxígeno'],
      en: ['Private-fleet transport', 'Breakfast & buffet lunch', 'Bilingual guide + oxygen']
    },
    notIncluded: {
      es: ['Ticket ingreso comunal (S/ 25)'],
      en: ['Community trail fee (PEN 25)']
    }
  },
  {
    id: 'br-nac-04',
    slug: 'paracas-ballestas-huacachina-full-day-lima',
    code: 'BR-PE-04',
    scope: 'nacional',
    countryCode: 'PE',
    countryName: { es: 'Perú · Ica', en: 'Peru · Ica Coast' },
    airportCode: 'LIM',
    flightTime: { es: 'Salida directa desde Lima', en: 'Direct day trip from Lima' },
    styleTags: ['playas', 'aventura'],
    title: {
      es: 'Islas Ballestas, Reserva Paracas & Dunas de Huacachina',
      en: 'Ballestas Islands, Paracas Reserve & Huacachina Dunes'
    },
    shortTitle: { es: 'Paracas & Huacachina', en: 'Paracas & Oasis Dunes' },
    tagline: {
      es: 'Yate marino entre pingüinos de Humboldt, pisco artesanal y buggies al caer el sol.',
      en: 'Ocean wildlife yacht cruise, artisan pisco tasting and 4x4 desert dune buggies.'
    },
    durationDays: 1,
    durationLabel: { es: 'Full Day', en: 'Full Day' },
    bestSeason: { es: 'Todo el año', en: 'All Year' },
    difficulty: { es: 'Suave', en: 'Easy' },
    visaBadge: { es: 'Sol 330 Días al Año', en: '330 Sunny Days' },
    priceUsd: 118,
    privatePriceUsd: 260,
    rating: 4.96,
    reviewsCount: 295,
    heroImage: BRISA_MEDIA.huacachina,
    gallery: [BRISA_MEDIA.huacachina, BRISA_MEDIA.paracasPlaya],
    highlights: {
      es: ['Yate turístico en Islas Ballestas', 'Degustación en viñedo de pisco en Ica', 'Buggies 4x4 y sandboard frente al atardecer'],
      en: ['Ballestas Islands speedboat wildlife tour', 'Guided pisco & wine cellar tasting in Ica', 'Thrilling 4x4 dune buggies & sandboarding']
    },
    stops: ['Paracas', 'Islas Ballestas', 'Viñedo Ica', 'Huacachina'],
    itinerary: [
      { badge: { es: '09:00 h', en: '09:00 AM' }, title: { es: 'Islas Ballestas', en: 'Ballestas Wildlife Cruise' }, description: { es: 'Observa lobos marinos, aves guaneras y El Candelabro.', en: 'Spot sea lions, Humboldt penguins and the Candelabra geoglyph.' } },
      { badge: { es: '16:30 h', en: '04:30 PM' }, title: { es: 'Tubulares 4x4 al atardecer', en: 'Sunset Dune Buggies' }, description: { es: 'Adrenalina sobre las dunas más grandes de Sudamérica.', en: 'High-energy dune ride overlooking the emerald desert oasis.' } }
    ],
    included: {
      es: ['Transporte desde Lima', 'Ticket de yate + paseo en buggy', 'Guía bilingüe'],
      en: ['Round-trip Lima transfer', 'Boat + 4x4 buggy ride', 'Bilingual host']
    },
    notIncluded: {
      es: ['Tasas portuarias e impuesto dunas (S/ 22)'],
      en: ['Port & dune entry fees (~$6 USD)']
    }
  },
  {
    id: 'br-nac-05',
    slug: 'selva-tambopata-eco-lodge-lago-sandoval',
    code: 'BR-PE-05',
    scope: 'nacional',
    countryCode: 'PE',
    countryName: { es: 'Perú · Amazonía', en: 'Peru · Amazon' },
    airportCode: 'PEM',
    flightTime: { es: '1h 40m vuelo a Pto. Maldonado', en: '1h 40m flight to Pto. Maldonado' },
    styleTags: ['naturaleza', 'aventura'],
    title: {
      es: 'Amazonía en Eco-Lodge: Tambopata, Lago Sandoval & Guacamayos (3 Días)',
      en: 'Amazon Eco-Lodge: Tambopata, Sandoval Lake & Macaws (3 Days)'
    },
    shortTitle: { es: 'Selva Tambopata (3D)', en: 'Amazon Tambopata (3D)' },
    tagline: {
      es: 'Cabañas rodeadas de bosque vivo, canoa en espejos de agua y guacamayos multicolores.',
      en: 'Jungle eco-lodges, peaceful paddle excursions and wild scarlet macaws at dawn.'
    },
    durationDays: 3,
    durationLabel: { es: '3 Días / 2 Noches', en: '3 Days / 2 Nights' },
    bestSeason: { es: 'Mayo – Octubre', en: 'May – October' },
    difficulty: { es: 'Suave', en: 'Easy' },
    visaBadge: { es: 'Pensión Completa Incluida', en: 'Full Board Included' },
    priceUsd: 385,
    privatePriceUsd: 540,
    rating: 4.95,
    reviewsCount: 174,
    heroImage: BRISA_MEDIA.tambopata,
    gallery: [BRISA_MEDIA.tambopata, BRISA_MEDIA.lagoSandoval],
    highlights: {
      es: ['2 noches en cabaña Eco-Lodge frente al río', 'Canoa en el Lago Sandoval y puentes canopy', 'Gastronomía amazónica de origen incluida'],
      en: ['2 nights riverfront Amazon Eco-Lodge', 'Sandoval Lake paddle & canopy skywalk', 'Local regional Amazonian meals included']
    },
    stops: ['Puerto Maldonado', 'Río Madre de Dios', 'Lago Sandoval', 'Canopy'],
    itinerary: [
      { badge: { es: 'Día 1', en: 'Day 1' }, title: { es: 'Ingreso fluvial al bosque', en: 'Riverboat Arrival' }, description: { es: 'Navegación al lodge y caminata crepuscular de fauna.', en: 'Motorboat transfer and twilight rainforest wildlife walk.' } },
      { badge: { es: 'Días 2–3', en: 'Days 2–3' }, title: { es: 'Lago Sandoval & Guacamayos', en: 'Sandoval Lake & Macaws' }, description: { es: 'Nutrias gigantes, monos y collpa colorida al amanecer.', en: 'Giant river otters, monkeys and vibrant macaw clay lick.' } }
    ],
    included: {
      es: ['Botes fluviales + 2 noches Eco-Lodge', 'Todas las comidas', 'Guía naturalista ES/EN'],
      en: ['River boats + 2 nights Eco-Lodge', 'All meals included', 'Bilingual naturalist guide']
    },
    notIncluded: {
      es: ['Entrada Reserva Tambopata (S/ 65)'],
      en: ['National Reserve pass (~$18 USD)']
    }
  },
  {
    id: 'br-nac-06',
    slug: 'lima-gastronomica-miraflores-barranco-ceviche',
    code: 'BR-PE-06',
    scope: 'nacional',
    countryCode: 'PE',
    countryName: { es: 'Perú · Lima', en: 'Peru · Lima' },
    airportCode: 'LIM',
    flightTime: { es: 'Recorrido local en Lima', en: 'Local pickup in Lima' },
    styleTags: ['cultura', 'playas'],
    title: {
      es: 'Lima Costera: Mercado, Clase de Ceviche, Barranco & Costa Verde',
      en: 'Coastal Lima: Market Tour, Ceviche Class & Barranco Walk'
    },
    shortTitle: { es: 'Lima & Alta Cocina', en: 'Coastal Lima & Food' },
    tagline: {
      es: 'Saborea frutas tropicales, prepara ceviche de autor y camina frente al Pacífico en Barranco.',
      en: 'Taste exotic fruits, craft authentic Peruvian ceviche and stroll coastal Barranco.'
    },
    durationDays: 1,
    durationLabel: { es: 'Medio Día (5 h)', en: 'Half Day (5 hrs)' },
    bestSeason: { es: 'Todo el año', en: 'Year-round' },
    difficulty: { es: 'Relajada', en: 'Relaxed' },
    visaBadge: { es: 'Experiencia Gourmet', en: 'Culinary Studio' },
    priceUsd: 95,
    privatePriceUsd: 165,
    rating: 4.99,
    reviewsCount: 230,
    heroImage: BRISA_MEDIA.cevicheLima,
    gallery: [BRISA_MEDIA.cevicheLima, BRISA_MEDIA.mirafloresLima],
    highlights: {
      es: ['Cata de frutas exóticas en mercado local', 'Taller interactivo de ceviche y pisco sour', 'Paseo por el Puente de los Suspiros'],
      en: ['Exotic local market fruit tasting', 'Hands-on ceviche & pisco sour class', 'Bridge of Sighs & Pacific cliffs stroll']
    },
    stops: ['Surquillo', 'Miraflores', 'Barranco', 'Costa Verde'],
    itinerary: [
      { badge: { es: '09:30 h', en: '09:30 AM' }, title: { es: 'Mercado de colores & taller marino', en: 'Vibrant Market & Kitchen' }, description: { es: 'Prepara tu propio ceviche junto a nuestro chef anfitrión.', en: 'Prepare your own signature ceviche alongside our bilingual host chef.' } },
      { badge: { es: '12:30 h', en: '12:30 PM' }, title: { es: 'Arte bohemio en Barranco', en: 'Bohemian Barranco' }, description: { es: 'Murales, cafés y brisa del océano Pacífico.', en: 'Colorful street art, artisan cafés and Pacific oceanfront breeze.' } }
    ],
    included: {
      es: ['Insumos, bebidas y degustaciones', 'Chef bilingüe y movilidad turística'],
      en: ['All ingredients, drinks & tastings', 'Bilingual host chef & transport']
    },
    notIncluded: {
      es: ['Extras fuera de menú'],
      en: ['Extra menu items']
    }
  },

  // =========================================================================
  // INTERNACIONAL · MUNDO (6 ESCAPADAS EMBLEMÁTICAS)
  // =========================================================================
  {
    id: 'br-int-01',
    slug: 'cartagena-islas-del-rosario-colombia-4-dias',
    code: 'BR-CO-04',
    scope: 'internacional',
    countryCode: 'CO',
    countryName: { es: 'Colombia · Caribe', en: 'Colombia · Caribbean' },
    airportCode: 'CTG',
    flightTime: { es: 'Vuelo directo 3h 40m', en: 'Direct 3h 40m flight' },
    styleTags: ['playas', 'cultura'],
    title: {
      es: 'Cartagena de Indias Colorida & Día de Catamarán en Islas del Rosario (4 Días)',
      en: 'Colorful Cartagena Walled City & Rosario Islands Catamaran (4 Days)'
    },
    shortTitle: { es: 'Cartagena & Islas (4D)', en: 'Cartagena & Islands (4D)' },
    tagline: {
      es: 'Balcones cubiertos de buganvillas, atardecer sobre las murallas y mar turquesa caribeño.',
      en: 'Bougainvillea balconies, golden walled-city sunsets and crystal Caribbean island reefs.'
    },
    durationDays: 4,
    durationLabel: { es: '4 Días / 3 Noches', en: '4 Days / 3 Nights' },
    bestSeason: { es: 'Diciembre – Agosto', en: 'December – August' },
    difficulty: { es: 'Relajada', en: 'Relaxed' },
    visaBadge: { es: 'Sin Visa (Pasaporte)', en: 'Visa-Free Entry' },
    priceUsd: 590,
    privatePriceUsd: 820,
    originalPriceUsd: 680,
    promoBadge: { es: 'Escapada Caribe', en: 'Caribbean Escape' },
    rating: 4.95,
    reviewsCount: 214,
    heroImage: BRISA_MEDIA.cartagena,
    gallery: [BRISA_MEDIA.cartagena, BRISA_MEDIA.puntaCana],
    highlights: {
      es: ['Hotel boutique dentro del Centro Histórico o Bocagrande', 'Excursión de día completo a Isla Barú / Rosario con almuerzo caribeño', 'Tour peatonal por Getsemaní, murallas y Castillo San Felipe'],
      en: ['Boutique hotel inside Historic Walled City or beachfront', 'Full-day Rosario Islands catamaran cruise with coastal lunch', 'Guided walk through Getsemani street art & old fortifications']
    },
    stops: ['Ciudad Amurallada', 'Getsemaní', 'Islas del Rosario', 'Café del Mar'],
    itinerary: [
      { badge: { es: 'Día 1', en: 'Day 1' }, title: { es: 'Bienvenida caribeña & murallas', en: 'Caribbean Welcome & Walls' }, description: { es: 'Traslado aeropuerto–hotel y paseo dorado por la ciudad antigua.', en: 'Airport pickup and golden-hour stroll atop historical ramparts.' } },
      { badge: { es: 'Días 2–3', en: 'Days 2–3' }, title: { es: 'Islas del Rosario & Getsemaní', en: 'Rosario Islands & Getsemani' }, description: { es: 'Snorkel entre corales cálidos y tarde alegre entre plazas y helados tropicales.', en: 'Snorkeling over warm coral waters and lively colonial plazas.' } },
      { badge: { es: 'Día 4', en: 'Day 4' }, title: { es: 'Desayuno y vuelo de retorno', en: 'Breakfast & Departure' }, description: { es: 'Tiempo libre para cafés especiales colombianos y traslado al aeropuerto.', en: 'Morning for Colombian coffee shopping before airport transfer.' } }
    ],
    included: {
      es: ['3 noches hotel boutique + desayunos', 'Catamarán Islas del Rosario con almuerzo', 'Traslados privados aeropuerto', 'Asistencia bilingüe PeruWay Travel 24/7'],
      en: ['3 nights boutique stay + breakfast', 'Rosario Islands boat tour + lunch', 'Private airport transfers', '24/7 Bilingual concierge']
    },
    notIncluded: {
      es: ['Boletos aéreos internacionales (cotizamos desde tu ciudad)'],
      en: ['International airfare (custom quoted from your city)']
    }
  },
  {
    id: 'br-int-02',
    slug: 'riviera-maya-cancun-chichen-itza-cenotes-5-dias',
    code: 'BR-MX-05',
    scope: 'internacional',
    countryCode: 'MX',
    countryName: { es: 'México · Caribe', en: 'Mexico · Caribbean' },
    airportCode: 'CUN',
    flightTime: { es: 'Vuelo directo 5h 30m', en: 'Direct 5h 30m flight' },
    styleTags: ['playas', 'aventura', 'cultura'],
    title: {
      es: 'Riviera Maya Viva: Playas Turquesa, Chichén Itzá & Cenotes Sagrados (5 Días)',
      en: 'Vibrant Riviera Maya: Turquoise Beaches, Chichen Itza & Cenotes (5 Days)'
    },
    shortTitle: { es: 'Riviera Maya & Cenotes (5D)', en: 'Riviera Maya & Cenotes (5D)' },
    tagline: {
      es: 'Nadar en cenotes esmeralda, explorar maravillas mayas y relajarse frente al mar Caribe.',
      en: 'Swim in crystalline jungle cenotes, discover Mayan wonders and unwind by turquoise waters.'
    },
    durationDays: 5,
    durationLabel: { es: '5 Días / 4 Noches', en: '5 Days / 4 Nights' },
    bestSeason: { es: 'Noviembre – Julio', en: 'November – July' },
    difficulty: { es: 'Relajada', en: 'Relaxed' },
    visaBadge: { es: 'Vuelo Directo', en: 'Direct Flight Hub' },
    priceUsd: 780,
    privatePriceUsd: 1090,
    rating: 4.96,
    reviewsCount: 276,
    heroImage: BRISA_MEDIA.rivieraMaya,
    gallery: [BRISA_MEDIA.rivieraMaya, BRISA_MEDIA.puntaCana],
    highlights: {
      es: ['4 noches en resort frente al mar o boutique en Playa del Carmen / Tulum', 'Expedición a Chichén Itzá, baño en cenote Ik Kil y Valladolid colonial', 'Día en catamarán a Isla Mujeres o ruinas de Tulum junto al mar'],
      en: ['4 nights beachfront resort or boutique Tulum stay', 'Guided Chichen Itza expedition with crystalline cenote swim', 'Turquoise Caribbean day at Isla Mujeres or coastal Tulum']
    },
    stops: ['Cancún / Playa del Carmen', 'Chichén Itzá', 'Cenote Cristalino', 'Tulum / Isla Mujeres'],
    itinerary: [
      { badge: { es: 'Día 1', en: 'Day 1' }, title: { es: 'Llegada al Caribe mexicano', en: 'Caribbean Arrival' }, description: { es: 'Traslado directo a la playa y tarde libre junto al mar turquesa.', en: 'Seamless transfer to coastal resort and sunset ocean swim.' } },
      { badge: { es: 'Día 2', en: 'Day 2' }, title: { es: 'Chichén Itzá & Cenote', en: 'Chichen Itza & Cenote' }, description: { es: 'Templos mayas milenarios y baño cristalino bajo bóvedas naturales.', en: 'Iconic Kukulkan pyramid and turquoise swim in subterranean limestone pool.' } },
      { badge: { es: 'Días 3–5', en: 'Days 3–5' }, title: { es: 'Tulum o Isla Mujeres & descanso', en: 'Tulum / Isla Mujeres & Relax' }, description: { es: 'Arena blanca, tacos auténticos y tiempo libre a tu propio ritmo.', en: 'White sandy beaches, local Yucatecan flavors and relaxed return.' } }
    ],
    included: {
      es: ['4 noches hotel seleccionado', 'Tour Chichén Itzá + cenote con almuerzo', 'Traslados aeropuerto ida/vuelta'],
      en: ['4 nights curated beachfront hotel', 'Chichen Itza + cenote day trip + lunch', 'Round-trip airport transfers']
    },
    notIncluded: {
      es: ['Boleto aéreo internacional y tasa ambiental local'],
      en: ['International flights & local eco-tax']
    }
  },
  {
    id: 'br-int-03',
    slug: 'punta-cana-all-inclusive-isla-saona-5-dias',
    code: 'BR-DO-05',
    scope: 'internacional',
    countryCode: 'DO',
    countryName: { es: 'Rep. Dominicana', en: 'Dominican Republic' },
    airportCode: 'PUJ',
    flightTime: { es: 'Vuelo directo 5h 15m', en: 'Direct 5h 15m flight' },
    styleTags: ['playas'],
    title: {
      es: 'Punta Cana Todo Incluido & Vela en Catamarán a Isla Saona (5 Días)',
      en: 'Punta Cana All-Inclusive & Saona Island Catamaran Sail (5 Days)'
    },
    shortTitle: { es: 'Punta Cana All Inclusive (5D)', en: 'Punta Cana Resort (5D)' },
    tagline: {
      es: 'Descanso total frente a playas de arena blanca con gastronomía ilimitada y aguas poco profundas.',
      en: 'Effortless beachfront bliss with all-inclusive dining and calm turquoise catamaran pools.'
    },
    durationDays: 5,
    durationLabel: { es: '5 Días / 4 Noches', en: '5 Days / 4 Nights' },
    bestSeason: { es: 'Todo el año', en: 'Year-round' },
    difficulty: { es: 'Relajada', en: 'Ultra Relaxed' },
    visaBadge: { es: 'Todo Incluido 5★', en: 'All-Inclusive Stay' },
    priceUsd: 890,
    privatePriceUsd: 1180,
    originalPriceUsd: 990,
    promoBadge: { es: 'Todo Incluido', en: 'All-Inclusive' },
    rating: 4.94,
    reviewsCount: 189,
    heroImage: BRISA_MEDIA.puntaCana,
    gallery: [BRISA_MEDIA.puntaCana, BRISA_MEDIA.cartagena],
    highlights: {
      es: ['4 noches Resort Todo Incluido frente a Playa Bávaro', 'Excursión festiva en catamarán y piscina natural de Isla Saona', 'Traslados privados desde el Aeropuerto PUJ'],
      en: ['4 nights Bavaro Beachfront All-Inclusive Resort', 'Full-day catamaran & natural sandbar sail to Saona Island', 'Private PUJ airport transfers both ways']
    },
    stops: ['Playa Bávaro', 'Isla Saona', 'Piscina Natural', 'Cocoteros'],
    itinerary: [
      { badge: { es: 'Día 1', en: 'Day 1' }, title: { es: 'Check-in frente al mar', en: 'Beachfront Check-In' }, description: { es: 'Cóctel de bienvenida y atardecer entre cocoteros.', en: 'Welcome tropical drink and warm sunset stroll along Bavaro.' } },
      { badge: { es: 'Día 3', en: 'Day 3' }, title: { es: 'Navegación a Isla Saona', en: 'Saona Island Sail' }, description: { es: 'Música suave, barra caribeña y baños en bancos de estrellas de mar.', en: 'Catamaran sailing, coastal lunch and shallow turquoise lagoons.' } }
    ],
    included: {
      es: ['4 noches All-Inclusive', 'Excursión Isla Saona completa', 'Traslados privados PUJ'],
      en: ['4 nights All-Inclusive resort', 'Full-day Saona catamaran', 'Private PUJ transfers']
    },
    notIncluded: {
      es: ['Boletos aéreos'],
      en: ['Airfare']
    }
  },
  {
    id: 'br-int-04',
    slug: 'rio-de-janeiro-buzios-sol-brasil-5-dias',
    code: 'BR-BR-05',
    scope: 'internacional',
    countryCode: 'BR',
    countryName: { es: 'Brasil · Atlántico', en: 'Brazil · Atlantic' },
    airportCode: 'GIG',
    flightTime: { es: 'Vuelo directo 5h', en: 'Direct 5h flight' },
    styleTags: ['playas', 'aventura', 'cultura'],
    title: {
      es: 'Río de Janeiro Vibrante & Balneario de Búzios (5 Días)',
      en: 'Vibrant Rio de Janeiro & Buzios Peninsula (5 Days)'
    },
    shortTitle: { es: 'Río & Búzios (5D)', en: 'Rio & Buzios (5D)' },
    tagline: {
      es: 'Teleférico al Pan de Azúcar, Cristo Redentor al alba y 20 playas encantadoras en Búzios.',
      en: 'Sugarloaf cable car, Christ the Redeemer vistas and sun-soaked coves in Buzios.'
    },
    durationDays: 5,
    durationLabel: { es: '5 Días / 4 Noches', en: '5 Days / 4 Nights' },
    bestSeason: { es: 'Todo el año', en: 'All Year' },
    difficulty: { es: 'Suave', en: 'Easy' },
    visaBadge: { es: 'Sudamérica Sin Visa', en: 'Passport Visa-Free' },
    priceUsd: 840,
    privatePriceUsd: 1120,
    rating: 4.95,
    reviewsCount: 162,
    heroImage: BRISA_MEDIA.rioJaneiro,
    gallery: [BRISA_MEDIA.rioJaneiro, BRISA_MEDIA.cartagena],
    highlights: {
      es: ['Subida al Cristo Redentor (Corcovado) y teleférico del Pan de Azúcar', '2 noches en Copacabana/Ipanema + 2 noches en posada boutique de Búzios', 'Paseo en goleta por calas cristalinas de Búzios'],
      en: ['Christ the Redeemer train & Sugarloaf Mountain cable car', '2 nights Copacabana/Ipanema + 2 nights charming Buzios pousada', 'Schooner boat tour across Buzios crystal-clear coves']
    },
    stops: ['Copacabana', 'Cristo Redentor', 'Pan de Azúcar', 'Búzios'],
    itinerary: [
      { badge: { es: 'Días 1–2', en: 'Days 1–2' }, title: { es: 'Iconos de Río', en: 'Rio Icons' }, description: { es: 'Vistas de 360° sobre la bahía de Guanabara y playa de Ipanema.', en: '360° views over Guanabara Bay and evening walk along Ipanema.' } },
      { badge: { es: 'Días 3–5', en: 'Days 3–5' }, title: { es: 'Sol y calas en Búzios', en: 'Buzios Coastal Retreat' }, description: { es: 'Paseos en bote por playas tranquilas y tardes alegres en Rua das Pedras.', en: 'Beach-hopping schooner sail and lively Rua das Pedras evenings.' } }
    ],
    included: {
      es: ['4 noches hotel + posada', 'Entradas Cristo Redentor & Pan de Azúcar', 'Traslado Río–Búzios + goleta'],
      en: ['4 nights hotel + pousada stay', 'Corcovado & Sugarloaf tickets', 'Rio–Buzios transfer + boat tour']
    },
    notIncluded: {
      es: ['Vuelos internacionales'],
      en: ['International flights']
    }
  },
  {
    id: 'br-int-05',
    slug: 'madrid-barcelona-paris-europa-8-dias',
    code: 'BR-EU-08',
    scope: 'internacional',
    countryCode: 'ES',
    countryName: { es: 'España & Francia', en: 'Spain & France' },
    airportCode: 'MAD',
    flightTime: { es: 'Vuelo directo a Madrid (11h 45m)', en: 'Non-stop to Madrid' },
    styleTags: ['europa-asia', 'cultura'],
    title: {
      es: 'Europa Luminosa: Madrid, Barcelona & París en Tren Alta Velocidad (8 Días)',
      en: 'Sunlit Europe: Madrid, Barcelona & Paris by High-Speed Rail (8 Days)'
    },
    shortTitle: { es: 'Madrid, Barcelona & París (8D)', en: 'Madrid, Barcelona & Paris (8D)' },
    tagline: {
      es: 'De las tapas madrileñas al arte de Gaudí y los bulevares del Sena sin perder tiempo en aeropuertos.',
      en: 'From Madrid tapas to Gaudi masterpieces and Seine river strolls connected by high-speed rail.'
    },
    durationDays: 8,
    durationLabel: { es: '8 Días / 7 Noches', en: '8 Days / 7 Nights' },
    bestSeason: { es: 'Marzo – Noviembre', en: 'March – November' },
    difficulty: { es: 'Suave', en: 'Easy' },
    visaBadge: { es: 'Espacio Schengen', en: 'Schengen Zone' },
    priceUsd: 1680,
    privatePriceUsd: 2290,
    originalPriceUsd: 1850,
    promoBadge: { es: 'Tren AVE Incluido', en: 'High-Speed Rail' },
    rating: 4.97,
    reviewsCount: 245,
    heroImage: BRISA_MEDIA.espana,
    gallery: [BRISA_MEDIA.espana, BRISA_MEDIA.paris],
    highlights: {
      es: ['Billetes en tren rápido AVE Madrid–Barcelona y TGV Barcelona–París', 'Hoteles céntricos 4★ con desayuno europeo diario', 'Crucero luminoso por el río Sena y acceso Sagrada Familia / Barrio Gótico'],
      en: ['AVE & TGV high-speed train tickets connecting all 3 cities', 'Central 4-star European stays with daily breakfast', 'Seine river cruise plus Gothic Quarter & Gaudi highlights']
    },
    stops: ['Madrid', 'Barcelona', 'París', 'Río Sena'],
    itinerary: [
      { badge: { es: 'Días 1–3', en: 'Days 1–3' }, title: { es: 'Madrid vibrante', en: 'Vibrant Madrid' }, description: { es: 'Gran Vía, Parque del Retiro y ruta de mercados gastronómicos.', en: 'Gran Via, Retiro Park and lively San Miguel tapas tasting.' } },
      { badge: { es: 'Días 4–5', en: 'Days 4–5' }, title: { es: 'Barcelona mediterránea', en: 'Mediterranean Barcelona' }, description: { es: 'Arquitectura modernista, Passeig de Gràcia y brisa frente al mar.', en: 'Gaudi architecture, vibrant boulevards and Barceloneta sea breeze.' } },
      { badge: { es: 'Días 6–8', en: 'Days 6–8' }, title: { es: 'París de película', en: 'Parisian Finale' }, description: { es: 'Torre Eiffel al atardecer, Montmartre y crucero por el Sena.', en: 'Eiffel Tower sunset vistas, Montmartre cafés and Seine cruise.' } }
    ],
    included: {
      es: ['7 noches hoteles céntricos 4★', 'Trenes rápidos AVE + TGV incluidos', 'Tours guiados bilingües y traslados'],
      en: ['7 nights central 4★ hotels', 'AVE & TGV high-speed trains', 'Bilingual guided tours & transfers']
    },
    notIncluded: {
      es: ['Vuelo intercontinental (lo cotizamos a tarifa neta)'],
      en: ['Long-haul airfare (optional agency airfare)']
    }
  },
  {
    id: 'br-int-06',
    slug: 'tokio-kioto-monte-fuji-japon-9-dias',
    code: 'BR-JP-09',
    scope: 'internacional',
    countryCode: 'JP',
    countryName: { es: 'Japón · Asia', en: 'Japan · Asia' },
    airportCode: 'HND',
    flightTime: { es: 'Llegada Tokio / Salida Osaka', en: 'Arrive Tokyo / Depart Osaka' },
    styleTags: ['europa-asia', 'cultura', 'naturaleza'],
    title: {
      es: 'Japón Esencial: Tokio Neón & Calma Milenaria en Kioto y Nara (9 Días)',
      en: 'Essential Japan: Vibrant Tokyo, Serene Kyoto & Nara (9 Days)'
    },
    shortTitle: { es: 'Tokio & Kioto Japón (9D)', en: 'Tokyo & Kyoto Japan (9D)' },
    tagline: {
      es: 'Santuarios dorados, bosques de bambú, alta cocina omakase y trenes bala Shinkansen a 320 km/h.',
      en: 'Golden shrines, quiet bamboo groves, street ramen and 320 km/h Shinkansen bullet trains.'
    },
    durationDays: 9,
    durationLabel: { es: '9 Días / 8 Noches', en: '9 Days / 8 Nights' },
    bestSeason: { es: 'Marzo – Noviembre', en: 'March – November' },
    difficulty: { es: 'Suave', en: 'Easy' },
    visaBadge: { es: 'Tren Bala Incluido', en: 'Shinkansen Included' },
    priceUsd: 2490,
    privatePriceUsd: 3390,
    rating: 4.99,
    reviewsCount: 158,
    heroImage: BRISA_MEDIA.japon,
    gallery: [BRISA_MEDIA.japon, BRISA_MEDIA.paris],
    highlights: {
      es: ['Pases Shinkansen Tokio–Kioto + asistente bilingüe en llegada', 'Visita al Pabellón Dorado Kinkaku-ji, Fushimi Inari y ciervos de Nara', 'Excursión panorámica al entorno del Monte Fuji y Shibuya'],
      en: ['Shinkansen bullet train passes + airport meet & greet', 'Kyoto Golden Pavilion, Fushimi Inari gates & Nara park', 'Mt. Fuji scenic lake view & Tokyo vibrant districts']
    },
    stops: ['Tokio', 'Monte Fuji', 'Kioto', 'Nara'],
    itinerary: [
      { badge: { es: 'Días 1–4', en: 'Days 1–4' }, title: { es: 'Tokio tradicional y moderna', en: 'Traditional & Modern Tokyo' }, description: { es: 'Asakusa, Shibuya, mercados culinarios y vista del Monte Fuji.', en: 'Sensoji Temple, Shibuya crossing, food alleys and Mt. Fuji outlook.' } },
      { badge: { es: 'Días 5–9', en: 'Days 5–9' }, title: { es: 'Kioto en tren bala & Nara', en: 'Kyoto by Bullet Train & Nara' }, description: { es: 'Geishas en Gion, bosque de bambú Arashiyama y ciervos sagrados.', en: 'Historic Gion streets, Arashiyama bamboo trail and Nara shrines.' } }
    ],
    included: {
      es: ['8 noches hoteles boutique 4★ en Tokio y Kioto', 'Billetes tren bala Shinkansen', 'Excursiones guiadas ES/EN'],
      en: ['8 nights 4★ central hotels', 'Shinkansen bullet train tickets', 'Bilingual ES/EN guided days']
    },
    notIncluded: {
      es: ['Boletos aéreos internacionales'],
      en: ['International flights']
    }
  }
];
