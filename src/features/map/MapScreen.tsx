import React, { useMemo, useState } from 'react';
import {
  MapPin,
  Navigation,
  Camera,
  Crosshair,
  ExternalLink,
  ZoomIn,
  ZoomOut,
  ChevronRight,
} from 'lucide-react';
import { Geolocation } from '@capacitor/geolocation';
import { useApp } from '../../context/AppContext';
import { useTranslation } from '../../i18n';
import { MAP_POIS, type PoiCategory } from '../../data/mapData';
import { SIYER_PLACES } from '../../data/siyerPlaces';
import { storage } from '../../services/storage';
import type { FamilyPin } from '../../types/app';

const FILTER_CHIPS: Array<{ id: 'all' | PoiCategory; tr: string; en: string; color: string }> = [
  { id: 'all', tr: 'Tümü', en: 'All', color: '#0F1D3A' },
  { id: 'kapilar', tr: 'Kapılar', en: 'Gates', color: '#D4A238' },
  { id: 'kadin_wc', tr: 'Kadın WC', en: 'Women WC', color: '#BE185D' },
  { id: 'abdest', tr: 'Abdest', en: 'Wudu', color: '#0284C7' },
  { id: 'zemzem', tr: 'Zemzem', en: 'Zamzam', color: '#0D9488' },
  { id: 'saglik', tr: 'Sağlık', en: 'Medical', color: '#DC2626' },
  { id: 'otobus', tr: 'Otobüs', en: 'Bus', color: '#2563EB' },
  { id: 'market_yemek', tr: 'Market/Yemek', en: 'Food/Shop', color: '#92400E' },
  { id: 'otopark', tr: 'Otopark', en: 'Parking', color: '#6D28D9' },
];

