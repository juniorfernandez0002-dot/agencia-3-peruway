function resolveMedia(subdir: 'peru' | 'intl', filename: string): string {
  if (
    typeof window !== 'undefined' &&
    window.location.protocol === 'file:' &&
    typeof document !== 'undefined' &&
    Boolean(document.querySelector('script[src*="./dist/assets/app.bundle.js"]'))
  ) {
    return `./public/images/${subdir}/${filename}`;
  }
  return `./images/${subdir}/${filename}`;
}

export const BRISA_MEDIA = {
  // National Peru
  machuPicchu: resolveMedia('peru', 'machu-picchu-classic.jpg'),
  machuPicchuMist: resolveMedia('peru', 'machu-picchu-mist.jpg'),
  vinicunca: resolveMedia('peru', 'vinicunca.jpg'),
  huacachina: resolveMedia('peru', 'huacachina.jpg'),
  paracasPlaya: resolveMedia('peru', 'playa-roja-paracas.jpg'),
  tambopata: resolveMedia('peru', 'tambopata-macaws.jpg'),
  lagoSandoval: resolveMedia('peru', 'lago-sandoval.jpg'),
  mirafloresLima: resolveMedia('peru', 'miraflores-costa.jpg'),
  cevicheLima: resolveMedia('peru', 'ceviche-peru.jpg'),
  arequipa: resolveMedia('peru', 'arequipa-catalina.jpg'),
  titicaca: resolveMedia('peru', 'titicaca-uros.jpg'),
  cuscoPlaza: resolveMedia('peru', 'cusco-plaza.jpg'),
  moray: resolveMedia('peru', 'moray-andenes.jpg'),

  // International Global
  cartagena: resolveMedia('intl', 'cartagena-colombia.jpg'),
  rivieraMaya: resolveMedia('intl', 'riviera-maya-mexico.jpg'),
  puntaCana: resolveMedia('intl', 'punta-cana-caribe.jpg'),
  rioJaneiro: resolveMedia('intl', 'rio-janeiro-brasil.jpg'),
  patagonia: resolveMedia('intl', 'patagonia-bariloche.jpg'),
  espana: resolveMedia('intl', 'madrid-barcelona-espana.jpg'),
  japon: resolveMedia('intl', 'tokio-kioto-japon.jpg'),
  paris: resolveMedia('intl', 'paris-torre-europa.jpg')
} as const;
