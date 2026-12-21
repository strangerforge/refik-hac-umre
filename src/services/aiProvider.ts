import type { AppSettings, Gender, Language, Madhhab } from '../types/app';

export const GEMINI_MODEL = 'gemini-2.5-flash';
export const GEMINI_ENDPOINT = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent`;
export const OPENAI_DEFAULT_ENDPOINT = 'https://api.openai.com/v1/chat/completions';
export const AI_TIMEOUT_MS = 15_000;

export type ResolvedAiProvider = 'gemini' | 'openai' | null;

export interface AiCallResult {
  ok: boolean;
  provider?: 'gemini' | 'openai';
  text?: string;
  error?: 'offline' | 'no_key' | 'timeout' | 'http_error' | 'network_error' | 'empty';
  status?: number;
}

export function resolveAiProvider(
  settings: Pick<AppSettings, 'aiProvider' | 'geminiApiKey' | 'byokApiKey'>
): ResolvedAiProvider {
  const pref = settings.aiProvider ?? 'auto';
  const hasGemini = Boolean(settings.geminiApiKey?.trim());
  const hasOpenAi = Boolean(settings.byokApiKey?.trim());

  if (pref === 'gemini') return hasGemini ? 'gemini' : hasOpenAi ? 'openai' : null;
  if (pref === 'openai') return hasOpenAi ? 'openai' : hasGemini ? 'gemini' : null;
  if (hasGemini) return 'gemini';
  if (hasOpenAi) return 'openai';
  return null;
}

async function callGemini(
  apiKey: string,
  systemPrompt: string,
  userPrompt: string,
  timeoutMs = AI_TIMEOUT_MS
): Promise<AiCallResult> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(GEMINI_ENDPOINT, {
      method: 'POST',
      signal: controller.signal,
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': apiKey.trim(),
      },
      body: JSON.stringify({
        systemInstruction: {
          parts: [{ text: systemPrompt }],
        },
        contents: [
          {
            role: 'user',
            parts: [{ text: userPrompt }],
          },
        ],
        generationConfig: {
          temperature: 0.4,
        },
      }),
    });
    if (!res.ok) {
      return { ok: false, provider: 'gemini', error: 'http_error', status: res.status };
    }
    const json = await res.json();
    const parts = json?.candidates?.[0]?.content?.parts;
    const text = Array.isArray(parts)
      ? parts.map((p: { text?: string }) => p?.text ?? '').join('').trim()
      : '';
    if (!text) return { ok: false, provider: 'gemini', error: 'empty' };
    return { ok: true, provider: 'gemini', text };
  } catch (err) {
    const isTimeout = err instanceof Error && err.name === 'AbortError';
    return { ok: false, provider: 'gemini', error: isTimeout ? 'timeout' : 'network_error' };
  } finally {
    clearTimeout(timer);
  }
}

async function callOpenAiCompatible(
  apiKey: string,
  endpoint: string,
  systemPrompt: string,
  userPrompt: string,
  timeoutMs = AI_TIMEOUT_MS
): Promise<AiCallResult> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(endpoint || OPENAI_DEFAULT_ENDPOINT, {
      method: 'POST',
      signal: controller.signal,
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey.trim()}`,
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt },
        ],
      }),
    });
    if (!res.ok) {
      return { ok: false, provider: 'openai', error: 'http_error', status: res.status };
    }
    const json = await res.json();
    const text = (json?.choices?.[0]?.message?.content ?? '').trim();
    if (!text) return { ok: false, provider: 'openai', error: 'empty' };
    return { ok: true, provider: 'openai', text };
  } catch (err) {
    const isTimeout = err instanceof Error && err.name === 'AbortError';
    return { ok: false, provider: 'openai', error: isTimeout ? 'timeout' : 'network_error' };
  } finally {
    clearTimeout(timer);
  }
}

export interface AssistantContextOptions {
  gender?: Gender;
  femaleSpecialMode?: boolean;
}

export async function askAiAssistant(
  question: string,
  settings: Pick<AppSettings, 'aiProvider' | 'geminiApiKey' | 'byokApiKey' | 'byokEndpoint'>,
  madhhab: Madhhab,
  lang: Language,
  timeoutMs = AI_TIMEOUT_MS,
  context?: AssistantContextOptions
): Promise<AiCallResult> {
  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    return { ok: false, error: 'offline' };
  }
  const provider = resolveAiProvider(settings);
  if (!provider) return { ok: false, error: 'no_key' };

  const genderHintTr =
    context?.gender === 'female'
      ? context.femaleSpecialMode
        ? ' Kullanıcı kadın ve özel hâl (hayız/nifas) modu açık; ilgili fıkhî hükümlere özellikle dikkat et.'
        : ' Kullanıcı kadın; gerektiğinde kadınlara özel fıkhî ayrımları belirt.'
      : context?.gender === 'male'
      ? ' Kullanıcı erkek.'
      : '';
  const genderHintEn =
    context?.gender === 'female'
      ? context.femaleSpecialMode
        ? ' User is female with Special State Mode active; pay careful attention to related fiqh rulings.'
        : ' User is female; mention female-specific rulings when relevant.'
      : context?.gender === 'male'
      ? ' User is male.'
      : '';

  const systemPrompt =
    lang === 'tr'
      ? `Diyanet İşleri Başkanlığı hac ve umre fıkhına uygun şekilde, ${madhhab} mezhebi esas alınarak sade, kısa ve güvenilir Türkçe yanıt ver.${genderHintTr}`
      : `Answer concisely in English following Diyanet Hajj & Umrah fiqh for the ${madhhab} madhhab.${genderHintEn}`;

  if (provider === 'gemini') {
    return callGemini(settings.geminiApiKey ?? '', systemPrompt, question, timeoutMs);
  }
  return callOpenAiCompatible(
    settings.byokApiKey,
    settings.byokEndpoint,
    systemPrompt,
    question,
    timeoutMs
  );
}

export type TranslateDirection = 'to_ar' | 'from_ar';

export async function translateWithAi(
  phrase: string,
  settings: Pick<AppSettings, 'aiProvider' | 'geminiApiKey' | 'byokApiKey' | 'byokEndpoint'>,
  lang: Language,
  timeoutMs = AI_TIMEOUT_MS,
  direction: TranslateDirection = 'to_ar'
): Promise<AiCallResult> {
  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    return { ok: false, error: 'offline' };
  }
  const provider = resolveAiProvider(settings);
  if (!provider) return { ok: false, error: 'no_key' };

  const systemPrompt =
    lang === 'tr'
      ? direction === 'to_ar'
        ? 'Verilen Türkçe cümleyi Suudi Arabistan günlük Arapçasına sade biçimde çevir; önce Arapça yazıyı, hemen altına Türkçe okunuşunu yaz.'
        : 'Verilen Arapça cümleyi sade ve doğal Türkçeye çevir.'
      : direction === 'to_ar'
      ? 'Translate the English sentence into everyday Saudi Arabic and include phonetic pronunciation.'
      : 'Translate the Arabic sentence into clear, natural English.';

  if (provider === 'gemini') {
    return callGemini(settings.geminiApiKey ?? '', systemPrompt, phrase, timeoutMs);
  }
  return callOpenAiCompatible(
    settings.byokApiKey,
    settings.byokEndpoint,
    systemPrompt,
    phrase,
    timeoutMs
  );
}