export function MapScreen() {
  const { navigate } = useApp();
  const { lang } = useTranslation();
  const [tab, setTab] = useState<'mekke' | 'medine' | 'siyer'>('mekke');
  const [cat, setCat] = useState<'all' | PoiCategory>('all');
  const [zoom, setZoom] = useState(1);
  const [selectedPoiId, setSelectedPoiId] = useState<string | null>(null);
  const [userPos, setUserPos] = useState<{ lat: number; lng: number } | null>(null);
  const [gpsNotice, setGpsNotice] = useState('');
  const familyPins = useMemo(() => storage.get<FamilyPin[]>('family_pins', []), []);

  const visiblePois = useMemo(() => {
    if (tab === 'siyer') return [];
    return MAP_POIS.filter((p) => p.city === tab && (cat === 'all' || p.category === cat));
  }, [tab, cat]);

  const bounds = useMemo(() => {
    if (tab === 'mekke') return { minLat: 21.417, maxLat: 21.428, minLng: 39.820, maxLng: 39.830 };
    if (tab === 'medine') return { minLat: 24.464, maxLat: 24.473, minLng: 39.606, maxLng: 39.616 };
    return { minLat: 21.1, maxLat: 25.9, minLng: 38.6, maxLng: 40.6 };
  }, [tab]);

  const project = (lat: number, lng: number) => {
    const x = ((lng - bounds.minLng) / (bounds.maxLng - bounds.minLng)) * 280 + 20;
    const y = (1 - (lat - bounds.minLat) / (bounds.maxLat - bounds.minLat)) * 180 + 20;
    return { x: Math.max(12, Math.min(308, x)), y: Math.max(12, Math.min(208, y)) };
  };

  const handleFindMe = async () => {
    try {
      const pos = await Geolocation.getCurrentPosition({ enableHighAccuracy: true, timeout: 8000 });
      setUserPos({ lat: pos.coords.latitude, lng: pos.coords.longitude });
      setGpsNotice(lang === 'tr' ? 'Konumunuz haritada işaretlendi.' : 'Your location is pinned.');
    } catch {
      setGpsNotice(
        lang === 'tr'
          ? 'GPS kapalı veya izin yok — çevrimdışı haritayı özgürce inceleyebilirsiniz.'
          : 'GPS unavailable — offline vector map remains fully usable.'
      );
    }
  };

  const selectedPoi = visiblePois.find((p) => p.id === selectedPoiId) ?? visiblePois[0] ?? null;

  return (
    <div className="space-y-3">
      {/* Quick Actions: Hotel Finder & Gate/Locker Saver */}
      <div className="grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={() => navigate('hotel_finder')}
          className="refik-gold-btn flex items-center justify-center gap-1.5 py-2.5 text-xs"
        >
          <Navigation className="h-4 w-4" />
          <span>{lang === 'tr' ? 'Beni Otele Götür' : 'Take Me to Hotel'}</span>
        </button>
        <button
          type="button"
          onClick={() => navigate('spot_recorder')}
          className="refik-navy-btn flex items-center justify-center gap-1.5 py-2.5 text-xs"
        >
          <Camera className="h-4 w-4 text-[var(--accent-gold)]" />
          <span>{lang === 'tr' ? 'Kapı / Dolap Kaydet' : 'Save Gate / Locker'}</span>
        </button>
      </div>

      {/* Mode Switch: Mekke | Medine | 47 Siyer */}
      <div className="grid grid-cols-3 rounded-2xl bg-[var(--bg-elevated)] p-1 text-xs font-bold">
        {[
          { id: 'mekke' as const, tr: 'Mekke (Harem)', en: 'Mecca' },
          { id: 'medine' as const, tr: 'Medine (Nebevî)', en: 'Medina' },
          { id: 'siyer' as const, tr: '47 Siyer Mekânı', en: '47 Siyer Sites' },
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              setTab(item.id);
              setSelectedPoiId(null);
            }}
            className={`rounded-xl py-2 ${
              tab === item.id ? 'bg-[var(--bg-navy)] text-[var(--accent-gold)]' : ''
            }`}
          >
            {item[lang]}
          </button>
        ))}
      </div>

      {/* Category Filter Chips for Mekke / Medine */}
      {tab !== 'siyer' && (
        <div className="flex gap-1.5 overflow-x-auto pb-1 text-xs">
          {FILTER_CHIPS.map((chip) => (
            <button
              key={chip.id}
              type="button"
              onClick={() => setCat(chip.id)}
              className={`shrink-0 rounded-full px-3 py-1 font-bold ${
                cat === chip.id
                  ? 'bg-[var(--accent-gold)] text-[#0F1D3A]'
                  : 'refik-card'
              }`}
            >
              {chip[lang]}
            </button>
          ))}
        </div>
      )}

      {/* Offline Coordinate Vector Map Canvas */}
      <section className="refik-card relative overflow-hidden p-2">
        <div className="mb-1.5 flex items-center justify-between px-1 text-[11px]">
          <span className="font-bold text-[var(--accent-gold)]">
            {lang === 'tr' ? 'Çevrimdışı Vektör Harita' : 'Offline Vector Map'}
          </span>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(0.8, Number((z - 0.25).toFixed(2))))}
              aria-label="Uzaklaştır"
              className="rounded-lg bg-[var(--bg-elevated)] p-1"
            >
              <ZoomOut className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(2.2, Number((z + 0.25).toFixed(2))))}
              aria-label="Yakınlaştır"
              className="rounded-lg bg-[var(--bg-elevated)] p-1"
            >
              <ZoomIn className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={handleFindMe}
              className="flex items-center gap-1 rounded-lg bg-[var(--bg-navy)] px-2 py-1 text-[10px] font-bold text-[var(--accent-gold)]"
            >
              <Crosshair className="h-3 w-3" />
              <span>{lang === 'tr' ? 'Beni Bul' : 'Find Me'}</span>
            </button>
          </div>
        </div>

        <div className="overflow-auto rounded-xl bg-[#0F1D3A]">
          <svg
            viewBox="0 0 320 220"
            className="h-56 w-full transition-transform"
            style={{ transform: `scale(${zoom})`, transformOrigin: 'center' }}
          >
            {/* Subtle coordinate grid */}
            {[40, 80, 120, 160, 200, 240, 280].map((x) => (
              <line key={`gx-${x}`} x1={x} y1={0} x2={x} y2={220} stroke="rgba(255,255,255,0.06)" />
            ))}
            {[40, 80, 120, 160, 200].map((y) => (
              <line key={`gy-${y}`} x1={0} y1={y} x2={320} y2={y} stroke="rgba(255,255,255,0.06)" />
            ))}

            {/* Sanctuary central footprints */}
            {tab === 'mekke' && (
              <g>
                <ellipse cx="184" cy="110" rx="54" ry="44" fill="rgba(212,162,56,0.12)" stroke="#D4A238" strokeWidth="1.2" />
                <rect x="176" y="102" width="16" height="16" fill="#000" stroke="#E5B44B" strokeWidth="1.5" />
                <text x="184" y="96" textAnchor="middle" fill="#E5B44B" fontSize="8" fontWeight="bold">KÂBE</text>
              </g>
            )}
            {tab === 'medine' && (
              <g>
                <rect x="130" y="88" width="64" height="46" rx="6" fill="rgba(30,107,82,0.28)" stroke="#38A17A" strokeWidth="1.5" />
                <text x="162" y="114" textAnchor="middle" fill="#F7F3EA" fontSize="8" fontWeight="bold">MESCİD-İ NEBEVÎ</text>
              </g>
            )}

            {/* Plot POIs or 47 Siyer Pins */}
            {tab !== 'siyer'
              ? visiblePois.map((poi) => {
                  const pt = project(poi.lat, poi.lng);
                  const chip = FILTER_CHIPS.find((c) => c.id === poi.category);
                  const isSel = selectedPoi?.id === poi.id;
                  return (
                    <g
                      key={poi.id}
                      onClick={() => setSelectedPoiId(poi.id)}
                      className="cursor-pointer"
                    >
                      <circle
                        cx={pt.x}
                        cy={pt.y}
                        r={isSel ? 8 : 5.5}
                        fill={chip?.color ?? '#D4A238'}
                        stroke="#FFFFFF"
                        strokeWidth={isSel ? 2 : 1}
                      />
                      {poi.gateNo && (
                        <text x={pt.x} y={pt.y - 8} textAnchor="middle" fill="#F7F3EA" fontSize="7" fontWeight="bold">
                          {poi.gateNo}
                        </text>
                      )}
                    </g>
                  );
                })
              : SIYER_PLACES.map((sp) => {
                  const pt = project(sp.lat, sp.lng);
                  return (
                    <g
                      key={sp.id}
                      onClick={() => navigate('siyer_detail', { id: sp.id })}
                      className="cursor-pointer"
                    >
                      <circle cx={pt.x} cy={pt.y} r="4.5" fill="#E5B44B" stroke="#0F1D3A" strokeWidth="1" />
                    </g>
                  );
                })}

            {/* Imported Serverless Family Code Pins */}
            {familyPins.map((fp, idx) => {
              const pt = project(fp.lat, fp.lng);
              return (
                <g key={`fp-${idx}`}>
                  <circle cx={pt.x} cy={pt.y} r="6.5" fill="#EC4899" stroke="#FFFFFF" strokeWidth="1.5" />
                  <text x={pt.x} y={pt.y - 9} textAnchor="middle" fill="#FBCFE8" fontSize="7" fontWeight="bold">
                    {fp.code}
                  </text>
                </g>
              );
            })}

            {/* Live GPS Blue Dot */}
            {userPos && (() => {
              const pt = project(userPos.lat, userPos.lng);
              return <circle cx={pt.x} cy={pt.y} r="6" fill="#3B82F6" stroke="#FFFFFF" strokeWidth="2" />;
            })()}
          </svg>
        </div>

        {gpsNotice && <p className="mt-1.5 px-1 text-[11px] text-[var(--accent-gold)]">{gpsNotice}</p>}
      </section>

      {/* Selected POI Details or 47 Siyer Places List */}
      {tab !== 'siyer' ? (
        <div className="space-y-2">
          {selectedPoi && (
            <div className="refik-navy-card p-3.5">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="text-sm font-bold text-[var(--accent-gold)]">
                    {lang === 'tr' ? selectedPoi.nameTr : selectedPoi.nameEn}
                  </h3>
                  <p className="mt-1 text-xs opacity-90">
                    {lang === 'tr' ? selectedPoi.noteTr : selectedPoi.noteEn}
                  </p>
                </div>
                <a
                  href={`https://www.openstreetmap.org/?mlat=${selectedPoi.lat}&mlon=${selectedPoi.lng}#map=18/${selectedPoi.lat}/${selectedPoi.lng}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex shrink-0 items-center gap-1 rounded-xl bg-white/10 px-2.5 py-1.5 text-[11px] font-bold text-[var(--accent-gold)]"
                >
                  <ExternalLink className="h-3 w-3" />
                  <span>OSM</span>
                </a>
              </div>
            </div>
          )}

          {visiblePois.map((poi) => (
            <button
              key={poi.id}
              type="button"
              onClick={() => setSelectedPoiId(poi.id)}
              className={`refik-card flex w-full items-center justify-between p-3 text-left ${
                selectedPoi?.id === poi.id ? 'border-2 border-[var(--accent-gold)]' : ''
              }`}
            >
              <div className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-[var(--accent-gold)]" />
                <div>
                  <p className="text-xs font-bold">{lang === 'tr' ? poi.nameTr : poi.nameEn}</p>
                  <p className="text-[11px] text-[var(--text-secondary)]">
                    {lang === 'tr' ? poi.noteTr : poi.noteEn}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>
      ) : (
        <div className="space-y-2">
          <p className="text-xs font-bold text-[var(--accent-gold)]">
            {lang === 'tr'
              ? `Gittiğiniz Yerde Ne Yaşandı? (${SIYER_PLACES.length} Kutsal & Siyer Mekânı)`
              : `What Happened Here? (${SIYER_PLACES.length} Sacred & Siyer Sites)`}
          </p>
          {SIYER_PLACES.map((sp) => (
            <button
              key={sp.id}
              type="button"
              onClick={() => navigate('siyer_detail', { id: sp.id })}
              className="refik-card flex w-full items-center justify-between gap-2 p-3 text-left"
            >
              <div className="min-w-0">
                <span className="rounded-full bg-[var(--accent-gold-soft)] px-2 py-0.5 text-[10px] font-bold uppercase">
                  {sp.region}
                </span>
                <p className="mt-1 truncate text-sm font-bold">
                  {lang === 'tr' ? sp.nameTr : sp.nameEn}
                </p>
                <p className="line-clamp-1 text-xs text-[var(--text-secondary)]">
                  {lang === 'tr' ? sp.shortTr : sp.shortEn}
                </p>
              </div>
              <ChevronRight className="h-4 w-4 shrink-0 text-[var(--accent-gold)]" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
