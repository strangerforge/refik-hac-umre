import React, { useEffect, useState } from 'react';
import { Navigation, MapPin, Check } from 'lucide-react';
import { Geolocation } from '@capacitor/geolocation';
import { useApp } from '../../context/AppContext';
import { useTranslation } from '../../i18n';
import { calculateDistanceAndBearing } from '../../data/mapData';

export function HotelFinderScreen() {
  const { settings, updateSettings } = useApp();
  const { lang } = useTranslation();
  const [hotelLabel, setHotelLabel] = useState(settings.hotelPin?.label || settings.trip.hotelName || '');
  const [city, setCity] = useState<'mekke' | 'medine'>(settings.hotelPin?.city || 'mekke');
  const [myPos, setMyPos] = useState<{ lat: number; lng: number } | null>(null);
  const [heading, setHeading] = useState(0);
  const [status, setStatus] = useState('');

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
    </div>
  );
}
