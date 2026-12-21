import React, { useMemo, useState } from 'react';
import { Heart, Search, BookOpen, Sparkles, Fingerprint } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useTranslation } from '../../i18n';
import { DUAS_LIST, type DuaCategory } from '../../data/duas';
import { AudioBar } from '../../components/AudioBar';

const CATS: Array<{ id: 'all' | 'fav' | DuaCategory; tr: string; en: string }> = [
  { id: 'all', tr: 'Tümü', en: 'All' },
  { id: 'fav', tr: 'Favoriler', en: 'Favorites' },
  { id: 'ihram', tr: 'İhram', en: 'Ihram' },
  { id: 'tavaf', tr: 'Tavaf', en: 'Tawaf' },
  { id: 'say', tr: 'Sa’y', en: 'Sa’y' },
  { id: 'arafat_hac', tr: 'Arafat & Hac', en: 'Arafat & Hajj' },
  { id: 'medine', tr: 'Medine', en: 'Medina' },
  { id: 'namaz', tr: 'Namaz', en: 'Prayer' },
  { id: 'kuran_dualari', tr: 'Kur’an Duaları', en: 'Quranic Duas' },
  { id: 'esma_zikir', tr: 'Esmâ Zikirleri', en: 'Asma Invocations' },
];

export function DuasScreen({ initialQuery = '' }: { initialQuery?: string }) {
  const { settings, navigate, isFavorite, toggleFavorite } = useApp();
  const { lang, t } = useTranslation();
  const [topTab, setTopTab] = useState<'umre' | 'hac'>('umre');
  const [cat, setCat] = useState<'all' | 'fav' | DuaCategory>(
    settings.gender === 'female' && settings.femaleSpecialMode ? 'esma_zikir' : 'all'
  );
  const [query, setQuery] = useState(initialQuery);
  const [visibleCount, setVisibleCount] = useState(30);

  const filtered = useMemo(() => {
    const q = query.trim().toLocaleLowerCase('tr-TR');
    return DUAS_LIST.filter((d) => {
      if (d.tab !== 'both' && d.tab !== topTab) return false;
      if (cat === 'fav' && !isFavorite(d.id)) return false;
      if (cat !== 'all' && cat !== 'fav' && d.category !== cat) return false;
      if (!q) return true;
      return `${d.titleTr} ${d.titleEn} ${d.trPronunciation} ${d.trMeaning} ${d.enMeaning}`
        .toLocaleLowerCase('tr-TR')
        .includes(q);
    });
  }, [topTab, cat, query, isFavorite]);

  return (
    <div className="space-y-3.5">
      {/* Quick Spiritual Tools Strip */}
      <div className="grid grid-cols-3 gap-2">
        <button
          type="button"
          onClick={() => navigate('quran')}
          className="refik-navy-card flex flex-col items-center gap-1 p-2.5 text-center"
        >
          <BookOpen className="h-5 w-5 text-[var(--accent-gold)]" />
          <span className="text-[11px] font-bold">
            {lang === 'tr' ? 'Kur’an-ı Kerim' : 'Full Quran'}
          </span>
        </button>
        <button
          type="button"
          onClick={() => navigate('esma')}
          className="refik-navy-card flex flex-col items-center gap-1 p-2.5 text-center"
        >
          <Sparkles className="h-5 w-5 text-[var(--accent-gold)]" />
          <span className="text-[11px] font-bold">
            {lang === 'tr' ? '99 Esmâ' : '99 Names'}
          </span>
        </button>
        <button
          type="button"
          onClick={() => navigate('zikirmatik')}
          className="refik-navy-card flex flex-col items-center gap-1 p-2.5 text-center"
        >
          <Fingerprint className="h-5 w-5 text-[var(--accent-gold)]" />
          <span className="text-[11px] font-bold">Zikirmatik</span>
        </button>
      </div>

      {/* Special State Mode Quick Dhikr Priority Banner */}
      {settings.gender === 'female' && settings.femaleSpecialMode && (
        <section
          role="note"
          className="refik-card border-[var(--badge-farz)] bg-[var(--badge-farz)]/10 p-3 text-xs leading-relaxed"
        >
          <p className="font-bold text-[var(--badge-farz)]">
            {lang === 'tr' ? 'Özel Hâl Modu · Dua & Zikir Öncelikli' : 'Special State · Duas & Dhikr Highlighted'}
          </p>
          <p className="mt-0.5">
            {lang === 'tr'
              ? 'Bu dönemde tüm dualar, istiğfar, salavat ve Esmâ zikirleri tamamen serbesttir. Tüm kategorileri özgürce seçebilirsiniz.'
              : 'All duas, istighfar, salawat, and Asma dhikr are completely permitted during this state.'}
          </p>
        </section>
      )}

      {/* Top One-Tap "Umre | Hac" Segmented Switch */}
      <div className="grid grid-cols-2 rounded-2xl bg-[var(--bg-elevated)] p-1 text-xs font-bold">
        <button
          type="button"
          onClick={() => setTopTab('umre')}
          className={`rounded-xl py-2 transition ${
            topTab === 'umre' ? 'bg-[var(--bg-navy)] text-[var(--accent-gold)] shadow' : ''
          }`}
        >
          {lang === 'tr' ? 'Umre Duaları' : 'Umrah Duas'}
        </button>
        <button
          type="button"
          onClick={() => setTopTab('hac')}
          className={`rounded-xl py-2 transition ${
            topTab === 'hac' ? 'bg-[var(--bg-navy)] text-[var(--accent-gold)] shadow' : ''
          }`}
        >
          {lang === 'tr' ? 'Hac Duaları' : 'Hajj Duas'}
        </button>
      </div>

      {/* Search Bar */}
      <div className="refik-card flex items-center gap-2 px-3 py-2">
        <Search className="h-4 w-4 text-[var(--accent-gold-text)]" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={
            lang === 'tr'
              ? `${DUAS_LIST.length} dua içinde ara...`
              : `Search ${DUAS_LIST.length} duas...`
          }
          className="w-full bg-transparent text-sm outline-none"
        />
      </div>

      {/* Categories (clean touch scroll without visible scrollbar track) */}
      <div className="no-scrollbar flex gap-1.5 overflow-x-auto pb-1 text-xs">
        {CATS.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => setCat(c.id)}
            className={`shrink-0 rounded-full px-3.5 py-1.5 font-bold transition-colors ${
              cat === c.id
                ? 'bg-[var(--accent-gold)] text-[#0F1D3A] shadow-xs'
                : 'border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-primary)]'
            }`}
          >
            {c[lang]}
          </button>
        ))}
      </div>

      {/* Dua Cards */}
      <div className="space-y-3">
        {filtered.slice(0, visibleCount).map((dua) => {
          const fav = isFavorite(dua.id);
          return (
            <article key={dua.id} className="refik-card space-y-3 p-4">
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-serif-title text-base font-bold">
                  {lang === 'tr' ? dua.titleTr : dua.titleEn}
                </h3>
                <button
                  type="button"
                  onClick={() => toggleFavorite(dua.id)}
                  aria-label={t('favorites')}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-page)]"
                >
                  <Heart
                    className={`h-4 w-4 ${
                      fav ? 'fill-[var(--danger)] text-[var(--danger)]' : 'text-[var(--text-secondary)]'
                    }`}
                  />
                </button>
              </div>

              <p className="arabic-text w-full rounded-xl border border-[var(--navy-border)] bg-[var(--bg-navy)] p-3.5 text-xl text-[#F7F3EA]">
                {dua.arabic}
              </p>

              <div className="space-y-2">
                <div>
                  <p className="text-xs font-bold text-[var(--accent-gold-text)]">
                    {t('pronunciation')}
                  </p>
                  <p className="mt-0.5 text-xs italic leading-relaxed">
                    {lang === 'tr' ? dua.trPronunciation : dua.enPronunciation}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-bold text-[var(--accent-gold-text)]">
                    {t('meaning')}
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed">
                    {lang === 'tr' ? dua.trMeaning : dua.enMeaning}
                  </p>
                </div>
              </div>

              {/* Compact side-by-side Audio Controls (zero clipping on 360-390px) */}
              <div className="grid grid-cols-2 gap-2">
                <AudioBar
                  label={lang === 'tr' ? 'Arapça' : 'Arabic'}
                  text={dua.arabic}
                  speechLang="ar-SA"
                  embeddedAudioId={dua.embeddedAudioId}
                  compact
                  hideSpeed
                />
                <AudioBar
                  label={lang === 'tr' ? 'Anlamı' : 'Meaning'}
                  text={lang === 'tr' ? dua.trMeaning : dua.enMeaning}
                  speechLang={lang === 'tr' ? 'tr-TR' : 'en-US'}
                  compact
                />
              </div>

              <p className="text-xs text-[var(--text-secondary)]">
                {t('source')}: {dua.source}
              </p>
            </article>
          );
        })}
      </div>

      {filtered.length > visibleCount && (
        <button
          type="button"
          onClick={() => setVisibleCount((v) => v + 30)}
          className="refik-navy-btn w-full py-3 text-xs"
        >
          {lang === 'tr'
            ? `Daha fazla dua göster (${filtered.length - visibleCount} kaldı)`
            : `Show more (${filtered.length - visibleCount} left)`}
        </button>
      )}
    </div>
  );
}
