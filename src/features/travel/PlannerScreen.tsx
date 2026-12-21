import React, { useMemo, useState } from 'react';
import { Calendar, Bell } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useTranslation } from '../../i18n';
import { buildTripSummary, generateItinerary, SAMPLE_PROGRAMS } from '../../data/programs';
import { calculateDailyTimes } from '../../services/prayerTimes';
import { findCityById } from '../../data/cities';
import { scheduleOptInNotifications } from '../../services/notifications';

export function PlannerScreen() {
  const { settings, updateSettings } = useApp();
  const { lang } = useTranslation();
  const [subTab, setSubTab] = useState<'my_plan' | 'samples' | 'ravza'>('my_plan');

  const trip = settings.trip;
  const updateTrip = (patch: Partial<typeof trip>) =>
    updateSettings({ trip: { ...trip, ...patch } });

  const itinerary = useMemo(
    () =>
      generateItinerary(
        trip.startDate,
        trip.meccaDays,
        trip.medinaDays,
        trip.firstCity,
        trip.targetUmrahs
      ),
    [trip.startDate, trip.meccaDays, trip.medinaDays, trip.firstCity, trip.targetUmrahs]
  );

  const tripSummary = useMemo(
    () => buildTripSummary(trip.startDate, trip.meccaDays, trip.medinaDays, trip.firstCity, lang),
    [trip.startDate, trip.meccaDays, trip.medinaDays, trip.firstCity, lang]
  );

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-3 rounded-2xl bg-[var(--bg-elevated)] p-1 text-xs font-bold">
        {[
          { id: 'my_plan' as const, tr: 'Kişisel Plan', en: 'My Plan' },
          { id: 'samples' as const, tr: '7 & 10 Gün', en: '7 & 10 Day' },
          { id: 'ravza' as const, tr: 'Ravza / Nusuk', en: 'Rawdah' },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setSubTab(t.id)}
            className={`rounded-xl py-2 ${
              subTab === t.id ? 'bg-[var(--bg-navy)] text-[var(--accent-gold)]' : ''
            }`}
          >
            {t[lang]}
          </button>
        ))}
      </div>

      {subTab === 'my_plan' && (
        <>
          <section className="refik-card space-y-3 p-4">
            <h2 className="flex items-center gap-2 text-sm font-bold text-[var(--accent-gold)]">
              <Calendar className="h-4 w-4" />
              {lang === 'tr' ? 'Yolculuk Kartı & Günlük Planlayıcı' : 'Trip Card & Itinerary'}
            </h2>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <label className="space-y-1">
                <span className="font-semibold">{lang === 'tr' ? 'Gidiş Tarihi' : 'Start Date'}</span>
                <input
                  type="date"
                  value={trip.startDate}
                  onChange={(e) => updateTrip({ startDate: e.target.value })}
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-2.5 py-2"
                />
              </label>
              <label className="space-y-1">
                <span className="font-semibold">{lang === 'tr' ? 'Uçuş No' : 'Flight No'}</span>
                <input
                  type="text"
                  value={trip.flightNo}
                  onChange={(e) => updateTrip({ flightNo: e.target.value })}
                  placeholder="TK 96"
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-2.5 py-2"
                />
              </label>
              <label className="space-y-1">
                <span className="font-semibold">{lang === 'tr' ? 'Otel Adı' : 'Hotel'}</span>
                <input
                  type="text"
                  value={trip.hotelName}
                  onChange={(e) => updateTrip({ hotelName: e.target.value })}
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-2.5 py-2"
                />
              </label>
              <label className="space-y-1">
                <span className="font-semibold">{lang === 'tr' ? 'Oda No' : 'Room No'}</span>
                <input
                  type="text"
                  value={trip.hotelRoom}
                  onChange={(e) => updateTrip({ hotelRoom: e.target.value })}
                  placeholder="408"
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-2.5 py-2"
                />
              </label>
              <label className="col-span-2 space-y-1">
                <span className="font-semibold">{lang === 'tr' ? 'Acente / Kafile Adı' : 'Agency / Group Name'}</span>
                <input
                  type="text"
                  value={trip.agencyName}
                  onChange={(e) => updateTrip({ agencyName: e.target.value })}
                  placeholder={lang === 'tr' ? 'Bireysel veya tur adı' : 'Individual or agency name'}
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-2.5 py-2"
                />
              </label>
              <label className="space-y-1">
                <span className="font-semibold">{lang === 'tr' ? 'Mekke (Gün)' : 'Mecca Days'}</span>
                <input
                  type="number"
                  min={0}
                  max={30}
                  value={trip.meccaDays}
                  onChange={(e) => updateTrip({ meccaDays: Math.max(0, Number(e.target.value)) })}
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-2.5 py-2"
                />
              </label>
              <label className="space-y-1">
                <span className="font-semibold">{lang === 'tr' ? 'Medine (Gün)' : 'Medina Days'}</span>
                <input
                  type="number"
                  min={0}
                  max={30}
                  value={trip.medinaDays}
                  onChange={(e) => updateTrip({ medinaDays: Math.max(0, Number(e.target.value)) })}
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-2.5 py-2"
                />
              </label>
            </div>
            <div className="flex items-center justify-between gap-2 text-xs">
              <div className="flex gap-1.5">
                {(['mekke', 'medine'] as const).map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => updateTrip({ firstCity: c })}
                    className={`rounded-full px-3 py-1 font-bold ${
                      trip.firstCity === c
                        ? 'bg-[var(--bg-navy)] text-[var(--accent-gold)]'
                        : 'bg-[var(--bg-elevated)]'
                    }`}
                  >
                    {lang === 'tr'
                      ? `İlk: ${c === 'mekke' ? 'Mekke' : 'Medine'}`
                      : `First: ${c === 'mekke' ? 'Mecca' : 'Medina'}`}
                  </button>
                ))}
              </div>
              <label className="flex items-center gap-1.5 font-semibold">
                <span>{lang === 'tr' ? 'Hedef Umre:' : 'Umrahs:'}</span>
                <input
                  type="number"
                  min={1}
                  max={10}
                  value={trip.targetUmrahs}
                  onChange={(e) => updateTrip({ targetUmrahs: Math.max(1, Number(e.target.value)) })}
                  className="w-12 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] px-1.5 py-1 text-center"
                />
              </label>
            </div>
          </section>

          {/* Trip Summary Date-Range Card */}
          <section className="refik-navy-card space-y-2 p-4 text-xs">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-[var(--accent-gold)]">
                {lang === 'tr' ? 'Seyahat Özeti' : 'Trip Summary'}
              </h3>
              <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-bold">
                {tripSummary.totalDays} {lang === 'tr' ? 'Gün' : 'Days'}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {tripSummary.meccaRangeStr && (
                <div className="rounded-xl bg-white/10 p-2">
                  <p className="text-[10px] opacity-75">{lang === 'tr' ? 'Mekke Tarihleri' : 'Mecca Dates'}</p>
                  <p className="font-bold">{tripSummary.meccaRangeStr}</p>
                </div>
              )}
              {tripSummary.medinaRangeStr && (
                <div className="rounded-xl bg-white/10 p-2">
                  <p className="text-[10px] opacity-75">{lang === 'tr' ? 'Medine Tarihleri' : 'Medina Dates'}</p>
                  <p className="font-bold">{tripSummary.medinaRangeStr}</p>
                </div>
              )}
              {tripSummary.transferDateStr && (
                <div className="rounded-xl bg-[var(--accent-gold)]/20 p-2">
                  <p className="text-[10px] text-[var(--accent-gold)]">
                    {lang === 'tr' ? 'Şehir Geçişi' : 'City Transfer'}
                  </p>
                  <p className="font-bold">
                    {tripSummary.transferDateStr} ·{' '}
                    {lang === 'tr' ? tripSummary.transferDirectionTr : tripSummary.transferDirectionEn}
                  </p>
                </div>
              )}
              <div className="rounded-xl bg-white/10 p-2">
                <p className="text-[10px] opacity-75">{lang === 'tr' ? 'Dönüş Tarihi' : 'Return Date'}</p>
                <p className="font-bold">{tripSummary.returnDateStr}</p>
              </div>
            </div>
          </section>

          <div className="space-y-2.5">
            {itinerary.map((day) => (
              <div
                key={day.dayNumber}
                className={`refik-card p-3.5 ${day.isTransfer ? 'border-2 border-[var(--accent-gold)]' : ''}`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <span className="rounded-full bg-[var(--bg-navy)] px-2.5 py-0.5 text-[10px] font-bold text-[var(--accent-gold)]">
                      {day.dayNumber}. {lang === 'tr' ? 'Gün' : 'Day'} · {day.city}
                    </span>
                    {day.isTransfer && (
                      <span className="rounded-full bg-[var(--accent-gold)] px-2 py-0.5 text-[10px] font-extrabold text-[#0F1D3A]">
                        {lang === 'tr' ? 'Şehir Geçişi' : 'Transfer'}
                      </span>
                    )}
                  </div>
                  <span className="text-[11px] text-[var(--text-secondary)]">{day.dateStr}</span>
                </div>
                <h3 className="mt-1.5 text-sm font-bold">
                  {lang === 'tr' ? day.titleTr : day.titleEn}
                </h3>
                {day.isTransfer && (
                  <p className="mt-1 rounded-lg bg-[var(--accent-gold-soft)] px-2.5 py-1.5 text-[11px] font-semibold">
                    {lang === 'tr' ? day.transferNoteTr : day.transferNoteEn}
                  </p>
                )}
                <ul className="mt-1 list-disc space-y-1 pl-4 text-xs text-[var(--text-secondary)]">
                  {(lang === 'tr' ? day.activitiesTr : day.activitiesEn).map((a, i) => (
                    <li key={i}>{a}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </>
      )}

      {subTab === 'samples' && (
        <div className="space-y-4">
          {SAMPLE_PROGRAMS.map((prog) => (
            <section key={prog.id} className="refik-card space-y-2.5 p-4">
              <h3 className="text-sm font-bold text-[var(--accent-gold)]">
                {lang === 'tr' ? prog.titleTr : prog.titleEn}
              </h3>
              <p className="rounded-xl bg-[var(--bg-elevated)] p-2.5 text-xs">
                {lang === 'tr' ? prog.costSummaryTr : prog.costSummaryEn}
              </p>
              <div className="space-y-1.5 text-xs">
                {prog.days.map((d) => (
                  <div key={d.day} className="flex gap-2">
                    <span className="shrink-0 font-bold text-[var(--accent-gold)]">G{d.day}:</span>
                    <span>
                      <strong>{d.city}</strong> — {lang === 'tr' ? d.planTr : d.planEn}
                    </span>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}

      {subTab === 'ravza' && (
        <section className="refik-card space-y-3 p-4">
          <h2 className="flex items-center gap-2 text-sm font-bold text-[var(--accent-gold)]">
            <Bell className="h-4 w-4" />
            {lang === 'tr' ? 'Ravza (Nusuk) Randevu Hatırlatıcısı & Adabı' : 'Rawdah (Nusuk) Permit & Etiquette'}
          </h2>
          <label className="block space-y-1 text-xs">
            <span className="font-semibold">
              {lang === 'tr' ? 'Nusuk Ravza Randevu Tarih/Saati' : 'Rawdah Permit Date & Time'}
            </span>
            <input
              type="datetime-local"
              value={trip.ravzaDateTime}
              onChange={(e) => updateTrip({ ravzaDateTime: e.target.value })}
              className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3 py-2"
            />
          </label>
          <label className="flex items-center gap-2 text-xs font-semibold">
            <input
              type="checkbox"
              checked={settings.notifications.ravzaReminder}
              onChange={async (e) => {
                const nextNotifs = { ...settings.notifications, ravzaReminder: e.target.checked };
                updateSettings({ notifications: nextNotifs });
                const city = findCityById(settings.selectedCityId);
                const sched = calculateDailyTimes({ lat: city.lat, lng: city.lng }, new Date(), 'umm_al_qura', settings.madhhab);
                await scheduleOptInNotifications(nextNotifs, sched, lang, trip.ravzaDateTime);
              }}
              className="accent-[var(--accent-gold)]"
            />
            <span>
              {lang === 'tr'
                ? 'Randevudan 45 dk önce yerel hatırlatıcı kur'
                : 'Notify locally 45 minutes before permit'}
            </span>
          </label>
          <div className="rounded-xl bg-[var(--bg-elevated)] p-3 text-xs leading-relaxed">
            <p className="font-bold">{lang === 'tr' ? 'Nusuk Randevu İpuçları:' : 'Nusuk Tips:'}</p>
            <ul className="mt-1 list-disc space-y-1 pl-4">
              {lang === 'tr' ? (
                <>
                  <li>Randevu QR kodunuzun ekran görüntüsünü Belge Kasası’na kaydedin.</li>
                  <li>Kapı 37 (Avlu) girişinde randevudan en az 45 dakika önce bulunun.</li>
                  <li>Ravza’da 2 rekât namaz kılıp vakar içinde dua edin; yüksek sesle konuşmayın.</li>
                </>
              ) : (
                <>
                  <li>Save a screenshot of your Nusuk QR permit in the Offline Document Vault.</li>
                  <li>Arrive at Gate 37 courtyard at least 45 minutes before your permit slot.</li>
                  <li>Pray two rak’ahs calmly in Rawdah and keep voices low.</li>
                </>
              )}
            </ul>
          </div>
        </section>
      )}
    </div>
  );
}
