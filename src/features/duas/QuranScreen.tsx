import React, { useMemo, useState } from 'react';
import { Search, ArrowLeft } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useTranslation } from '../../i18n';
import quranIndex from '../../data/quran/index.json';
import quranFull from '../../data/quran/quran_full.json';

interface SurahMeta {
  number: number;
  nameAr: string;
  nameEn: string;
  revelationType: string;
  ayahCount: number;
}

interface AyahRow {
  n: number;
  ar: string;
  tr: string;
  en: string;
}

const SURAH_LIST = quranIndex as SurahMeta[];
const QURAN_DATA = quranFull as Record<string, AyahRow[]>;

export function QuranScreen() {
  const { settings, updateSettings } = useApp();
  const { lang } = useTranslation();
  const [query, setQuery] = useState('');
  const [selectedSurah, setSelectedSurah] = useState<SurahMeta | null>(null);
  const [arSizePx, setArSizePx] = useState(26);
  const [showMeal, setShowMeal] = useState(true);

  const filtered = useMemo(() => {
    const q = query.trim().toLocaleLowerCase('tr-TR');
    if (!q) return SURAH_LIST;
    return SURAH_LIST.filter(
      (s) =>
        String(s.number) === q ||
        s.nameEn.toLocaleLowerCase('tr-TR').includes(q) ||
        s.nameAr.includes(q)
    );
  }, [query]);

  if (selectedSurah) {
    const ayahs = QURAN_DATA[String(selectedSurah.number)] ?? [];
    return (
      <div className="space-y-3">
        <div className="refik-navy-card flex flex-wrap items-center justify-between gap-2 p-3">
          <button
            type="button"
            onClick={() => setSelectedSurah(null)}
            className="flex items-center gap-1.5 text-xs font-bold text-[var(--accent-gold)]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>{lang === 'tr' ? 'Sure Listesi' : 'All Surahs'}</span>
          </button>

          {/* In-page - TT + zoom & Mushaf/IndoPak switcher */}
          <div className="flex items-center gap-1.5 text-xs">
            <button
              type="button"
              onClick={() => setArSizePx((s) => Math.max(18, s - 3))}
              className="rounded-lg bg-white/10 px-2 py-1 font-bold"
            >
              -
            </button>
            <span className="font-bold text-[var(--accent-gold)]">TT</span>
            <button
              type="button"
              onClick={() => setArSizePx((s) => Math.min(42, s + 3))}
              className="rounded-lg bg-white/10 px-2 py-1 font-bold"
            >
              +
            </button>
            <button
              type="button"
              onClick={() =>
                updateSettings({
                  arabicFont: settings.arabicFont === 'mushaf' ? 'indopak' : 'mushaf',
                })
              }
              className="rounded-lg bg-[var(--accent-gold)] px-2 py-1 text-[10px] font-bold text-[#0F1D3A]"
            >
              {settings.arabicFont === 'mushaf' ? 'Mushaf' : 'IndoPak'}
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between px-1">
          <div>
            <h2 className="font-serif-title text-lg font-bold">
              {selectedSurah.number}. {selectedSurah.nameEn}
            </h2>
            <p className="arabic-text text-xl text-[var(--accent-gold)]">{selectedSurah.nameAr}</p>
          </div>
          <label className="flex items-center gap-1.5 text-xs font-semibold">
            <input
              type="checkbox"
              checked={showMeal}
              onChange={(e) => setShowMeal(e.target.checked)}
              className="accent-[var(--accent-gold)]"
            />
            <span>{lang === 'tr' ? 'Meal' : 'Translation'}</span>
          </label>
        </div>

        <div className="space-y-2.5">
          {ayahs.map((a) => (
            <div key={a.n} className="refik-card p-3.5">
              <div className="mb-1.5 flex items-center justify-between">
                <span className="rounded-full bg-[var(--bg-navy)] px-2 py-0.5 text-[10px] font-bold text-[var(--accent-gold)]">
                  {selectedSurah.number}:{a.n}
                </span>
              </div>
              <p className="arabic-text" style={{ fontSize: `${arSizePx}px` }}>
                {a.ar}
              </p>
              {showMeal && (
                <p className="mt-2 border-t border-[var(--border-subtle)] pt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {lang === 'tr' ? a.tr : a.en}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="refik-navy-card p-4">
        <h2 className="font-serif-title text-lg font-bold text-[var(--accent-gold)]">
          {lang === 'tr' ? 'Kur’an-ı Kerim (114 Sure · İnternetsiz)' : 'Holy Quran (114 Surahs · Offline)'}
        </h2>
        <p className="mt-1 text-xs opacity-85">
          {lang === 'tr'
            ? 'Diyanet Meali, Mushaf ve IndoPak yazı tipi desteğiyle tamamen telefonunuzda.'
            : 'Complete Uthmani script with Turkish Diyanet & English translations bundled offline.'}
        </p>
      </div>

      <div className="refik-card flex items-center gap-2 px-3 py-2">
        <Search className="h-4 w-4 text-[var(--accent-gold)]" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={lang === 'tr' ? 'Sure adı veya numarası ara...' : 'Search surah...'}
          className="w-full bg-transparent text-sm outline-none"
        />
      </div>

      <div className="space-y-1.5">
        {filtered.map((s) => (
          <button
            key={s.number}
            type="button"
            onClick={() => setSelectedSurah(s)}
            className="refik-card flex w-full items-center justify-between p-3 text-left"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--bg-navy)] text-xs font-bold text-[var(--accent-gold)]">
                {s.number}
              </span>
              <div>
                <p className="text-sm font-bold">{s.nameEn}</p>
                <p className="text-[11px] text-[var(--text-secondary)]">
                  {s.ayahCount} {lang === 'tr' ? 'ayet' : 'ayahs'}
                </p>
              </div>
            </div>
            <span className="arabic-text text-lg text-[var(--accent-gold)]">{s.nameAr}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
