import React, { useEffect, useMemo, useState } from 'react';
import { Compass, MapPin, AlertCircle } from 'lucide-react';
import { Geolocation } from '@capacitor/geolocation';
import { useApp } from '../../context/AppContext';
import { useTranslation } from '../../i18n';
import { findCityById, OFFLINE_CITIES } from '../../data/cities';
import { calculateDistanceKm, calculateQiblaBearing, KAABA_COORDS } from '../../services/qibla';

export function QiblaScreen() {
  const { settings, updateSettings } = useApp();
  const { lang } = useTranslation();
  const [cityQuery, setCityQuery] = useState('');
  const [gpsCoords, setGpsCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [gpsMessage, setGpsMessage] = useState('');
  const [heading, setHeading] = useState<number>(0);
  const [compassReady, setCompassReady] = useState(false);
  const [sensorTimedOut, setSensorTimedOut] = useState(false);
  const [permissionMsg, setPermissionMsg] = useState('');

  const canRequestOrientationPermission =
    typeof DeviceOrientationEvent !== 'undefined' &&
    typeof (DeviceOrientationEvent as unknown as { requestPermission?: () => Promise<string> })
      .requestPermission === 'function';

  const selectedCity = useMemo(() => findCityById(settings.selectedCityId), [settings.selectedCityId]);
  const activeCoords = gpsCoords ?? { lat: selectedCity.lat, lng: selectedCity.lng };

  const qiblaAngle = useMemo(
    () => calculateQiblaBearing(activeCoords.lat, activeCoords.lng),
    [activeCoords.lat, activeCoords.lng]
  );
  const distanceKm = useMemo(
    () => calculateDistanceKm(activeCoords.lat, activeCoords.lng, KAABA_COORDS.lat, KAABA_COORDS.lng),
    [activeCoords.lat, activeCoords.lng]
  );

  useEffect(() => {
    let hasAbsolute = false;
    const handleAbsolute = (event: Event) => {
      const e = event as DeviceOrientationEvent;
      if (typeof e.alpha === 'number') {
        hasAbsolute = true;
        setCompassReady(true);
        setSensorTimedOut(false);
        setHeading((360 - e.alpha) % 360);
      }
    };
    const handleStandard = (event: DeviceOrientationEvent) => {
      if (hasAbsolute) return;
      const webkitHeading = (event as DeviceOrientationEvent & { webkitCompassHeading?: number })
        .webkitCompassHeading;
      if (typeof webkitHeading === 'number') {
        setCompassReady(true);
        setSensorTimedOut(false);
        setHeading(webkitHeading);
      } else if (typeof event.alpha === 'number') {
        setCompassReady(true);
        setSensorTimedOut(false);
        setHeading((360 - event.alpha) % 360);
      }
    };
    window.addEventListener('deviceorientationabsolute', handleAbsolute);
    window.addEventListener('deviceorientation', handleStandard);
    const timer = window.setTimeout(() => {
      setSensorTimedOut(true);
    }, 3000);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('deviceorientationabsolute', handleAbsolute);
      window.removeEventListener('deviceorientation', handleStandard);
    };
  }, []);

  const handleRequestCompassPermission = async () => {
    const req = (
      DeviceOrientationEvent as unknown as { requestPermission?: () => Promise<string> }
    ).requestPermission;
    if (typeof req !== 'function') return;
    try {
      const res = await req();
      if (res === 'granted') {
        setPermissionMsg(
          lang === 'tr' ? 'Pusula izni verildi.' : 'Compass permission granted.'
        );
      } else {
        setPermissionMsg(
          lang === 'tr'
            ? 'Pusula izni reddedildi; kıble açısı aşağıda gösterilmektedir.'
            : 'Compass permission denied; Qibla angle is still calculated.'
        );
      }
    } catch {
      setPermissionMsg(
        lang === 'tr' ? 'Pusula izni alınamadı.' : 'Could not request compass permission.'
      );
    }
  };

  const handleUseGps = async () => {
    try {
      const pos = await Geolocation.getCurrentPosition({ enableHighAccuracy: true, timeout: 8000 });
      setGpsCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude });
      setGpsMessage(lang === 'tr' ? 'GPS konumu alındı.' : 'GPS location acquired.');
    } catch {
      setGpsMessage(
        lang === 'tr'
          ? 'GPS alınamadı — aşağıdaki 325+ çevrimdışı şehir listesinden seçebilirsiniz.'
          : 'GPS unavailable — select from the 325+ offline city list below.'
      );
    }
  };

  const filteredCities = useMemo(() => {
    const q = cityQuery.trim().toLocaleLowerCase('tr-TR');
    if (!q) return OFFLINE_CITIES.slice(0, 8);
    return OFFLINE_CITIES.filter(
      (c) =>
        c.name.toLocaleLowerCase('tr-TR').includes(q) ||
        c.country.toLocaleLowerCase('tr-TR').includes(q)
    ).slice(0, 15);
  }, [cityQuery]);

  const relativeArrowAngle = (qiblaAngle - heading + 360) % 360;

  return (
    <div className="space-y-4">
      <section className="refik-navy-card flex flex-col items-center p-5 text-center">
        <p className="text-xs opacity-80">
          {gpsCoords
            ? lang === 'tr'
              ? 'GPS Konumunuz'
              : 'Your GPS Location'
            : `${selectedCity.name}, ${selectedCity.country}`}
        </p>

        {/* Compass Dial */}
        <div className="relative my-4 flex h-56 w-56 items-center justify-center rounded-full border-4 border-[var(--accent-gold)]/60 bg-white/5">
          <span className="absolute top-2 text-xs font-bold text-[var(--accent-gold)]">K</span>
          <span className="absolute bottom-2 text-xs opacity-60">G</span>
          <span className="absolute left-3 text-xs opacity-60">B</span>
          <span className="absolute right-3 text-xs opacity-60">D</span>

          <div
            className="flex h-40 w-40 flex-col items-center justify-start transition-transform duration-200"
            style={{ transform: `rotate(${relativeArrowAngle}deg)` }}
          >
            <div className="h-6 w-6 rounded-md border-2 border-[var(--accent-gold)] bg-black shadow-md" />
            <div className="h-16 w-1 rounded-full bg-[var(--accent-gold)]" />
          </div>
          <Compass className="absolute h-7 w-7 text-[var(--accent-gold)]" />
        </div>

        <p data-testid="qibla-angle" className="text-2xl font-extrabold text-[var(--accent-gold)]">
          {qiblaAngle}°
        </p>
        <p className="mt-1 text-xs opacity-85">
          {lang === 'tr'
            ? `Kâbe’ye mesafe: ${distanceKm.toLocaleString('tr-TR')} km · İnternetsiz çalışır`
            : `Distance to Kaaba: ${distanceKm} km · Works offline`}
        </p>

        <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            onClick={handleUseGps}
            className="refik-gold-btn flex items-center gap-1.5 px-4 py-2 text-xs"
          >
            <MapPin className="h-3.5 w-3.5" />
            <span>{lang === 'tr' ? 'GPS ile Konumumu Bul' : 'Detect My Location (GPS)'}</span>
          </button>
          {canRequestOrientationPermission && !compassReady && (
            <button
              type="button"
              onClick={() => void handleRequestCompassPermission()}
              className="rounded-xl bg-white/15 px-3 py-2 text-xs font-bold text-[var(--accent-gold)]"
            >
              {lang === 'tr' ? 'Pusula İznini Aç' : 'Enable Compass'}
            </button>
          )}
        </div>
        {gpsMessage && <p className="mt-2 text-xs text-[var(--accent-gold)]">{gpsMessage}</p>}
        {permissionMsg && <p className="mt-1 text-xs text-[var(--accent-gold)]">{permissionMsg}</p>}
        {!compassReady && sensorTimedOut && (
          <div
            role="note"
            className="mt-3 flex items-start gap-2 rounded-xl bg-white/10 p-2.5 text-left text-[11px] leading-relaxed text-white/90"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-gold)]" />
            <span>
              {lang === 'tr'
                ? 'Pusula sensörü bulunamadı; kıble açısı yine de hesaplandı. Kuzeyi (0°) referans alarak yukarıdaki açıya yönelebilirsiniz.'
                : 'Compass sensor unavailable; Qibla angle is still calculated. Use True North (0°) as reference.'}
            </span>
          </div>
        )}
      </section>

      {/* Offline 325+ City Picker (Airplane / No-GPS Fallback) */}
      <section className="refik-card p-3.5">
        <h3 className="mb-2 text-sm font-bold">
          {lang === 'tr'
            ? `Şehir Seç (GPS Yokken · ${OFFLINE_CITIES.length} Şehir)`
            : `Select City Offline (${OFFLINE_CITIES.length} Cities)`}
        </h3>
        <input
          type="search"
          value={cityQuery}
          onChange={(e) => setCityQuery(e.target.value)}
          placeholder={lang === 'tr' ? 'Şehir ara...' : 'Search city...'}
          className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3 py-2 text-sm outline-none"
        />
        <div className="mt-2 grid max-h-56 grid-cols-2 gap-1.5 overflow-y-auto">
          {filteredCities.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => {
                setGpsCoords(null);
                updateSettings({ selectedCityId: c.id });
              }}
              className={`rounded-xl border px-2.5 py-2 text-left text-xs ${
                !gpsCoords && selectedCity.id === c.id
                  ? 'border-[var(--accent-gold)] bg-[var(--bg-navy)] text-[var(--accent-gold)]'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-page)]'
              }`}
            >
              <p className="truncate font-bold">{c.name}</p>
              <p className="truncate text-[10px] opacity-70">{c.country}</p>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
