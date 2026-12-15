import React from 'react';
import { ThermometerSun, Droplets } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useTranslation } from '../../i18n';
import { calculateDailyTimes } from '../../services/prayerTimes';
import { findCityById } from '../../data/cities';
import { scheduleOptInNotifications } from '../../services/notifications';

export function CalmHoursScreen() {
  const { settings, updateSettings } = useApp();
  const { lang } = useTranslation();

  const slots = [
    {
      time: '01:00 – 03:30',
      level: lang === 'tr' ? 'En Sakin · Serin' : 'Calmest · Cool',
      noteTr: 'Teheccüd vakti; Mataf en ferah ve serin dönemindedir.',
      noteEn: 'Tahajjud hours; Mataf is coolest and least crowded.',
    },
    {
      time: '07:00 – 10:30',
      level: lang === 'tr' ? 'Sakin' : 'Calm',
      noteTr: 'Sabah namazı sonrası kahvaltı saatleri; gölge katlar çok rahattır.',
      noteEn: 'Post-Fajr morning hours; shaded floors are comfortable.',
    },
    {
      time: '12:00 – 15:00',
      level: lang === 'tr' ? 'Sıcak (Üst Katlar Sakin)' : 'Hot (Indoors Calm)',
      noteTr: 'Güneş dik olduğu için kapalı klimalı katları tercih edin.',
      noteEn: 'Peak midday heat; prefer air-conditioned indoor floors.',
    },
    {
      time: '17:30 – 21:30',
      level: lang === 'tr' ? 'En Yoğun' : 'Peak Crowd',
      noteTr: 'Akşam–Yatsı arası en kalabalık zaman dilimidir; sabırla hareket edin.',
      noteEn: 'Busiest period between Maghrib and Isha; move calmly.',
    },
  ];

  const handleToggleHydration = async (checked: boolean) => {
    const nextNotifs = { ...settings.notifications, hydrationReminder: checked };
    updateSettings({ notifications: nextNotifs });
    const city = findCityById(settings.selectedCityId);
    const sched = calculateDailyTimes({ lat: city.lat, lng: city.lng }, new Date(), 'umm_al_qura', settings.madhhab);
    await scheduleOptInNotifications(nextNotifs, sched, lang, settings.trip.ravzaDateTime);
  };

  return (
    <div className="space-y-4">
      <section className="refik-navy-card space-y-2 p-4">
        <div className="flex items-center gap-2">
          <ThermometerSun className="h-5 w-5 text-[var(--accent-gold)]" />
          <h2 className="font-serif-title text-lg font-bold text-[var(--accent-gold)]">
            {lang === 'tr' ? 'Tavaf Sakin Saatler & Su Hatırlatıcısı' : 'Calm Tawaf Hours & Hydration'}
          </h2>
        </div>
        <label className="mt-2 flex items-center justify-between rounded-xl bg-white/10 p-3 text-xs font-bold">
          <span className="flex items-center gap-2">
            <Droplets className="h-4 w-4 text-[var(--accent-gold)]" />
            {lang === 'tr' ? 'Sıcak Havada 2 Saatte Bir Su Hatırlat' : '2-Hour Hydration Reminder'}
          </span>
          <input
            type="checkbox"
            checked={settings.notifications.hydrationReminder}
            onChange={(e) => void handleToggleHydration(e.target.checked)}
            className="h-4 w-4 accent-[var(--accent-gold)]"
          />
        </label>
      </section>

      <div className="space-y-2.5">
        {slots.map((s) => (
          <div key={s.time} className="refik-card p-3.5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-sm font-bold text-[var(--accent-gold)]">{s.time}</span>
              <span className="rounded-full bg-[var(--bg-elevated)] px-2.5 py-0.5 text-[10px] font-bold">
                {s.level}
              </span>
            </div>
            <p className="mt-1 text-xs text-[var(--text-secondary)]">
              {lang === 'tr' ? s.noteTr : s.noteEn}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
