import { storage } from './storage';

export interface StatusMetrics {
  meccaTempC: number;
  medinaTempC: number;
  sarToTry: number;
  usdToTry: number;
  eurToTry: number;
  updatedAt: string;
  isOffline: boolean;
}

const DEFAULT_METRICS: StatusMetrics = {
  meccaTempC: 32,
  medinaTempC: 27,
  sarToTry: 13.66,
  usdToTry: 51.26,
  eurToTry: 55.17,
  updatedAt: 'Çevrimdışı varsayılan',
  isOffline: true,
};

const HIJRI_MONTHS_TR = [
  'Muharrem',
  'Safer',
  'Rebiülevvel',
  'Rebiülahir',
  'Cemaziyelevvel',
  'Cemaziyelahir',
  'Recep',
  'Şaban',
  'Ramazan',
  'Şevval',
  'Zilkade',
  'Zilhicce',
] as const;

const HIJRI_MONTHS_EN = [
  'Muharram',
  'Safar',
  "Rabi' al-Awwal",
  "Rabi' al-Thani",
  'Jumada al-Ula',
  'Jumada al-Thani',
  'Rajab',
  "Sha'ban",
  'Ramadan',
  'Shawwal',
  "Dhu al-Qi'dah",
  'Dhu al-Hijjah',
] as const;

function gregorianToHijriFallback(date: Date): { day: number; month: number; year: number } {
  const y = date.getFullYear();
  const m = date.getMonth() + 1;
  const day = date.getDate();
  const jd =
    Math.floor((1461 * (y + 4800 + Math.floor((m - 14) / 12))) / 4) +
    Math.floor((367 * (m - 2 - 12 * Math.floor((m - 14) / 12))) / 12) -
    Math.floor((3 * Math.floor((y + 4900 + Math.floor((m - 14) / 12)) / 100)) / 4) +
    day -
    32075;
  let l = jd - 1948440 + 10632;
  const n = Math.floor((l - 1) / 10631);
  l = l - 10631 * n + 354;
  const j =
    Math.floor((10985 - l) / 5316) * Math.floor((50 * l) / 17719) +
    Math.floor(l / 5670) * Math.floor((43 * l) / 15238);
  l =
    l -
    Math.floor((30 - j) / 15) * Math.floor((17719 * j) / 50) -
    Math.floor(j / 16) * Math.floor((15238 * j) / 43) +
    29;
  const month = Math.floor((24 * l) / 709);
  const hDay = l - Math.floor((709 * month) / 24);
  const year = 30 * n + j - 30;
  return { day: hDay, month, year };
}

export function getHijriDateString(lang: 'tr' | 'en', date = new Date()): string {
  let parts: { day: number; month: number; year: number } | null = null;

  try {
    // Extract ONLY numeric Umm al-Qura fields to avoid broken Android WebView ICU month/era strings (e.g. "MÖ 07 Temmuz 1448")
    const formatted = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn', {
      day: 'numeric',
      month: 'numeric',
      year: 'numeric',
    }).formatToParts(date);

    const day = Number(formatted.find((p) => p.type === 'day')?.value);
    const month = Number(formatted.find((p) => p.type === 'month')?.value);
    const year = Number(formatted.find((p) => p.type === 'year')?.value);

    if (
      Number.isInteger(day) &&
      day >= 1 &&
      day <= 30 &&
      Number.isInteger(month) &&
      month >= 1 &&
      month <= 12 &&
      Number.isInteger(year) &&
      year >= 1300 &&
      year <= 1700
    ) {
      parts = { day, month, year };
    }
  } catch {
    parts = null;
  }

  if (!parts) {
    parts = gregorianToHijriFallback(date);
  }

  const monthName =
    lang === 'tr' ? HIJRI_MONTHS_TR[parts.month - 1] : HIJRI_MONTHS_EN[parts.month - 1];
  return lang === 'tr'
    ? `${parts.day} ${monthName} ${parts.year}`
    : `${parts.day} ${monthName} ${parts.year} AH`;
}

export function readCachedMetrics(): StatusMetrics {
  return {
    ...DEFAULT_METRICS,
    ...storage.get<Partial<StatusMetrics>>('weather_fx_cache', {}),
  };
}

async function fetchWithTimeout(
  url: string,
  timeoutMs = 6000
): Promise<Response | null> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { signal: controller.signal, cache: 'no-store' });
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

interface IntradayRateEntry {
  Buying?: number | string;
  Selling?: number | string;
}

interface IntradayFxPayload {
  Update_Date?: string;
  SAR?: IntradayRateEntry;
  USD?: IntradayRateEntry;
  EUR?: IntradayRateEntry;
}

function parseRateValue(entry?: IntradayRateEntry): number | null {
  const raw = entry?.Selling ?? entry?.Buying;
  if (typeof raw === 'number' && Number.isFinite(raw) && raw > 0) return raw;
  if (typeof raw === 'string') {
    const normalized = raw.replace(/\s+/g, '').replace(',', '.');
    const parsed = Number(normalized);
    if (Number.isFinite(parsed) && parsed > 0) return parsed;
  }
  return null;
}

