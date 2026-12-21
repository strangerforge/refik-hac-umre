import type { Language, Madhhab } from '../types/app';

export const MADHHAB_LABELS_TR: Record<Madhhab, string> = {
  hanefi: 'Hanefî',
  safii: 'Şâfiî',
  maliki: 'Mâlikî',
  hanbeli: 'Hanbelî',
};

export function getSpecialStateGuideBanner(madhhab: Madhhab, lang: Language): string {
  const m = MADHHAB_LABELS_TR[madhhab];
  if (lang === 'en') {
    const quranRule =
      madhhab === 'maliki'
        ? 'Maliki notes allow reciting Quran without touching the Mushaf during special state; Tawaf still awaits purity.'
        : `Under the ${m} view, entering Ihram, intention, Talbiyah, duas, and dhikr are permitted; Tawaf of the Kaaba waits until purity is restored.`;
    return `Special State Mode is active (${m}). ${quranRule}`;
  }
  const extra =
    madhhab === 'hanefi'
      ? 'Hanefî mezhebine göre ihram niyeti, telbiye, dua ve zikir serbesttir; tavaf temizleninceye kadar bekletilir.'
      : madhhab === 'safii'
      ? 'Şâfiî mezhebine göre ihram, telbiye, dua ve zikir serbesttir; Kâbe tavafı için temizlik şarttır.'
      : madhhab === 'maliki'
      ? 'Mâlikî mezhebine göre ihram, telbiye, dua ve zikir serbesttir; tavaf temizleninceye kadar ertelenir.'
      : 'Hanbelî mezhebine göre ihram, telbiye, dua ve zikir serbesttir; tavaf temizleninceye kadar bekletilir.';
  return `Özel Hâl Modu açık (${m}). ${extra} (Kaynak: Diyanet Hac ve Umre İlmihali)`;
}

export function getSpecialStateQuranBanner(madhhab: Madhhab, lang: Language): string {
  const m = MADHHAB_LABELS_TR[madhhab];
  if (lang === 'en') {
    if (madhhab === 'maliki') {
      return `Special State Mode (${m}): Reciting memorized Quran (or reading without touching a physical Mushaf) is permitted in Maliki fiqh. Duas and dhikr are always free.`;
    }
    return `Special State Mode (${m}): In ${m} fiqh, reciting Quran verses as worship is paused until purity; however, dua-intended verses (e.g., Rabbana), Turkish translation/reflection, and dhikr are permitted.`;
  }
  if (madhhab === 'maliki') {
    return `Özel Hâl Modu (${m}): Mâlikî mezhebine göre Mushaf’a dokunmadan ezberden veya ekrandan Kur’an okumaya ruhsat vardır; meal, dua ve zikir her zaman serbesttir. (Kaynak: Diyanet İlmihali)`;
  }
  return `Özel Hâl Modu (${m}): ${m} mezhebine göre ibadet kastıyla Kur’an tilaveti temizleninceye kadar bekletilir; ancak dua niyetiyle okunan ayetler (ör. Rabbenâ âtinâ), Türkçe meal incelemek, tesbih ve zikir serbesttir. (Kaynak: Diyanet İlmihali)`;
}
