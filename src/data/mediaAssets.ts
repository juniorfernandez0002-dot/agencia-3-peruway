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
  machuPicchu: resolveMedia('peru', 'machu-picchu-classic.webp'),
  machuPicchuMist: resolveMedia('peru', 'machu-picchu-mist.webp'),
  vinicunca: resolveMedia('peru', 'vinicunca.webp'),
  huacachina: resolveMedia('peru', 'huacachina.webp'),
  paracasPlaya: resolveMedia('peru', 'playa-roja-paracas.webp'),
  tambopata: resolveMedia('peru', 'tambopata-macaws.webp'),
  lagoSandoval: resolveMedia('peru', 'lago-sandoval.webp'),
  mirafloresLima: resolveMedia('peru', 'miraflores-costa.webp'),
  cevicheLima: resolveMedia('peru', 'ceviche-peru.webp'),
  arequipa: resolveMedia('peru', 'arequipa-catalina.webp'),
  titicaca: resolveMedia('peru', 'titicaca-uros.webp'),
  cuscoPlaza: resolveMedia('peru', 'cusco-plaza.webp'),
  moray: resolveMedia('peru', 'moray-andenes.webp'),

  // International Global
  cartagena: resolveMedia('intl', 'cartagena-colombia.webp'),
  rivieraMaya: resolveMedia('intl', 'riviera-maya-mexico.webp'),
  puntaCana: resolveMedia('intl', 'punta-cana-caribe.webp'),
  rioJaneiro: resolveMedia('intl', 'rio-janeiro-brasil.webp'),
  patagonia: resolveMedia('intl', 'patagonia-bariloche.webp'),
  espana: resolveMedia('intl', 'madrid-barcelona-espana.webp'),
  japon: resolveMedia('intl', 'tokio-kioto-japon.webp'),
  paris: resolveMedia('intl', 'paris-torre-europa.webp')
} as const;
