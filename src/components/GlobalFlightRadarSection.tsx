import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { ArrowRight, Compass, Globe, Maximize2, Plane, ShieldCheck, Sun } from 'lucide-react';
import { WORLD_REGIONS } from '../data/destinationsData';
import { useBrisa } from '../context/BrisaContext';

const LIMA_COORDS: [number, number] = [-12.0464, -77.0428];

/** Generates smooth curved coordinates between Lima and destination */
function buildFlightArcPoints(
  from: [number, number],
  to: [number, number],
  steps = 28
): [number, number][] {
  const pts: [number, number][] = [];
  const dLat = to[0] - from[0];
  const dLng = to[1] - from[1];
  const dist = Math.hypot(dLat, dLng);
  const arcLift = Math.min(18, dist * 0.2);

  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const lat = from[0] + dLat * t + Math.sin(t * Math.PI) * arcLift;
    const lng = from[1] + dLng * t;
    pts.push([lat, lng]);
  }
  return pts;
}

export const GlobalFlightRadarSection: React.FC = () => {
  const { lang, t, formatPrice } = useBrisa();
  const [selectedId, setSelectedId] = useState<string>('cartagena');

  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const layersRef = useRef<L.LayerGroup | null>(null);

  const activeRegion =
    WORLD_REGIONS.find((r) => r.id === selectedId) ?? WORLD_REGIONS[2];

  const getQueryFilterForRegion = (id: string, scope: 'nacional' | 'internacional') => {
    const mapQuery: Record<string, string> = {
      'peru-andes': 'Cusco',
      'peru-costa': 'Paracas',
      cartagena: 'Cartagena',
      'riviera-maya': 'Riviera Maya',
      'punta-cana': 'Punta Cana',
      'espana-europa': 'Europa',
      'tokio-kioto': 'Japón',
      patagonia: ''
    };
    const q = mapQuery[id];
    return q ? `/catalogo?scope=${scope}&q=${encodeURIComponent(q)}` : `/catalogo?scope=${scope}`;
  };

  // Initialize Leaflet Real World Map once
  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;

    const map = L.map(mapContainerRef.current, {
      center: [12, -32],
      zoom: 2,
      minZoom: 2,
      maxZoom: 10,
      scrollWheelZoom: false,
      attributionControl: false,
      worldCopyJump: true
    });

    L.tileLayer(
      'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}',
      {
        maxZoom: 18
      }
    ).addTo(map);

    const group = L.layerGroup().addTo(map);
    mapRef.current = map;
    layersRef.current = group;

    return () => {
      map.remove();
      mapRef.current = null;
      layersRef.current = null;
    };
  }, []);

  // Re-render routes + markers cleanly whenever active destination changes
  useEffect(() => {
    const group = layersRef.current;
    const map = mapRef.current;
    if (!group || !map) return;

    group.clearLayers();

    // Flight arcs from Lima to every world region
    WORLD_REGIONS.forEach((region) => {
      const isSelected = region.id === activeRegion.id;
      const pts = buildFlightArcPoints(LIMA_COORDS, [region.lat, region.lng]);
      L.polyline(pts, {
        color: isSelected ? (region.scope === 'nacional' ? '#0D9488' : '#F97316') : '#0F172A',
        weight: isSelected ? 3 : 1.5,
        opacity: isSelected ? 0.92 : 0.25,
        dashArray: isSelected ? undefined : '5 6'
      }).addTo(group);
    });

    // Lima Origin Pin
    const limaIcon = L.divIcon({
      className: 'brisa-map-marker',
      iconSize: [52, 24],
      iconAnchor: [26, 12],
      html: `<div style="background:#0F172A;color:#FFFFFF;font-family:'Sora',sans-serif;font-weight:800;font-size:10px;padding:3px 8px;border-radius:999px;border:2px solid #FFFFFF;box-shadow:0 3px 10px rgba(15,23,42,0.3);display:inline-flex;align-items:center;gap:4px;">LIM</div>`
    });
    L.marker(LIMA_COORDS, { icon: limaIcon, zIndexOffset: 200 }).addTo(group);

    // Destination Interactive Markers
    WORLD_REGIONS.forEach((region) => {
      const isSelected = region.id === activeRegion.id;
      const bg = isSelected
        ? region.scope === 'nacional'
          ? '#0D9488'
          : '#F97316'
        : '#FFFFFF';
      const fg = isSelected ? '#FFFFFF' : '#0F172A';
      const border = region.scope === 'nacional' ? '#0D9488' : '#F97316';

      const pinIcon = L.divIcon({
        className: 'brisa-map-marker',
        iconSize: [56, 26],
        iconAnchor: [28, 13],
        html: `<button type="button" style="background:${bg};color:${fg};font-family:'Sora',sans-serif;font-weight:800;font-size:10px;padding:3px 8px;border-radius:999px;border:2px solid ${
          isSelected ? '#FFFFFF' : border
        };box-shadow:0 3px 10px rgba(15,23,42,0.22);cursor:pointer;white-space:nowrap;">${
          region.code
        }</button>`
      });

      const marker = L.marker([region.lat, region.lng], {
        icon: pinIcon,
        zIndexOffset: isSelected ? 500 : 100
      });
      marker.on('click', () => {
        setSelectedId(region.id);
      });
      marker.addTo(group);
    });
  }, [activeRegion]);

  const handleSelectRegion = (regionId: string, zoomFly = true) => {
    setSelectedId(regionId);
    const target = WORLD_REGIONS.find((r) => r.id === regionId);
    if (zoomFly && target && mapRef.current) {
      mapRef.current.flyTo([target.lat, target.lng], Math.min(4, target.zoom), {
        duration: 0.9
      });
    }
  };

  const handleResetWorldView = () => {
    mapRef.current?.flyTo([12, -32], 2, { duration: 0.8 });
  };

  return (
    <section id="brisa-radar-section" className="py-14 sm:py-20 bg-[#F4F8FA]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 sm:mb-10">
          <div className="max-w-2xl">
            <span className="eyebrow-brisa text-[#0D9488]">{t.worldMap.eyebrow}</span>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0F172A] mt-2">
              {t.worldMap.title}
            </h2>
          </div>
          <p className="text-sm text-[#475569] max-w-md">{t.worldMap.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Interactive Real Leaflet World Map */}
          <div className="lg:col-span-7 bg-white rounded-3xl border border-[#0F172A]/10 p-4 sm:p-5 shadow-xs flex flex-col justify-between">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#0F172A]/8">
              <div className="inline-flex items-center gap-2 text-xs font-extrabold text-[#0F172A]">
                <span className="w-2.5 h-2.5 rounded-full bg-[#0F172A]" />
                <span>{t.worldMap.fromLima}</span>
              </div>
              <div className="flex items-center gap-3 text-[11px] font-bold text-[#475569]">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#0D9488]" />
                  {lang === 'es' ? 'Perú Nacional' : 'Peru Domestic'}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#F97316]" />
                  {lang === 'es' ? 'Internacional' : 'International'}
                </span>
                <button
                  type="button"
                  onClick={handleResetWorldView}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#F8FAFC] border border-[#0F172A]/12 text-[#0F172A] hover:bg-[#0F172A] hover:text-white transition-colors cursor-pointer"
                >
                  <Maximize2 className="w-3 h-3" />
                  <span>{lang === 'es' ? 'Vista Global' : 'World View'}</span>
                </button>
              </div>
            </div>

            {/* Real Slippy Map Canvas */}
            <div className="relative w-full h-[320px] sm:h-[380px] my-3 rounded-2xl overflow-hidden border border-[#0F172A]/10 bg-[#DCEFF4]">
              <div ref={mapContainerRef} className="w-full h-full z-0" />
            </div>

            {/* Region Quick-Jump Buttons */}
            <div className="flex flex-wrap gap-1.5 pt-2">
              {WORLD_REGIONS.map((region) => {
                const active = region.id === activeRegion.id;
                return (
                  <button
                    key={region.id}
                    type="button"
                    onClick={() => handleSelectRegion(region.id, true)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#0F172A] text-white'
                        : 'bg-[#F8FAFC] border border-[#0F172A]/10 text-[#0F172A] hover:bg-[#ECFEFF]'
                    }`}
                  >
                    <span>{region.code}</span>
                    <span className="opacity-80 font-semibold hidden sm:inline">
                      · {region.name[lang].split('&')[0].trim()}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Selected Hub Card (Monochromatic Disciplined Icon Colors — ZERO rainbow labels!) */}
          <div className="lg:col-span-5 bg-white rounded-3xl border border-[#0F172A]/10 overflow-hidden shadow-xs flex flex-col">
            <div className="relative h-56 sm:h-64 overflow-hidden bg-[#0F172A]">
              <img
                src={activeRegion.heroImage}
                alt={activeRegion.name[lang]}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/85 via-transparent to-transparent" />
              <div className="absolute top-4 left-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/95 text-[#0F172A] text-xs font-extrabold uppercase tracking-wider shadow-xs">
                  {activeRegion.scope === 'nacional' ? (
                    <Compass className="w-3.5 h-3.5 text-[#0D9488]" />
                  ) : (
                    <Globe className="w-3.5 h-3.5 text-[#0D9488]" />
                  )}
                  {activeRegion.country[lang]}
                </span>
              </div>
              <div className="absolute bottom-4 left-5 right-5 text-white">
                <span className="text-xs font-bold uppercase tracking-widest text-white/80">
                  LIM -&gt; {activeRegion.code}
                </span>
                <h3 className="font-display text-2xl font-extrabold leading-tight mt-0.5">
                  {activeRegion.name[lang]}
                </h3>
              </div>
            </div>

            <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-5">
              <p className="text-sm text-[#475569] leading-relaxed">{activeRegion.summary[lang]}</p>

              {/* Consistent Monochromatic Metadata Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-3.5 rounded-2xl bg-[#F8FAFC] border border-[#0F172A]/10">
                  <span className="flex items-center gap-1.5 font-extrabold uppercase tracking-wider text-[10px] text-[#0D9488]">
                    <Plane className="w-3.5 h-3.5" />
                    {t.worldMap.flightDuration}
                  </span>
                  <span className="block font-bold text-[#0F172A] mt-1">
                    {activeRegion.flightFromLima[lang]}
                  </span>
                </div>

                <div className="p-3.5 rounded-2xl bg-[#F8FAFC] border border-[#0F172A]/10">
                  <span className="flex items-center gap-1.5 font-extrabold uppercase tracking-wider text-[10px] text-[#0D9488]">
                    <Sun className="w-3.5 h-3.5" />
                    {lang === 'es' ? 'Clima promedio' : 'Typical weather'}
                  </span>
                  <span className="block font-bold text-[#0F172A] mt-1">
                    {activeRegion.climate[lang]}
                  </span>
                </div>

                <div className="sm:col-span-2 p-3.5 rounded-2xl bg-[#F8FAFC] border border-[#0F172A]/10 flex items-center justify-between gap-2">
                  <div>
                    <span className="flex items-center gap-1.5 font-extrabold uppercase tracking-wider text-[10px] text-[#0D9488]">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      {t.worldMap.visaInfo}
                    </span>
                    <span className="block font-bold text-[#0F172A] mt-0.5">
                      {activeRegion.visaNote[lang]}
                    </span>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="block text-[10px] font-bold uppercase text-[#475569]">
                      {t.explorer.fromLabel}
                    </span>
                    <span className="num-tabular font-display text-lg font-extrabold text-[#0F172A]">
                      {formatPrice(activeRegion.samplePriceUsd)}
                    </span>
                  </div>
                </div>
              </div>

              <Link
                to={getQueryFilterForRegion(activeRegion.id, activeRegion.scope)}
                className="w-full py-3.5 px-5 rounded-2xl bg-[#0F172A] hover:bg-[#0D9488] text-white font-bold text-sm flex items-center justify-center gap-2 transition-colors"
              >
                <span>{t.worldMap.exploreRegion}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
