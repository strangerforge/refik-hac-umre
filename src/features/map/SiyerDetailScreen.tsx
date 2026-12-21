import React, { useState } from 'react';
import { Heart, MapPin, Navigation, Crosshair } from 'lucide-react';
import { Geolocation } from '@capacitor/geolocation';
import { useApp } from '../../context/AppContext';
import { useTranslation } from '../../i18n';
import { SIYER_PLACES } from '../../data/siyerPlaces';
import {
  calculateDistanceAndBearing,
  formatDistance,
  bearingToCompass,
  buildGoogleMapsDirectionsUrl,
} from '../../data/mapData';
import { AudioBar } from '../../components/AudioBar';
import { SacredPlaceArt } from '../../components/SacredPlaceArt';

export function SiyerDetailScreen({ id }: { id: string }) {
  const { isFavorite, toggleFavorite, settings, liveMetrics } = useApp();
  const { lang, t } = useTranslation();
  const [userPos, setUserPos] = useState<{ lat: number; lng: number } | null>(null);
  const [locMsg, setLocMsg] = useState('');

  const place = SIYER_PLACES.find((p) => p.id === id) ?? SIYER_PLACES[0];
  const title = lang === 'tr' ? place.nameTr : place.nameEn;
  const fav = isFavorite(place.id);
  const activeSarRate =
    settings.manualSarRate > 0 ? settings.manualSarRate : liveMetrics.sarToTry;
  const approxTry =
    place.estimatedTaxiSarMid && activeSarRate > 0
      ? Math.round(place.estimatedTaxiSarMid * activeSarRate)
      : null;

  const distInfo = userPos
    ? calculateDistanceAndBearing(userPos, { lat: place.lat, lng: place.lng })
    : null;

  const handleMeasureDistance = async () => {
    try {
      const pos = await Geolocation.getCurrentPosition({ enableHighAccuracy: true, timeout: 8000 });
      setUserPos({ lat: pos.coords.latitude, lng: pos.coords.longitude });
      setLocMsg('');
    } catch {
      setLocMsg(
        lang === 'tr'
          ? 'Konum alınamadı; yine de Google Haritalar ile yol tarifi açabilirsiniz.'
          : 'Location unavailable; you can still open directions in Google Maps.'
      );
    }
  };

  const fullText = `${title}. ${place.topics
    .map((tp) => `${lang === 'tr' ? tp.headingTr : tp.headingEn}. ${lang === 'tr' ? tp.bodyTr : tp.bodyEn}`)
    .join(' ')}`;

  return (
    <div className="space-y-4">
      <div className="refik-navy-card space-y-3 p-4">
        <SacredPlaceArt variant={place.artVariant} className="h-32 w-full" />
        <div className="flex items-start justify-between gap-2">
          <div>
            <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-[10px] font-bold uppercase text-[var(--accent-gold)]">
              {place.region}
            </span>
            <h2 className="mt-1.5 font-serif-title text-xl font-bold text-[var(--accent-gold)]">
              {title}
            </h2>
            <p className="mt-1 text-xs opacity-85">
              {lang === 'tr' ? place.shortTr : place.shortEn}
            </p>
          </div>
          <button
            type="button"
            onClick={() => toggleFavorite(place.id)}
            aria-label={t('favorites')}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10"
          >
            <Heart className={`h-5 w-5 ${fav ? 'fill-[var(--danger)] text-[var(--danger)]' : ''}`} />
          </button>
        </div>

        <div className="mt-3">
          <AudioBar
            label={lang === 'tr' ? 'Anlatımı Dinle' : 'Listen to Story'}
            text={fullText}
            speechLang={lang === 'tr' ? 'tr-TR' : 'en-US'}
          />
        </div>
      </div>

      {/* Table of Contents ("Bu yazıdaki konular") */}
      <section className="refik-card p-3.5">
        <h3 className="mb-2 text-xs font-bold uppercase tracking-wider text-[var(--accent-gold)]">
          {lang === 'tr' ? 'Bu Yazıdaki Konular' : 'Topics in This Guide'}
        </h3>
        <ul className="space-y-1.5 text-xs">
          {place.topics.map((tp, idx) => (
            <li key={idx} className="font-semibold">
              {idx + 1}. {lang === 'tr' ? tp.headingTr : tp.headingEn}
            </li>
          ))}
        </ul>
      </section>

      {/* Sections with per-section audio */}
      {place.topics.map((tp, idx) => (
        <section key={idx} className="refik-card space-y-2 p-4">
          <h3 className="text-sm font-bold text-[var(--accent-gold)]">
            {idx + 1}. {lang === 'tr' ? tp.headingTr : tp.headingEn}
          </h3>
          <p className="text-xs leading-relaxed">
            {lang === 'tr' ? tp.bodyTr : tp.bodyEn}
          </p>
          <AudioBar
            label={lang === 'tr' ? 'Bu Bölümü Dinle' : 'Listen Section'}
            text={lang === 'tr' ? tp.bodyTr : tp.bodyEn}
            speechLang={lang === 'tr' ? 'tr-TR' : 'en-US'}
          />
        </section>
      ))}

      {/* Transport & Estimated Taxi Fare Card */}
      <section className="refik-card space-y-1.5 p-3.5 text-xs">
        <div className="flex items-center justify-between gap-2">
          <span className="font-bold text-[var(--accent-gold-text)]">
            {lang === 'tr' ? '🚕 Tahmini Taksi & Ulaşım' : '🚕 Est. Taxi & Transport'}
          </span>
          <span className="rounded-full bg-[var(--accent-gold-soft)] px-2.5 py-0.5 text-[11px] font-bold">
            {place.estimatedTaxiSar}
            {approxTry ? ` (≈ ${approxTry.toLocaleString('tr-TR')} TL)` : ''}
          </span>
        </div>
        <p className="leading-relaxed text-[var(--text-secondary)]">
          {lang === 'tr' ? place.transportTipTr : place.transportTipEn}
        </p>
      </section>

      <section className="refik-card space-y-2.5 p-3.5 text-xs">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-1 text-[var(--text-secondary)]">
            <MapPin className="h-3.5 w-3.5 text-[var(--accent-gold)]" />
            {place.lat.toFixed(4)}, {place.lng.toFixed(4)}
          </span>
          <span className="text-[11px] font-semibold text-[var(--accent-gold-text)]">
            {t('source')}: {place.source}
          </span>
        </div>

        {distInfo && (
          <p className="font-bold text-[var(--accent-gold-text)]">
            {lang === 'tr' ? 'Tahmini Mesafe:' : 'Est. Distance:'} {formatDistance(distInfo.meters, lang)} ·{' '}
            {Math.round(distInfo.bearingDeg)}° ({bearingToCompass(distInfo.bearingDeg, lang)})
          </p>
        )}
        {locMsg && <p className="text-[11px] text-[var(--text-secondary)]">{locMsg}</p>}

        <div className="flex gap-2">
          <a
            href={buildGoogleMapsDirectionsUrl(
              place.lat,
              place.lng,
              (distInfo?.meters ?? 5000) > 2500 ? 'driving' : 'walking'
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="refik-gold-btn flex flex-1 items-center justify-center gap-1.5 py-2.5 text-xs no-underline"
          >
            <Navigation className="h-3.5 w-3.5" />
            <span>{lang === 'tr' ? 'Oraya Git (Google Haritalar)' : 'Directions (Google Maps)'}</span>
          </a>
          <button
            type="button"
            onClick={() => void handleMeasureDistance()}
            className="refik-navy-btn flex items-center gap-1 px-3 py-2.5 text-xs"
          >
            <Crosshair className="h-3.5 w-3.5 text-[var(--accent-gold)]" />
            <span>{lang === 'tr' ? 'Mesafe' : 'Distance'}</span>
          </button>
        </div>
      </section>
    </div>
  );
}
