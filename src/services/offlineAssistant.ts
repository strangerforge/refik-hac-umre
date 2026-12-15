import type { Language, Madhhab } from '../types/app';
import { FAQ_ITEMS, GLOSSARY_TERMS, IHRAM_INCIDENTS, ILMIHAL_CHAPTERS, KURBAN_RULES } from '../data/library';

export interface AssistantAnswer {
  title: string;
  answer: string;
  source: string;
  isOffline: boolean;
}

export function answerOfflineQuestion(
  query: string,
  madhhab: Madhhab,
  lang: Language
): AssistantAnswer {
  const tokens = query
    .toLocaleLowerCase('tr-TR')
    .replace(/[?!.,'’"]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length >= 2);

  let bestScore = 0;
  let best: AssistantAnswer | null = null;

  const scoreText = (text: string) => {
    const low = text.toLocaleLowerCase('tr-TR');
    let s = 0;
    for (const tok of tokens) {
      if (low.includes(tok)) s += tok.length >= 4 ? 3 : 1;
    }
    return s;
  };

  for (const faq of FAQ_ITEMS) {
    const s = scoreText(`${faq.qTr} ${faq.aTr} ${faq.qEn} ${faq.aEn}`);
    if (s > bestScore) {
      bestScore = s;
      best = {
        title: lang === 'tr' ? faq.qTr : faq.qEn,
        answer: lang === 'tr' ? faq.aTr : faq.aEn,
        source: faq.source,
        isOffline: true,
      };
    }
  }

  for (const inc of IHRAM_INCIDENTS) {
    const s = scoreText(`${inc.titleTr} ${inc.explanationTr} ${inc.titleEn}`);
    if (s > bestScore) {
      bestScore = s;
      best = {
        title: lang === 'tr' ? inc.titleTr : inc.titleEn,
        answer:
          lang === 'tr'
            ? `${madhhab.toUpperCase()}: ${inc.byMadhhab[madhhab].penaltyTr} ${inc.explanationTr}`
            : `${madhhab.toUpperCase()}: ${inc.byMadhhab[madhhab].penaltyEn} ${inc.explanationEn}`,
        source: inc.source,
        isOffline: true,
      };
    }
  }

  for (const ch of ILMIHAL_CHAPTERS) {
    for (const sec of ch.sections) {
      const s = scoreText(`${ch.titleTr} ${sec.headingTr} ${sec.bodyTr} ${sec.headingEn}`);
      if (s > bestScore) {
        bestScore = s;
        best = {
          title: lang === 'tr' ? sec.headingTr : sec.headingEn,
          answer: lang === 'tr' ? sec.bodyTr : sec.bodyEn,
          source: ch.source,
          isOffline: true,
        };
      }
    }
  }

  for (const kr of KURBAN_RULES) {
    const s = scoreText(`${kr.titleTr} ${kr.bodyTr} ${kr.titleEn}`);
    if (s > bestScore) {
      bestScore = s;
      best = {
        title: lang === 'tr' ? kr.titleTr : kr.titleEn,
        answer: lang === 'tr' ? kr.bodyTr : kr.bodyEn,
        source: kr.source,
        isOffline: true,
      };
    }
  }

  for (const gl of GLOSSARY_TERMS) {
    const s = scoreText(`${gl.term} ${gl.meaningTr} ${gl.meaningEn}`);
    if (s > bestScore) {
      bestScore = s;
      best = {
        title: gl.term,
        answer: lang === 'tr' ? gl.meaningTr : gl.meaningEn,
        source: 'Refik Hac & Umre Terimleri Sözlüğü (Diyanet Kaynaklı)',
        isOffline: true,
      };
    }
  }

  if (best && bestScore >= 2) return best;

  return {
    title: lang === 'tr' ? 'Çevrimdışı Rehber Önerisi' : 'Offline Guide Suggestion',
    answer:
      lang === 'tr'
        ? 'Bu soru için çevrimdışı fıkıh kütüphanemizde doğrudan eşleşme bulunamadı. "abdest", "telbiye", "adet", "sabun", "tıraş", "kurban" veya "mikat" gibi anahtar kelimelerle tekrar sorabilir, özel fıkhî durumlarda kafile hocanıza veya Diyanet Fetva Hattına danışabilirsiniz.'
        : 'No exact offline match found. Try keywords like wudu, talbiyah, soap, haircut, sacrifice, or miqat, or consult a qualified scholar for personal rulings.',
    source: 'Diyanet Hac ve Umre İlmihali',
    isOffline: true,
  };
}
