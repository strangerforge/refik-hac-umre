import { Coordinates, CalculationMethod, PrayerTimes, Madhab } from 'adhan';

export type CalcMethodId = 'umm_al_qura' | 'turkey';

export interface TimeWindow {
  start: Date;
  end: Date;
}

export interface DailyPrayerSchedule {
  imsak: Date;
  gunes: Date;
  ogle: Date;
  ikindi: Date;
  aksam: Date;
  yatsi: Date;
  kerahatMorning: TimeWindow;
  kerahatNoon: TimeWindow;
  kerahatEvening: TimeWindow;
  kusluk: TimeWindow;
  teheccud: TimeWindow;
  nextPrayerKey: 'imsak' | 'gunes' | 'ogle' | 'ikindi' | 'aksam' | 'yatsi';
  nextPrayerTime: Date;
  countdownSeconds: number;
  isOfflineCalc: true;
}

function addMinutes(d: Date, minutes: number): Date {
  return new Date(d.getTime() + minutes * 60_000);
}

function resolveCalendarDate(date: Date, timeZone?: string): Date {
  if (!timeZone) return date;
  try {
    const parts = new Intl.DateTimeFormat('en-CA', {
      timeZone,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).formatToParts(date);
    const y = Number(parts.find((p) => p.type === 'year')?.value);
    const m = Number(parts.find((p) => p.type === 'month')?.value);
    const d = Number(parts.find((p) => p.type === 'day')?.value);
    if (Number.isFinite(y) && Number.isFinite(m) && Number.isFinite(d)) {
      return new Date(y, m - 1, d, 12, 0, 0);
    }
  } catch {
    // Fallback to host calendar date
  }
  return date;
}

export function calculateDailyTimes(
  coords: { lat: number; lng: number },
  date = new Date(),
  method: CalcMethodId = 'umm_al_qura',
  madhhab: 'hanefi' | 'safii' | 'maliki' | 'hanbeli' = 'hanefi',
  timeZone?: string
): DailyPrayerSchedule {
  const c = new Coordinates(coords.lat, coords.lng);
  const params =
    method === 'turkey' ? CalculationMethod.Turkey() : CalculationMethod.UmmAlQura();
  params.madhab = madhhab === 'hanefi' ? Madhab.Hanafi : Madhab.Shafi;

  const calDate = resolveCalendarDate(date, timeZone);
  const pt = new PrayerTimes(c, calDate, params);

  const imsak = pt.fajr;
  const gunes = pt.sunrise;
  const ogle = pt.dhuhr;
  const ikindi = pt.asr;
  const aksam = pt.maghrib;
  const yatsi = pt.isha;

  // Kerahat & nafile windows (Diyanet standard intervals)
  const kerahatMorning: TimeWindow = { start: gunes, end: addMinutes(gunes, 45) };
  const kerahatNoon: TimeWindow = { start: addMinutes(ogle, -45), end: ogle };
  const kerahatEvening: TimeWindow = { start: addMinutes(aksam, -45), end: aksam };
  const kusluk: TimeWindow = { start: addMinutes(gunes, 45), end: addMinutes(ogle, -45) };

  // Tomorrow's fajr for last third of the night (Teheccüd)
  const tomorrow = new Date(calDate.getTime() + 86_400_000);
  const tomorrowPt = new PrayerTimes(c, tomorrow, params);
  const nightMs = tomorrowPt.fajr.getTime() - aksam.getTime();
  const lastThirdStart = new Date(aksam.getTime() + Math.floor((nightMs * 2) / 3));
  const teheccudStart =
    lastThirdStart.getTime() > yatsi.getTime() ? lastThirdStart : addMinutes(yatsi, 60);
  const teheccud: TimeWindow = { start: teheccudStart, end: tomorrowPt.fajr };

  const ordered: Array<{ key: DailyPrayerSchedule['nextPrayerKey']; time: Date }> = [
    { key: 'imsak', time: imsak },
    { key: 'gunes', time: gunes },
    { key: 'ogle', time: ogle },
    { key: 'ikindi', time: ikindi },
    { key: 'aksam', time: aksam },
    { key: 'yatsi', time: yatsi },
  ];

  const nowMs = date.getTime();
  let next = ordered.find((item) => item.time.getTime() > nowMs);
  if (!next) {
    next = { key: 'imsak', time: tomorrowPt.fajr };
  }

  const countdownSeconds = Math.max(0, Math.floor((next.time.getTime() - nowMs) / 1000));

  return {
    imsak,
    gunes,
    ogle,
    ikindi,
    aksam,
    yatsi,
    kerahatMorning,
    kerahatNoon,
    kerahatEvening,
    kusluk,
    teheccud,
    nextPrayerKey: next.key,
    nextPrayerTime: next.time,
    countdownSeconds,
    isOfflineCalc: true,
  };
}

export function formatTimeHHMM(date: Date, timeZone?: string): string {
  try {
    return new Intl.DateTimeFormat('tr-TR', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
      timeZone,
    }).format(date);
  } catch {
    const h = String(date.getHours()).padStart(2, '0');
    const m = String(date.getMinutes()).padStart(2, '0');
    return `${h}:${m}`;
  }
}

export function formatCountdown(seconds: number, lang: 'tr' | 'en'): string {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  if (lang === 'tr') {
    return h > 0 ? `${h} sa ${m} dk` : `${m} dk`;
  }
  return h > 0 ? `${h}h ${m}m` : `${m}m`;
}
