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
  usdToTry: 51.2,
  eurToTry: 55.4,
  updatedAt: 'Çevrimdışı varsayılan',
  isOffline: true,
};

export function getHijriDateString(lang: 'tr' | 'en', date = new Date()): string {
  try {
    const locale = lang === 'tr' ? 'tr-TR-u-ca-islamic-umalqura' : 'en-US-u-ca-islamic-umalqura';
    return new Intl.DateTimeFormat(locale, {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(date);
  } catch {
    const approxYear = Math.floor((date.getFullYear() - 622) * (33 / 32));
    return lang === 'tr' ? `Hicrî ${approxYear}` : `${approxYear} AH`;
  }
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
    return await fetch(url, { signal: controller.signal });
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

export async function getCachedWeatherAndFx(tryNetwork = false): Promise<StatusMetrics> {
  const cached = readCachedMetrics();
  const isOnline = typeof navigator !== 'undefined' ? navigator.onLine !== false : false;
  if (!tryNetwork || !isOnline) {
    return { ...cached, isOffline: true };
  }

  try {
    const [meccaRes, medinaRes, erApiRes] = await Promise.all([
      fetchWithTimeout('https://api.open-meteo.com/v1/forecast?latitude=21.4225&longitude=39.8262&current_weather=true'),
      fetchWithTimeout('https://api.open-meteo.com/v1/forecast?latitude=24.4672&longitude=39.6112&current_weather=true'),
      fetchWithTimeout('https://open.er-api.com/v6/latest/SAR', 7000),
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

    // Automatic fallback to Frankfurter ECB API if primary FX endpoint failed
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
