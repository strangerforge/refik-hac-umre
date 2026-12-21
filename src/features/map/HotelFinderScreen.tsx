import React, { useEffect, useMemo, useState } from 'react';
import { Navigation, MapPin, Check, CheckCircle2, Bookmark } from 'lucide-react';
import { Geolocation } from '@capacitor/geolocation';
import { useApp } from '../../context/AppContext';
import { useTranslation } from '../../i18n';
import { calculateDistanceAndBearing, HOTEL_DISTRICT_PRESETS } from '../../data/mapData';
import { storage } from '../../services/storage';
import type { SavedSpot } from '../../types/app';

export function HotelFinderScreen() {
  const { settings, updateSettings } = useApp();
  const { lang } = useTranslation();
  const [hotelLabel, setHotelLabel] = useState(settings.hotelPin?.label || settings.trip.hotelName || '');
  const [city, setCity] = useState<'mekke' | 'medine'>(settings.hotelPin?.city || 'mekke');
  const [myPos, setMyPos] = useState<{ lat: number; lng: number } | null>(null);
  const [heading, setHeading] = useState(0);
  const [status, setStatus] = useState('');
  const savedSpotsWithGps = useMemo(
    () =>
      storage
        .get<SavedSpot[]>('saved_spots', [])
        .filter((s) => typeof s.lat === 'number' && typeof s.lng === 'number'),
    []
  );

  useEffect(() => {
    const handler = (e: DeviceOrientationEvent) => {
      const w = (e as DeviceOrientationEvent & { webkitCompassHeading?: number }).webkitCompassHeading;
      if (typeof w === 'number') setHeading(w);
      else if (typeof e.alpha === 'number') setHeading((360 - e.alpha) % 360);
    };
    window.addEventListener('deviceorientation', handler);
    return () => window.removeEventListener('deviceorientation', handler);
  }, []);

  const saveHotelHere = async () => {
    try {
      const pos = await Geolocation.getCurrentPosition({ enableHighAccuracy: true, timeout: 8000 });
      updateSettings({
        hotelPin: {
          label: hotelLabel.trim() || (lang === 'tr' ? 'Otelim' : 'My Hotel'),
          city,
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
          savedAt: new Date().toISOString(),
        },
      });
      setStatus(lang === 'tr' ? 'Otelinizin GPS konumu telefonunuza kaydedildi!' : 'Hotel GPS saved locally!');
    } catch {
      // Save city center fallback so user can test offline
      const fallback = city === 'mekke' ? { lat: 21.4187, lng: 39.8257 } : { lat: 24.4712, lng: 39.6102 };
      updateSettings({
        hotelPin: {
          label: hotelLabel.trim() || (lang === 'tr' ? 'Otelim (Örnek Konum)' : 'My Hotel'),
          city,
          lat: fallback.lat,
          lng: fallback.lng,
          savedAt: new Date().toISOString(),
        },
      });
      setStatus(
        lang === 'tr'
          ? 'GPS kapalı olduğu için seçili şehir merkezi otel konumu olarak kaydedildi; otele varınca güncelleyebilirsiniz.'
          : 'GPS unavailable; saved city center pin. Update when at your hotel.'
      );
    }
  };

  const locateNow = async () => {
    try {
      const pos = await Geolocation.getCurrentPosition({ enableHighAccuracy: true, timeout: 8000 });
      setMyPos({ lat: pos.coords.latitude, lng: pos.coords.longitude });
      setStatus(lang === 'tr' ? 'Mevcut konumunuz güncellendi.' : 'Current location updated.');
    } catch {
      setStatus(lang === 'tr' ? 'GPS izni/sinyali alınamadı.' : 'Unable to get GPS signal.');
    }
  };

  const navInfo =
    settings.hotelPin && myPos
      ? calculateDistanceAndBearing(myPos, { lat: settings.hotelPin.lat, lng: settings.hotelPin.lng })
      : null;
  const hasArrived = navInfo !== null && navInfo.meters <= 25;

  const arrowDeg = navInfo ? (navInfo.bearingDeg - heading + 360) % 360 : 0;

  return (
    <div className="space-y-4">
      <section className="refik-navy-card flex flex-col items-center p-5 text-center">
        <h2 className="font-serif-title text-lg font-bold text-[var(--accent-gold)]">
          {lang === 'tr' ? 'Beni Otele Götür (Çevrimdışı Pusula)' : 'Take Me to My Hotel (Offline)'}
        </h2>
        <p className="mt-1 text-xs opacity-80">
          {settings.hotelPin
            ? `${settings.hotelPin.label} (${settings.hotelPin.lat.toFixed(4)}, ${settings.hotelPin.lng.toFixed(4)})`
            : lang === 'tr'
            ? 'Önce otelinizin önündeyken aşağıdaki düğmeyle otelinizi kaydedin.'
            : 'Save your hotel location below while standing outside your hotel.'}
        </p>

        {settings.hotelPin && (
          <>
            <div className="my-4 flex h-44 w-44 items-center justify-center rounded-full border-4 border-[var(--accent-gold)] bg-white/5">
              <Navigation
                className="h-16 w-16 text-[var(--accent-gold)] transition-transform duration-200"
                style={{ transform: `rotate(${arrowDeg}deg)` }}
              />
            </div>
            <p className="text-xl font-extrabold text-[var(--accent-gold)]">
              {navInfo
                ? navInfo.meters < 1000
                  ? `${navInfo.meters} m`
                  : `${(navInfo.meters / 1000).toFixed(2)} km`
                : lang === 'tr'
                ? 'Yön için konumunuzu güncelleyin'
                : 'Tap Update Location for distance'}
            </p>
            {hasArrived && (
              <div
                role="status"
                className="mt-2 flex items-center gap-1.5 rounded-xl bg-[var(--success)] px-3.5 py-2 text-xs font-bold text-white"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                <span>
                  {lang === 'tr'
                    ? 'Varış noktasına ulaştınız! (≤ 25 m)'
                    : 'You have reached your destination! (≤ 25 m)'}
                </span>
              </div>
            )}
            <button
              type="button"
              onClick={locateNow}
              className="refik-gold-btn mt-3 flex items-center gap-1.5 px-4 py-2 text-xs"
            >
              <MapPin className="h-4 w-4" />
              <span>{lang === 'tr' ? 'Otele Yönü Güncelle (GPS)' : 'Update Direction (GPS)'}</span>
            </button>
          </>
        )}
      </section>

      <section className="refik-card space-y-3 p-4">
        <h3 className="text-sm font-bold">
          {lang === 'tr' ? 'Otel Konumunu Kaydet' : 'Save Hotel Location'}
        </h3>
        <input
          type="text"
          value={hotelLabel}
          onChange={(e) => setHotelLabel(e.target.value)}
          placeholder={lang === 'tr' ? 'Otel adı (ör. Swissotel / Otelim)' : 'Hotel name'}
          className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3 py-2 text-sm outline-none"
        />
        <div className="grid grid-cols-2 gap-2 text-xs font-bold">
          <button
            type="button"
            onClick={() => setCity('mekke')}
            className={`rounded-xl py-2 ${city === 'mekke' ? 'bg-[var(--bg-navy)] text-[var(--accent-gold)]' : 'bg-[var(--bg-elevated)]'}`}
          >
            Mekke
          </button>
          <button
            type="button"
            onClick={() => setCity('medine')}
            className={`rounded-xl py-2 ${city === 'medine' ? 'bg-[var(--bg-navy)] text-[var(--accent-gold)]' : 'bg-[var(--bg-elevated)]'}`}
          >
            Medine
          </button>
        </div>

        {/* Ready-made district quick presets */}
        <div className="space-y-1.5">
          <p className="text-[11px] font-bold text-[var(--text-secondary)]">
            {lang === 'tr' ? 'Hazır Otel Bölgesi Şablonları' : 'Quick Hotel District Presets'}
          </p>
          <div className="flex flex-wrap gap-1.5">
            {HOTEL_DISTRICT_PRESETS.filter((p) => p.city === city).map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => {
                  const label = lang === 'tr' ? preset.labelTr : preset.labelEn;
                  setHotelLabel(label);
                  updateSettings({
                    hotelPin: {
                      label,
                      city: preset.city,
                      lat: preset.lat,
                      lng: preset.lng,
                      savedAt: new Date().toISOString(),
                    },
                  });
                  setStatus(
                    lang === 'tr'
                      ? `${preset.labelTr} bölgesi kaydedildi. Otelin kapısındayken GPS ile hassas konumu güncelleyebilirsiniz.`
                      : `${preset.labelEn} preset saved. Update with GPS when outside your hotel.`
                  );
                }}
                className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1 text-[11px] font-semibold hover:border-[var(--accent-gold)]"
              >
                {lang === 'tr' ? preset.labelTr : preset.labelEn}
              </button>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={saveHotelHere}
          className="refik-navy-btn flex w-full items-center justify-center gap-2 py-3 text-xs"
        >
          <Check className="h-4 w-4 text-[var(--accent-gold)]" />
          <span>{lang === 'tr' ? 'Şu Anki Konumu Otelim Olarak Kaydet' : 'Save Current Spot as My Hotel'}</span>
        </button>
        {status && <p className="text-xs text-[var(--accent-gold)]">{status}</p>}
      </section>

      {/* Saved Spots (Gate / Meeting / Locker) as Return Targets */}
      {savedSpotsWithGps.length > 0 && (
        <section className="refik-card space-y-2.5 p-4">
          <div className="flex items-center gap-1.5 text-sm font-bold">
            <Bookmark className="h-4 w-4 text-[var(--accent-gold)]" />
            <h3>
              {lang === 'tr'
                ? 'Kayıtlı Noktalarım (Dönüş Hedefi)'
                : 'Saved Spots (Return Targets)'}
            </h3>
          </div>
          <div className="space-y-2">
            {savedSpotsWithGps.map((spot) => (
              <div
                key={spot.id}
                className="flex items-center justify-between gap-2 rounded-xl bg-[var(--bg-elevated)] p-2.5 text-xs"
              >
                <div className="min-w-0">
                  <p className="truncate font-bold">{spot.title}</p>
                  {spot.note && (
                    <p className="truncate text-[11px] text-[var(--text-secondary)]">{spot.note}</p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    if (spot.lat === null || spot.lng === null) return;
                    setHotelLabel(spot.title);
                    updateSettings({
                      hotelPin: {
                        label: spot.title,
                        city,
                        lat: spot.lat,
                        lng: spot.lng,
                        savedAt: new Date().toISOString(),
                      },
                    });
                    setStatus(
                      lang === 'tr'
                        ? `"${spot.title}" dönüş hedefi olarak seçildi.`
                        : `"${spot.title}" set as return target.`
                    );
                  }}
                  className="refik-gold-btn shrink-0 px-2.5 py-1.5 text-[11px]"
                >
                  {lang === 'tr' ? 'Dönüş Hedefi Yap' : 'Set Target'}
                </button>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
