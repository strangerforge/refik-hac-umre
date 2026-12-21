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
  Search,
  AlertCircle,
} from 'lucide-react';
import { Geolocation } from '@capacitor/geolocation';
import { useApp } from '../../context/AppContext';
import { useTranslation } from '../../i18n';
import {
  MAP_POIS,
  calculateDistanceAndBearing,
  formatDistance,
  bearingToCompass,
  buildGoogleMapsDirectionsUrl,
  findHaremGateInfo,
  type PoiCategory,
} from '../../data/mapData';
import { SIYER_PLACES } from '../../data/siyerPlaces';
import { SacredPlaceArt } from '../../components/SacredPlaceArt';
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
  const [searchQuery, setSearchQuery] = useState('');
  const [zoom, setZoom] = useState(1);
  const [selectedPoiId, setSelectedPoiId] = useState<string | null>(null);
  const [userPos, setUserPos] = useState<{ lat: number; lng: number } | null>(null);
  const [gpsNotice, setGpsNotice] = useState('');
  const familyPins = useMemo(() => storage.get<FamilyPin[]>('family_pins', []), []);

  const visiblePois = useMemo(() => {
    if (tab === 'siyer') return [];
    const q = searchQuery.trim().toLocaleLowerCase('tr-TR');
    return MAP_POIS.filter((p) => {
      if (p.city !== tab) return false;
      if (cat !== 'all' && p.category !== cat) return false;
      if (!q) return true;
      return `${p.gateNo ?? ''} ${p.nameTr} ${p.nameEn} ${p.noteTr} ${p.noteEn}`
        .toLocaleLowerCase('tr-TR')
        .includes(q);
    });
  }, [tab, cat, searchQuery]);

  const visibleSiyer = useMemo(() => {
    const q = searchQuery.trim().toLocaleLowerCase('tr-TR');
    if (!q) return SIYER_PLACES;
    return SIYER_PLACES.filter((sp) =>
      `${sp.region} ${sp.nameTr} ${sp.nameEn} ${sp.shortTr} ${sp.shortEn}`
        .toLocaleLowerCase('tr-TR')
        .includes(q)
    );
  }, [searchQuery]);

  const gateRangeMatch = useMemo(() => {
    if (tab !== 'mekke') return null;
    const trimmed = searchQuery.trim();
    if (!/^\d{1,3}$/.test(trimmed)) return null;
    const num = Number(trimmed);
    const info = findHaremGateInfo(num);
    return info ? { gateNo: num, info } : null;
  }, [tab, searchQuery]);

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
  const selectedPoiDistance =
    selectedPoi && userPos
      ? calculateDistanceAndBearing(userPos, { lat: selectedPoi.lat, lng: selectedPoi.lng })
      : null;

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

      {/* In-map Search Box */}
      <div className="refik-card flex items-center gap-2 px-3 py-2">
        <Search className="h-4 w-4 shrink-0 text-[var(--accent-gold-text)]" />
        <input
          type="search"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder={
            lang === 'tr'
              ? 'Kapı no, isim veya bölge ara (1–140)...'
              : 'Search gate number, name or zone (1–140)...'
          }
          className="w-full bg-transparent text-xs outline-none"
        />
      </div>

      {/* Category Filter Chips for Mekke / Medine */}
      {tab !== 'siyer' && (
        <div className="no-scrollbar flex gap-1.5 overflow-x-auto pb-1 text-xs">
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
                {/* Outer courtyard umbrellas */}
                {[94, 114, 210, 230].map((ux) => (
                  <g key={`umb-${ux}`} opacity="0.45">
                    <circle cx={ux} cy="74" r="5" fill="#E8C97A" />
                    <circle cx={ux} cy="146" r="5" fill="#E8C97A" />
                  </g>
                ))}
                {/* Main Mosque footprint */}
                <rect x="116" y="82" width="92" height="56" rx="6" fill="rgba(30,107,82,0.28)" stroke="#38A17A" strokeWidth="1.5" />
                {/* 4 corner minarets */}
                {[
                  [118, 84],
                  [206, 84],
                  [118, 136],
                  [206, 136],
                ].map(([mx, my], idx) => (
                  <circle key={`mn-${idx}`} cx={mx} cy={my} r="3" fill="#E8C97A" />
                ))}
                {/* Rawdah-i Mutahhara (between Minbar & Hujrah) */}
                <rect x="148" y="114" width="22" height="16" rx="2" fill="rgba(16,185,129,0.55)" stroke="#6EE7B7" strokeWidth="1" />
                {/* Minbar */}
                <rect x="144" y="121" width="4" height="6" rx="1" fill="#FDE68A" />
                {/* Hujrah al-Sharifah & Green Dome */}
                <circle cx="182" cy="122" r="9.5" fill="#15803D" stroke="#E8C97A" strokeWidth="1.5" />
                <circle cx="182" cy="122" r="3" fill="#E8C97A" />
                <text x="162" y="96" textAnchor="middle" fill="#F7F3EA" fontSize="7.5" fontWeight="bold">
                  MESCİD-İ NEBEVÎ
                </text>
                <text x="159" y="111" textAnchor="middle" fill="#A7F3D0" fontSize="5.5" fontWeight="bold">
                  Ravza
                </text>
                <text x="182" y="137" textAnchor="middle" fill="#FDE68A" fontSize="5.5" fontWeight="bold">
                  Yeşil Kubbe
                </text>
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
              : visibleSiyer.map((sp) => {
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

        {gpsNotice && <p className="mt-1.5 px-1 text-[11px] text-[var(--accent-gold-text)]">{gpsNotice}</p>}

        {/* Color-coded legend */}
        {tab !== 'siyer' && (
          <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 border-t border-[var(--border-subtle)] px-1 pt-2 text-[10px] font-semibold text-[var(--text-secondary)]">
            {FILTER_CHIPS.filter((c) => c.id !== 'all').map((c) => (
              <span key={`lg-${c.id}`} className="inline-flex items-center gap-1">
                <span
                  className="inline-block h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: c.color }}
                />
                {c[lang]}
              </span>
            ))}
          </div>
        )}
      </section>

      {/* Schematic Official Signage Disclaimer Banner */}
      <div
        role="note"
        className="flex items-start gap-2 rounded-xl border border-[var(--accent-gold)]/50 bg-[var(--accent-gold-soft)]/60 p-2.5 text-[11px] leading-relaxed text-[var(--text-primary)]"
      >
        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-gold-text)]" />
        <span>
          {lang === 'tr'
            ? 'Şematik yönlendirme haritasıdır; kalabalık ve geçici kapanmalarda sahadaki resmi Mescid-i Harâm / Mescid-i Nebevî tabelalarını esas alın.'
            : 'Schematic orientation map; follow official Masjid al-Haram / Nabawi signage during crowds or temporary closures.'}
        </span>
      </div>

      {/* 1-140 Harem Gate Range Instant Match */}
      {gateRangeMatch && (
        <section className="refik-navy-card space-y-2 border border-[var(--accent-gold)] p-3.5 text-xs">
          <div className="flex items-center justify-between gap-2">
            <span className="rounded-full bg-[var(--accent-gold)] px-2.5 py-0.5 text-[11px] font-extrabold text-[#0F1D3A]">
              {lang === 'tr' ? `Kapı ${gateRangeMatch.gateNo}` : `Gate ${gateRangeMatch.gateNo}`}
            </span>
            <span className="text-[11px] font-semibold text-[var(--accent-gold)]">
              {lang === 'tr'
                ? `Aralık: ${gateRangeMatch.info.min}–${gateRangeMatch.info.max}`
                : `Range: ${gateRangeMatch.info.min}–${gateRangeMatch.info.max}`}
            </span>
          </div>
          <p className="text-sm font-bold text-white">
            {lang === 'tr' ? gateRangeMatch.info.facadeTr : gateRangeMatch.info.facadeEn}
          </p>
          <p className="text-xs opacity-90">
            <strong>{lang === 'tr' ? 'En Yakın Ana Kapı:' : 'Nearest Main Gate:'}</strong>{' '}
            {lang === 'tr' ? gateRangeMatch.info.nearestMainGateTr : gateRangeMatch.info.nearestMainGateEn}
          </p>
          <p className="text-[11px] opacity-80">
            {lang === 'tr' ? gateRangeMatch.info.landmarkTr : gateRangeMatch.info.landmarkEn}
          </p>
          <a
            href={buildGoogleMapsDirectionsUrl(gateRangeMatch.info.lat, gateRangeMatch.info.lng, 'walking')}
            target="_blank"
            rel="noopener noreferrer"
            className="refik-gold-btn inline-flex items-center gap-1.5 px-3 py-1.5 text-xs no-underline"
          >
            <Navigation className="h-3.5 w-3.5" />
            <span>{lang === 'tr' ? 'Bu Cepheye Git (Google Haritalar)' : 'Navigate to Facade'}</span>
          </a>
        </section>
      )}

      {/* Selected POI Details or 47 Siyer Places List */}
      {tab !== 'siyer' ? (
        <div className="space-y-2">
          {selectedPoi && (
            <div className="refik-navy-card space-y-2.5 p-3.5">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="text-sm font-bold text-[var(--accent-gold)]">
                    {lang === 'tr' ? selectedPoi.nameTr : selectedPoi.nameEn}
                  </h3>
                  <p className="mt-1 text-xs opacity-90">
                    {lang === 'tr' ? selectedPoi.noteTr : selectedPoi.noteEn}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleFindMe}
                  className="flex shrink-0 items-center gap-1 rounded-xl bg-white/10 px-2.5 py-1.5 text-[11px] font-bold text-white"
                >
                  <Crosshair className="h-3 w-3 text-[var(--accent-gold)]" />
                  <span>{lang === 'tr' ? 'Konumum' : 'My Spot'}</span>
                </button>
              </div>

              {selectedPoiDistance && (
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-white/10 pt-2 text-xs font-bold text-[var(--accent-gold)]">
                  <span>
                    {lang === 'tr' ? 'Tahmini Mesafe:' : 'Est. Distance:'}{' '}
                    {formatDistance(selectedPoiDistance.meters, lang)}
                  </span>
                  <span>
                    {lang === 'tr' ? 'Yön Açısı:' : 'Bearing:'}{' '}
                    {Math.round(selectedPoiDistance.bearingDeg)}° ({bearingToCompass(selectedPoiDistance.bearingDeg, lang)})
                  </span>
                </div>
              )}

              <div className="flex gap-2">
                <a
                  href={buildGoogleMapsDirectionsUrl(
                    selectedPoi.lat,
                    selectedPoi.lng,
                    selectedPoi.category === 'otopark' || (selectedPoiDistance?.meters ?? 0) > 2500
                      ? 'driving'
                      : 'walking'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="refik-gold-btn flex flex-1 items-center justify-center gap-1.5 py-2 text-xs no-underline"
                >
                  <Navigation className="h-3.5 w-3.5" />
                  <span>{lang === 'tr' ? 'Oraya Git (Google Haritalar)' : 'Directions (Google Maps)'}</span>
                </a>
                <a
                  href={`https://www.openstreetmap.org/?mlat=${selectedPoi.lat}&mlon=${selectedPoi.lng}#map=18/${selectedPoi.lat}/${selectedPoi.lng}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex shrink-0 items-center gap-1 rounded-xl bg-white/10 px-3 py-2 text-[11px] font-bold text-[var(--accent-gold)] no-underline"
                >
                  <ExternalLink className="h-3 w-3" />
                  <span>OSM</span>
                </a>
              </div>
            </div>
          )}

          {visiblePois.length > 0 && (
            <p className="px-1 text-[11px] font-bold uppercase tracking-wider text-[var(--text-secondary)]">
              {lang === 'tr' ? `Gösterilen Noktalar (${visiblePois.length})` : `Shown Places (${visiblePois.length})`}
            </p>
          )}

          {visiblePois.length === 0 && (
            <p className="refik-card p-3 text-center text-xs text-[var(--text-secondary)]">
              {lang === 'tr' ? 'Aramanızla eşleşen nokta bulunamadı.' : 'No matching places found.'}
            </p>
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
              {userPos && (
                <span className="shrink-0 pl-2 text-[11px] font-bold text-[var(--accent-gold-text)]">
                  {formatDistance(
                    calculateDistanceAndBearing(userPos, { lat: poi.lat, lng: poi.lng }).meters,
                    lang
                  )}
                </span>
              )}
            </button>
          ))}
        </div>
      ) : (
        <div className="space-y-2">
          <p className="text-xs font-bold text-[var(--accent-gold-text)]">
            {lang === 'tr'
              ? `Gittiğiniz Yerde Ne Yaşandı? (${visibleSiyer.length} Kutsal & Siyer Mekânı)`
              : `What Happened Here? (${visibleSiyer.length} Sacred & Siyer Sites)`}
          </p>
          {visibleSiyer.map((sp) => (
            <button
              key={sp.id}
              type="button"
              onClick={() => navigate('siyer_detail', { id: sp.id })}
              className="refik-card flex w-full items-center justify-between gap-2.5 p-2.5 text-left"
            >
              <div className="h-14 w-20 shrink-0 overflow-hidden rounded-lg">
                <SacredPlaceArt variant={sp.artVariant} className="h-14 w-20" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="rounded-full bg-[var(--accent-gold-soft)] px-2 py-0.5 text-[10px] font-bold uppercase">
                    {sp.region}
                  </span>
                  <span className="rounded-full bg-[var(--bg-elevated)] px-2 py-0.5 text-[10px] font-semibold text-[var(--text-secondary)]">
                    🚕 {sp.estimatedTaxiSar}
                  </span>
                </div>
                <p className="mt-1 truncate text-sm font-bold">
                  {lang === 'tr' ? sp.nameTr : sp.nameEn}
                </p>
                <p className="line-clamp-1 text-xs text-[var(--text-secondary)]">
                  {lang === 'tr' ? sp.shortTr : sp.shortEn}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-1.5">
                {userPos && (
                  <span className="text-[11px] font-bold text-[var(--accent-gold-text)]">
                    {formatDistance(
                      calculateDistanceAndBearing(userPos, { lat: sp.lat, lng: sp.lng }).meters,
                      lang
                    )}
                  </span>
                )}
                <ChevronRight className="h-4 w-4 text-[var(--accent-gold)]" />
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