function extractTimeHHMM(rawDate?: string): string | null {
  if (!rawDate) return null;
  const match = rawDate.match(/(\d{2}:\d{2})/);
  return match ? match[1] : null;
}

export async function getCachedWeatherAndFx(tryNetwork = false): Promise<StatusMetrics> {
  const cached = readCachedMetrics();
  const isOnline = typeof navigator !== 'undefined' ? navigator.onLine !== false : false;
  if (!tryNetwork || !isOnline) {
    return { ...cached, isOffline: true };
  }

  try {
    const cacheBust = Date.now();
    const [meccaRes, medinaRes, intradayRes] = await Promise.all([
      fetchWithTimeout('https://api.open-meteo.com/v1/forecast?latitude=21.4225&longitude=39.8262&current_weather=true'),
      fetchWithTimeout('https://api.open-meteo.com/v1/forecast?latitude=24.4672&longitude=39.6112&current_weather=true'),
      fetchWithTimeout(`https://finans.truncgil.com/v4/today.json?t=${cacheBust}`, 7000),
    ]);

    let anyUpdated = false;
    let fxUpdated = false;
    const next: StatusMetrics = {
      ...cached,
      isOffline: false,
      updatedAt: new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' }),
    };

    if (meccaRes?.ok) {
      const m = (await meccaRes.json()) as { current_weather?: { temperature?: number } };
      if (typeof m.current_weather?.temperature === 'number') {
        next.meccaTempC = Math.round(m.current_weather.temperature);
        anyUpdated = true;
      }
    }
    if (medinaRes?.ok) {
      const md = (await medinaRes.json()) as { current_weather?: { temperature?: number } };
      if (typeof md.current_weather?.temperature === 'number') {
        next.medinaTempC = Math.round(md.current_weather.temperature);
        anyUpdated = true;
      }
    }

    // 1) Primary: Intraday minute-by-minute market rates (SAR, USD, EUR -> TRY)
    if (intradayRes?.ok) {
      try {
        const intraday = (await intradayRes.json()) as IntradayFxPayload;
        const sar = parseRateValue(intraday.SAR);
        const usd = parseRateValue(intraday.USD);
        const eur = parseRateValue(intraday.EUR);
        if (sar || usd || eur) {
          if (sar) next.sarToTry = Number(sar.toFixed(2));
          if (usd) next.usdToTry = Number(usd.toFixed(2));
          if (eur) next.eurToTry = Number(eur.toFixed(2));
          if (!sar && usd) {
            next.sarToTry = Number((usd / 3.75).toFixed(2));
          }
          const feedTime = extractTimeHHMM(intraday.Update_Date);
          if (feedTime) {
            next.updatedAt = feedTime;
          }
          anyUpdated = true;
          fxUpdated = true;
        }
      } catch {
        // Fall through to secondary FX provider
      }
    }

    // 2) Secondary fallback: open.er-api.com (daily SAR/USD/EUR)
    if (!fxUpdated) {
      const erApiRes = await fetchWithTimeout('https://open.er-api.com/v6/latest/SAR', 7000);
      if (erApiRes?.ok) {
        const er = (await erApiRes.json()) as {
          rates?: { TRY?: number; USD?: number; EUR?: number };
        };
        if (typeof er.rates?.TRY === 'number' && er.rates.TRY > 0) {
          next.sarToTry = Number(er.rates.TRY.toFixed(2));
          if (typeof er.rates.USD === 'number' && er.rates.USD > 0) {
            next.usdToTry = Number((er.rates.TRY / er.rates.USD).toFixed(2));
          } else {
            next.usdToTry = Number((er.rates.TRY * 3.75).toFixed(2));
          }
          if (typeof er.rates.EUR === 'number' && er.rates.EUR > 0) {
            next.eurToTry = Number((er.rates.TRY / er.rates.EUR).toFixed(2));
          }
          anyUpdated = true;
          fxUpdated = true;
        }
      }
    }

    // 3) Tertiary fallback: Frankfurter ECB API
    if (!fxUpdated) {
      const fxRes = await fetchWithTimeout(
        'https://api.frankfurter.app/latest?from=USD&to=TRY,EUR',
        7000
      );
      if (fxRes?.ok) {
        const fx = (await fxRes.json()) as { rates?: { TRY?: number; EUR?: number } };
        if (typeof fx.rates?.TRY === 'number' && fx.rates.TRY > 0) {
          next.usdToTry = Number(fx.rates.TRY.toFixed(2));
          next.sarToTry = Number((fx.rates.TRY / 3.75).toFixed(2));
          if (typeof fx.rates.EUR === 'number' && fx.rates.EUR > 0) {
            next.eurToTry = Number((fx.rates.TRY / fx.rates.EUR).toFixed(2));
          }
          anyUpdated = true;
        }
      }
    }

    if (!anyUpdated) {
      return { ...cached, isOffline: true };
    }

    storage.set('weather_fx_cache', next);
    return next;
  } catch {
    return { ...cached, isOffline: true };
  }
}
