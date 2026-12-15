import React from 'react';
import { Heart, MapPin } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useTranslation } from '../../i18n';
import { SIYER_PLACES } from '../../data/siyerPlaces';
import { AudioBar } from '../../components/AudioBar';

export function SiyerDetailScreen({ id }: { id: string }) {
  const { isFavorite, toggleFavorite } = useApp();
  const { lang, t } = useTranslation();

  const place = SIYER_PLACES.find((p) => p.id === id) ?? SIYER_PLACES[0];
  const title = lang === 'tr' ? place.nameTr : place.nameEn;
  const fav = isFavorite(place.id);

  const fullText = `${title}. ${place.topics
    .map((tp) => `${lang === 'tr' ? tp.headingTr : tp.headingEn}. ${lang === 'tr' ? tp.bodyTr : tp.bodyEn}`)
    .join(' ')}`;

  return (
    <div className="space-y-4">
      <div className="refik-navy-card p-4">
        <div className="flex items-start justify-between gap-2">
          <div>
            <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-[10px] font-bold uppercase text-[var(--accent-gold)]">
              {place.region}
            </span>
            <h2 className="mt-1.5 font-serif-title text-xl font-bold text-[var(--accent-gold)]">
              {title}
            </h2>
            <p className="mt-1 text-xs opacity-85">
              {lang === 'tr' ? place.shortTr : place.shortEn}
            </p>
          </div>
          <button
            type="button"
            onClick={() => toggleFavorite(place.id)}
            aria-label={t('favorites')}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10"
          >
            <Heart className={`h-5 w-5 ${fav ? 'fill-[var(--danger)] text-[var(--danger)]' : ''}`} />
          </button>
        </div>

        <div className="mt-3">
          <AudioBar
            label={lang === 'tr' ? 'Anlatımı Dinle' : 'Listen to Story'}
            text={fullText}
            speechLang={lang === 'tr' ? 'tr-TR' : 'en-US'}
          />
        </div>
      </div>

      {/* Table of Contents ("Bu yazıdaki konular") */}
      <section className="refik-card p-3.5">
        <h3 className="mb-2 text-xs font-bold uppercase tracking-wider text-[var(--accent-gold)]">
          {lang === 'tr' ? 'Bu Yazıdaki Konular' : 'Topics in This Guide'}
        </h3>
        <ul className="space-y-1.5 text-xs">
          {place.topics.map((tp, idx) => (
            <li key={idx} className="font-semibold">
              {idx + 1}. {lang === 'tr' ? tp.headingTr : tp.headingEn}
            </li>
          ))}
        </ul>
      </section>

      {/* Sections with per-section audio */}
      {place.topics.map((tp, idx) => (
        <section key={idx} className="refik-card space-y-2 p-4">
          <h3 className="text-sm font-bold text-[var(--accent-gold)]">
            {idx + 1}. {lang === 'tr' ? tp.headingTr : tp.headingEn}
          </h3>
          <p className="text-xs leading-relaxed">
            {lang === 'tr' ? tp.bodyTr : tp.bodyEn}
          </p>
          <AudioBar
            label={lang === 'tr' ? 'Bu Bölümü Dinle' : 'Listen Section'}
            text={lang === 'tr' ? tp.bodyTr : tp.bodyEn}
            speechLang={lang === 'tr' ? 'tr-TR' : 'en-US'}
          />
        </section>
      ))}

      <div className="refik-card flex items-center justify-between p-3 text-xs">
        <span className="flex items-center gap-1 text-[var(--text-secondary)]">
          <MapPin className="h-3.5 w-3.5 text-[var(--accent-gold)]" />
          {place.lat.toFixed(4)}, {place.lng.toFixed(4)}
        </span>
        <span className="text-[11px] font-semibold text-[var(--accent-gold)]">
          {t('source')}: {place.source}
        </span>
      </div>
    </div>
  );
}
