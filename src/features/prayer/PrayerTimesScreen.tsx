import React, { useEffect, useMemo, useState } from 'react';
import { Bell, BellOff, Volume2, VolumeX, Compass, Clock, Info } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useTranslation } from '../../i18n';
import { findCityById, getCityTimeZone, OFFLINE_CITIES } from '../../data/cities';
import {
  calculateDailyTimes,
  formatCountdown,
  formatTimeHHMM,
} from '../../services/prayerTimes';
import { scheduleOptInNotifications } from '../../services/notifications';
import type { PrayerNotifMode } from '../../types/app';

const PRAYER_META = [
  { key: 'imsak', tr: 'İmsak', en: 'Fajr' },
  { key: 'gunes', tr: 'Güneş', en: 'Sunrise' },
  { key: 'ogle', tr: 'Öğle', en: 'Dhuhr' },
  { key: 'ikindi', tr: 'İkindi', en: 'Asr' },
  { key: 'aksam', tr: 'Akşam', en: 'Maghrib' },
  { key: 'yatsi', tr: 'Yatsı', en: 'Isha' },
] as const;

export function PrayerTimesScreen() {
  const { settings, updateSettings, navigate } = useApp();
  const { lang, t } = useTranslation();
  const [cityQuery, setCityQuery] = useState('');
  const [statusMsg, setStatusMsg] = useState('');
  const [minuteTick, setMinuteTick] = useState(() => Math.floor(Date.now() / 60_000));

  useEffect(() => {
    const id = setInterval(() => setMinuteTick(Math.floor(Date.now() / 60_000)), 60_000);
    return () => clearInterval(id);
  }, []);

  const selectedCity = useMemo(() => findCityById(settings.selectedCityId), [settings.selectedCityId]);
  const cityTz = useMemo(() => getCityTimeZone(selectedCity), [selectedCity]);
  const calcMethod = selectedCity.country === 'Türkiye' ? 'turkey' : 'umm_al_qura';
  const schedule = useMemo(
    () =>
      calculateDailyTimes(
        { lat: selectedCity.lat, lng: selectedCity.lng },
        new Date(),
        calcMethod,
        settings.madhhab,
        cityTz
      ),
    [selectedCity, calcMethod, settings.madhhab, cityTz, minuteTick]
  );

  const filteredCities = useMemo(() => {
    const q = cityQuery.trim().toLocaleLowerCase('tr-TR');
    if (!q) return [];
    return OFFLINE_CITIES.filter(
      (c) =>
        c.name.toLocaleLowerCase('tr-TR').includes(q) ||
        c.country.toLocaleLowerCase('tr-TR').includes(q)
    ).slice(0, 12);
  }, [cityQuery]);

  const cycleMode = async (key: (typeof PRAYER_META)[number]['key']) => {
    const current = settings.notifications[key];
    const nextMode: PrayerNotifMode =
      current === 'off' ? 'sound' : current === 'sound' ? 'silent' : 'off';
    const nextNotifs = { ...settings.notifications, [key]: nextMode };
    updateSettings({ notifications: nextNotifs });
    const res = await scheduleOptInNotifications(nextNotifs, schedule, lang, settings.trip.ravzaDateTime);
    if (res.permissionDenied) {
      setStatusMsg(
        lang === 'tr'
          ? 'Bildirim izni verilmedi; vakitleri ekrandan takip edebilirsiniz.'
          : 'Notification permission denied; you can track times on screen.'
      );
    } else {
      setStatusMsg(
        lang === 'tr' ? 'Bildirim tercihi güncellendi.' : 'Notification preference saved.'
      );
    }
  };

  return (
    <div className="space-y-4">
      {/* Quick City Switcher */}
      <div className="flex gap-2">
        {(['mekke', 'medine', 'istanbul', 'ankara'] as const).map((cid) => {
          const c = findCityById(cid);
          const active = selectedCity.id === cid;
          return (
            <button
              key={cid}
              type="button"
              onClick={() => updateSettings({ selectedCityId: cid })}
              className={`flex-1 rounded-xl px-2 py-2 text-xs font-bold transition ${
                active
                  ? 'bg-[var(--bg-navy)] text-[var(--accent-gold)]'
                  : 'refik-card text-[var(--text-primary)]'
              }`}
            >
              {c.name}
            </button>
          );
        })}
      </div>

      {/* City Search (325+ offline cities) */}
      <div>
        <input
          type="search"
          value={cityQuery}
          onChange={(e) => setCityQuery(e.target.value)}
          placeholder={
            lang === 'tr'
              ? 'Başka şehir seç (325+ çevrimdışı şehir)...'
              : 'Pick another city (325+ offline cities)...'
          }
          className="refik-card w-full px-3 py-2 text-sm outline-none"
        />
        {filteredCities.length > 0 && (
          <div className="refik-card mt-1 max-h-48 overflow-y-auto p-1">
            {filteredCities.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => {
                  updateSettings({ selectedCityId: c.id });
                  setCityQuery('');
                }}
                className="flex w-full justify-between rounded-lg px-3 py-2 text-left text-xs hover:bg-[var(--bg-elevated)]"
              >
                <span className="font-semibold">{c.name}</span>
                <span className="text-[var(--text-secondary)]">{c.country}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Countdown Hero Card */}
      <section className="refik-navy-card p-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs opacity-75">
              {selectedCity.name}, {selectedCity.country} · {cityTz}
            </p>
            <h2 className="mt-0.5 font-serif-title text-xl font-bold text-[var(--accent-gold)]">
              {PRAYER_META.find((p) => p.key === schedule.nextPrayerKey)?.[lang]} ·{' '}
              {formatTimeHHMM(schedule.nextPrayerTime, cityTz)}
            </h2>
          </div>
          <div className="text-right">
            <p className="text-[11px] opacity-75">
              {lang === 'tr' ? 'Kalan süre' : 'Time left'}
            </p>
            <p className="text-lg font-extrabold">
              {formatCountdown(schedule.countdownSeconds, lang)}
            </p>
          </div>
        </div>
        <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-2 text-[11px] opacity-80">
          <span className="flex items-center gap-1">
            <Info className="h-3.5 w-3.5 text-[var(--accent-gold)]" />
            {t('offlineCalcNote')} ({calcMethod === 'turkey' ? 'Diyanet' : 'Ümmü’l-Kurâ'})
          </span>
          <button
            type="button"
            onClick={() => navigate('qibla')}
            className="flex items-center gap-1 font-bold text-[var(--accent-gold)]"
          >
            <Compass className="h-3.5 w-3.5" />
            {lang === 'tr' ? 'Kıble' : 'Qibla'}
          </button>
        </div>
      </section>

      {/* 6 Daily Times with Per-Prayer Notification Toggle */}
      <section className="refik-card divide-y divide-[var(--border-subtle)] overflow-hidden">
        {PRAYER_META.map((item) => {
          const isNext = schedule.nextPrayerKey === item.key;
          const mode = settings.notifications[item.key];
          return (
            <div
              key={item.key}
              className={`flex items-center justify-between px-4 py-3 ${
                isNext ? 'bg-[var(--accent-gold-soft)]/50' : ''
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Clock
                  className={`h-4 w-4 ${
                    isNext ? 'text-[var(--accent-gold)]' : 'text-[var(--text-secondary)]'
                  }`}
                />
                <span className="text-sm font-bold">{item[lang]}</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-mono text-base font-bold">
                  {formatTimeHHMM(schedule[item.key], cityTz)}
                </span>
                <button
                  type="button"
                  onClick={() => cycleMode(item.key)}
                  aria-label={`${item[lang]} bildirim`}
                  className="flex items-center gap-1 rounded-full border border-[var(--border-subtle)] px-2.5 py-1 text-[11px] font-semibold"
                >
                  {mode === 'sound' && (
                    <>
                      <Volume2 className="h-3.5 w-3.5 text-[var(--success)]" />
                      <span>{lang === 'tr' ? 'Sesli' : 'Sound'}</span>
                    </>
                  )}
                  {mode === 'silent' && (
                    <>
                      <VolumeX className="h-3.5 w-3.5 text-[var(--accent-gold)]" />
                      <span>{lang === 'tr' ? 'Sessiz' : 'Silent'}</span>
                    </>
                  )}
                  {mode === 'off' && (
                    <>
                      <BellOff className="h-3.5 w-3.5 text-[var(--text-secondary)]" />
                      <span>{lang === 'tr' ? 'Kapalı' : 'Off'}</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </section>

      {statusMsg && (
        <p className="text-center text-xs text-[var(--text-secondary)]">{statusMsg}</p>
      )}

      {/* Kerahat, Kuşluk & Teheccüd Windows */}
      <section className="refik-card p-4">
        <h3 className="mb-2.5 flex items-center gap-2 text-sm font-bold">
          <Bell className="h-4 w-4 text-[var(--accent-gold)]" />
          {lang === 'tr' ? 'Kerahat, Kuşluk ve Teheccüd Vakitleri' : 'Kerahat, Duha & Tahajjud'}
        </h3>
        <div className="grid grid-cols-2 gap-2 text-xs">
          <div className="rounded-xl bg-[var(--bg-elevated)] p-2.5">
            <p className="font-bold text-[var(--badge-farz)]">
              {lang === 'tr' ? 'Sabah Kerahati' : 'Morning Kerahat'}
            </p>
            <p className="mt-0.5 font-mono">
              {formatTimeHHMM(schedule.kerahatMorning.start, cityTz)} –{' '}
              {formatTimeHHMM(schedule.kerahatMorning.end, cityTz)}
            </p>
          </div>
          <div className="rounded-xl bg-[var(--bg-elevated)] p-2.5">
            <p className="font-bold text-[var(--badge-farz)]">
              {lang === 'tr' ? 'Öğle Kerahati' : 'Noon Kerahat'}
            </p>
            <p className="mt-0.5 font-mono">
              {formatTimeHHMM(schedule.kerahatNoon.start, cityTz)} –{' '}
              {formatTimeHHMM(schedule.kerahatNoon.end, cityTz)}
            </p>
          </div>
          <div className="rounded-xl bg-[var(--bg-elevated)] p-2.5">
            <p className="font-bold text-[var(--badge-farz)]">
              {lang === 'tr' ? 'Akşam Kerahati' : 'Evening Kerahat'}
            </p>
            <p className="mt-0.5 font-mono">
              {formatTimeHHMM(schedule.kerahatEvening.start, cityTz)} –{' '}
              {formatTimeHHMM(schedule.kerahatEvening.end, cityTz)}
            </p>
          </div>
          <div className="rounded-xl bg-[var(--bg-elevated)] p-2.5">
            <p className="font-bold text-[var(--success)]">
              {lang === 'tr' ? 'Kuşluk (Duha)' : 'Duha (Forenoon)'}
            </p>
            <p className="mt-0.5 font-mono">
              {formatTimeHHMM(schedule.kusluk.start, cityTz)} – {formatTimeHHMM(schedule.kusluk.end, cityTz)}
            </p>
          </div>
          <div className="col-span-2 rounded-xl bg-[var(--bg-navy)] p-2.5 text-[var(--text-on-navy)]">
            <p className="font-bold text-[var(--accent-gold)]">
              {lang === 'tr' ? 'Teheccüd (Gecenin Son Üçte Biri)' : 'Tahajjud (Last Third of Night)'}
            </p>
            <p className="mt-0.5 font-mono">
              {formatTimeHHMM(schedule.teheccud.start, cityTz)} – {formatTimeHHMM(schedule.teheccud.end, cityTz)}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
