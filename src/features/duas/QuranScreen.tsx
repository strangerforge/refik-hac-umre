import React, { useEffect, useMemo, useState } from 'react';
import { Search, ArrowLeft } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useTranslation } from '../../i18n';
import { getSpecialStateQuranBanner } from '../../data/specialStateNotes';
import { AudioBar, stopAllAudio } from '../../components/AudioBar';
import quranIndex from '../../data/quran/index.json';

export interface SurahMeta {
  number: number;
  nameAr: string;
  nameTr: string;
  nameEn: string;
  revelationType: string;
  ayahCount: number;
}

export interface AyahRow {
  n: number;
  ar: string;
  trLit: string;
  tr: string;
  en: string;
}

interface SurahFilePayload extends SurahMeta {
  ayahs: AyahRow[];
}

const SURAH_LIST = quranIndex as SurahMeta[];
const surahCache = new Map<number, AyahRow[]>();

function normalizeSearch(value: string): string {
  return value
    .toLocaleLowerCase('tr-TR')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[‘’'`]/g, '')
    .replace(/ı/g, 'i')
    .trim();
}

export function QuranScreen() {
  const { settings, updateSettings } = useApp();
  const { lang } = useTranslation();
  const [query, setQuery] = useState('');
  const [selectedSurah, setSelectedSurah] = useState<SurahMeta | null>(null);
  const [ayahs, setAyahs] = useState<AyahRow[]>([]);
  const [loadingSurah, setLoadingSurah] = useState(false);
  const [loadError, setLoadError] = useState('');
  const [arSizePx, setArSizePx] = useState(26);
  const [showArabic, setShowArabic] = useState(true);
  const [showTranslit, setShowTranslit] = useState(true);
  const [showMeal, setShowMeal] = useState(true);

  useEffect(() => {
    return () => {
      void stopAllAudio();
    };
  }, []);

  useEffect(() => {
    if (!selectedSurah) {
      setAyahs([]);
      setLoadError('');
      return;
    }
    const cached = surahCache.get(selectedSurah.number);
    if (cached) {
      setAyahs(cached);
      setLoadingSurah(false);
      setLoadError('');
      return;
    }

    let cancelled = false;
    setLoadingSurah(true);
    setLoadError('');
    const pad = String(selectedSurah.number).padStart(3, '0');
    fetch(`./data/quran/surah-${pad}.json`)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json() as Promise<SurahFilePayload>;
      })
      .then((data) => {
        if (cancelled) return;
        const list = Array.isArray(data.ayahs) ? data.ayahs : [];
        surahCache.set(selectedSurah.number, list);
        setAyahs(list);
        setLoadingSurah(false);
      })
      .catch(() => {
        if (cancelled) return;
        setLoadingSurah(false);
        setLoadError(
          lang === 'tr'
            ? 'Sure verisi yüklenemedi. Lütfen tekrar deneyin.'
            : 'Could not load surah data. Please try again.'
        );
      });

    return () => {
      cancelled = true;
    };
  }, [selectedSurah, lang]);

  const filtered = useMemo(() => {
    const raw = query.trim();
    if (!raw) return SURAH_LIST;
    const norm = normalizeSearch(raw);
    return SURAH_LIST.filter(
      (s) =>
        String(s.number) === norm ||
        normalizeSearch(s.nameTr).includes(norm) ||
        normalizeSearch(s.nameEn).includes(norm) ||
        s.nameAr.includes(raw)
    );
  }, [query]);

  if (selectedSurah) {
    const surahTitle = lang === 'tr' ? selectedSurah.nameTr : selectedSurah.nameEn;
    return (
      <div className="space-y-3">
        <div className="refik-navy-card flex flex-wrap items-center justify-between gap-2 p-3">
          <button
            type="button"
            onClick={() => {
              void stopAllAudio();
              setSelectedSurah(null);
            }}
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

        <div className="flex flex-wrap items-center justify-between gap-2 px-1">
          <div>
            <h2 className="font-serif-title text-lg font-bold">
              {selectedSurah.number}. {surahTitle}
            </h2>
            <p className="text-[11px] text-[var(--text-secondary)]">
              {selectedSurah.revelationType} · {selectedSurah.ayahCount}{' '}
              {lang === 'tr' ? 'ayet' : 'ayahs'}
            </p>
          </div>
          <p className="arabic-text text-xl text-[var(--accent-gold)]">{selectedSurah.nameAr}</p>
        </div>

        {/* 3 Independent View Toggle Pills: Arapça | Türkçe Okunuş | Meal */}
        <div className="grid grid-cols-3 gap-1.5 text-xs font-bold">
          <button
            type="button"
            aria-pressed={showArabic}
            onClick={() => setShowArabic((v) => !v)}
            className={`rounded-xl py-2 transition-colors ${
              showArabic
                ? 'bg-[var(--bg-navy)] text-[var(--accent-gold)]'
                : 'refik-card text-[var(--text-secondary)]'
            }`}
          >
            {lang === 'tr' ? 'Arapça' : 'Arabic'}
          </button>
          <button
            type="button"
            aria-pressed={showTranslit}
            onClick={() => setShowTranslit((v) => !v)}
            className={`rounded-xl py-2 transition-colors ${
              showTranslit
                ? 'bg-[var(--bg-navy)] text-[var(--accent-gold)]'
                : 'refik-card text-[var(--text-secondary)]'
            }`}
          >
            {lang === 'tr' ? 'Türkçe Okunuş' : 'Transliteration'}
          </button>
          <button
            type="button"
            aria-pressed={showMeal}
            onClick={() => setShowMeal((v) => !v)}
            className={`rounded-xl py-2 transition-colors ${
              showMeal
                ? 'bg-[var(--bg-navy)] text-[var(--accent-gold)]'
                : 'refik-card text-[var(--text-secondary)]'
            }`}
          >
            {lang === 'tr' ? 'Meal' : 'Translation'}
          </button>
        </div>

        {loadingSurah && (
          <div className="refik-card p-6 text-center text-xs text-[var(--text-secondary)]">
            {lang === 'tr' ? 'Sure yükleniyor...' : 'Loading surah...'}
          </div>
        )}

        {loadError && (
          <div className="refik-card p-4 text-center text-xs text-[var(--danger)]">{loadError}</div>
        )}

        {!loadingSurah && !loadError && (
          <div className="space-y-2.5">
            {ayahs.map((a) => (
              <div key={a.n} className="refik-card space-y-2 p-3.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-[var(--bg-navy)] px-2 py-0.5 text-[10px] font-bold text-[var(--accent-gold)]">
                    {selectedSurah.number}:{a.n}
                  </span>
                  <AudioBar
                    label={lang === 'tr' ? 'Dinle' : 'Listen'}
                    text={a.ar}
                    speechLang="ar-SA"
                    compact
                    hideSpeed
                  />
                </div>
                {showArabic && (
                  <p className="arabic-text" style={{ fontSize: `${arSizePx}px` }}>
                    {a.ar}
                  </p>
                )}
                {showTranslit && a.trLit && (
                  <p className="text-xs italic leading-relaxed text-[var(--accent-gold-text)]">
                    {a.trLit}
                  </p>
                )}
                {showMeal && (
                  <p className="border-t border-[var(--border-subtle)] pt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {lang === 'tr' ? a.tr : a.en || a.tr}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}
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
            ? 'Türkçe sure adları, ayet ayet Türkçe okunuş, Diyanet Meali ve sesli dinleme desteğiyle telefonunuzda.'
            : 'Complete Uthmani script with transliteration, Diyanet TR & EN translations, and per-ayah audio.'}
        </p>
      </div>

      {settings.gender === 'female' && settings.femaleSpecialMode && (
        <section
          role="note"
          className="refik-card border-[var(--badge-farz)] bg-[var(--badge-farz)]/10 p-3 text-xs leading-relaxed"
        >
          <p>{getSpecialStateQuranBanner(settings.madhhab, lang)}</p>
        </section>
      )}

      <div className="refik-card flex items-center gap-2 px-3 py-2">
        <Search className="h-4 w-4 text-[var(--accent-gold)]" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={
            lang === 'tr'
              ? 'Sure adı (Fâtiha, Yâsîn...) veya numarası ara...'
              : 'Search surah name or number...'
          }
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
                <p className="text-sm font-bold">{lang === 'tr' ? s.nameTr : s.nameEn}</p>
                <p className="text-[11px] text-[var(--text-secondary)]">
                  {s.revelationType} · {s.ayahCount} {lang === 'tr' ? 'ayet' : 'ayahs'}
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
