import React, { useMemo, useState } from 'react';
import { ChevronDown, ChevronUp, Search, AlertTriangle, MapPin } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useTranslation } from '../../i18n';
import {
  FAQ_ITEMS,
  GLOSSARY_TERMS,
  IHRAM_INCIDENTS,
  ILMIHAL_CHAPTERS,
  KURBAN_RULES,
  MIKAT_POINTS,
  POST_UMRAH_SECTIONS,
  evaluateIhramIncident,
} from '../../data/library';

export function IlmihalScreen() {
  const { lang, t } = useTranslation();
  const [openId, setOpenId] = useState<string>(ILMIHAL_CHAPTERS[0].id);

  return (
    <div className="space-y-3">
      <div className="refik-navy-card p-4">
        <h2 className="font-serif-title text-lg font-bold text-[var(--accent-gold)]">
          {lang === 'tr' ? 'Diyanet Hac ve Umre İlmihali' : 'Diyanet Hajj & Umrah Fiqh Guide'}
        </h2>
        <p className="mt-1 text-xs opacity-85">
          {lang === 'tr'
            ? 'Diyanet İşleri Başkanlığı kaynaklarına dayalı sistematik fıkıh rehberi.'
            : 'Structured fiqh reference based on Diyanet publications.'}
        </p>
      </div>
      {ILMIHAL_CHAPTERS.map((ch) => {
        const open = openId === ch.id;
        return (
          <div key={ch.id} className="refik-card overflow-hidden">
            <button
              type="button"
              onClick={() => setOpenId(open ? '' : ch.id)}
              className="flex w-full items-center justify-between gap-2 p-3.5 text-left"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--accent-gold)] text-xs font-extrabold text-[#0F1D3A]">
                  {ch.num}
                </span>
                <div>
                  <p className="text-sm font-bold">{lang === 'tr' ? ch.titleTr : ch.titleEn}</p>
                  <p className="text-xs text-[var(--text-secondary)]">
                    {lang === 'tr' ? ch.summaryTr : ch.summaryEn}
                  </p>
                </div>
              </div>
              {open ? <ChevronUp className="h-4 w-4 shrink-0" /> : <ChevronDown className="h-4 w-4 shrink-0" />}
            </button>
            {open && (
              <div className="space-y-3 border-t border-[var(--border-subtle)] p-4 text-xs leading-relaxed">
                {ch.sections.map((sec, i) => (
                  <div key={i}>
                    <h4 className="font-bold text-[var(--accent-gold)]">
                      {lang === 'tr' ? sec.headingTr : sec.headingEn}
                    </h4>
                    <p className="mt-1">{lang === 'tr' ? sec.bodyTr : sec.bodyEn}</p>
                  </div>
                ))}
                <p className="text-[11px] text-[var(--text-secondary)]">
                  {t('source')}: {ch.source}
                </p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

export function FaqScreen() {
  const { lang, t } = useTranslation();
  const [query, setQuery] = useState('');
  const [cat, setCat] = useState<string>('all');

  const items = useMemo(() => {
    const q = query.trim().toLocaleLowerCase('tr-TR');
    return FAQ_ITEMS.filter((item) => {
      if (cat !== 'all' && item.category !== cat) return false;
      if (!q) return true;
      return `${item.qTr} ${item.aTr} ${item.qEn} ${item.aEn}`.toLocaleLowerCase('tr-TR').includes(q);
    });
  }, [query, cat]);

  return (
    <div className="space-y-3">
      <div className="refik-card flex items-center gap-2 px-3 py-2">
        <Search className="h-4 w-4 text-[var(--accent-gold)]" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={lang === 'tr' ? 'Soru veya kelime ara (abdest, adet, sabun)...' : 'Search FAQ...'}
          className="w-full bg-transparent text-sm outline-none"
        />
      </div>
      <div className="flex gap-1.5 overflow-x-auto pb-1 text-xs">
        {[
          { id: 'all', tr: 'Tümü', en: 'All' },
          { id: 'ihram', tr: 'İhram', en: 'Ihram' },
          { id: 'tavaf', tr: 'Tavaf', en: 'Tawaf' },
          { id: 'say', tr: 'Sa’y', en: 'Sa’y' },
          { id: 'kadin', tr: 'Kadınlar', en: 'Women' },
          { id: 'yolculuk', tr: 'Yolculuk', en: 'Travel' },
        ].map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => setCat(c.id)}
            className={`shrink-0 rounded-full px-3 py-1 font-bold ${
              cat === c.id ? 'bg-[var(--bg-navy)] text-[var(--accent-gold)]' : 'refik-card'
            }`}
          >
            {c[lang]}
          </button>
        ))}
      </div>
      <div className="space-y-2.5">
        {items.map((item) => (
          <div key={item.id} className="refik-card p-3.5">
            <h3 className="text-sm font-bold">{lang === 'tr' ? item.qTr : item.qEn}</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-primary)]">
              {lang === 'tr' ? item.aTr : item.aEn}
            </p>
            <p className="mt-2 text-[10px] font-semibold text-[var(--accent-gold)]">
              {t('source')}: {item.source}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function IhramCheckerScreen() {
  const { settings } = useApp();
  const { lang, t } = useTranslation();
  const [selectedId, setSelectedId] = useState<string>(IHRAM_INCIDENTS[0].id);
  const evaluation = evaluateIhramIncident(selectedId, settings.madhhab);

  return (
    <div className="space-y-3">
      <div className="refik-navy-card p-4">
        <h2 className="font-serif-title text-lg font-bold text-[var(--accent-gold)]">
          {lang === 'tr' ? 'İhramım Bozuldu mu? Hızlı Kontrol' : 'Ihram Prohibition & Penalty Checker'}
        </h2>
        <p className="mt-1 text-xs opacity-85">
          {lang === 'tr'
            ? `Seçili mezhebiniz (${settings.madhhab.toUpperCase()}) esas alınarak ne gerektiğini anında görün.`
            : `Instant ruling based on your selected madhhab (${settings.madhhab.toUpperCase()}).`}
        </p>
      </div>

      {evaluation && (
        <div className="refik-card border-l-4 border-l-[var(--badge-farz)] p-4">
          <div className="flex items-center gap-2 text-sm font-bold">
            <AlertTriangle className="h-4 w-4 text-[var(--badge-farz)]" />
            <span>{lang === 'tr' ? evaluation.titleTr : evaluation.titleEn}</span>
          </div>
          <p className="mt-2 rounded-xl bg-[var(--bg-elevated)] p-3 text-xs font-bold leading-relaxed">
            {lang === 'tr' ? evaluation.penaltyTr : evaluation.penaltyEn}
          </p>
          <p className="mt-2 text-xs text-[var(--text-secondary)]">
            {lang === 'tr' ? evaluation.explanationTr : evaluation.explanationEn}
          </p>
          <p className="mt-2 text-[10px] text-[var(--accent-gold)]">
            {t('source')}: {evaluation.source}
          </p>
        </div>
      )}

      <div className="space-y-2">
        {IHRAM_INCIDENTS.map((inc) => (
          <button
            key={inc.id}
            type="button"
            onClick={() => setSelectedId(inc.id)}
            className={`refik-card flex w-full items-center justify-between p-3 text-left text-xs font-semibold ${
              selectedId === inc.id ? 'border-2 border-[var(--accent-gold)]' : ''
            }`}
          >
            <span>{lang === 'tr' ? inc.titleTr : inc.titleEn}</span>
            <span className="ml-2 shrink-0 rounded-full bg-[var(--bg-elevated)] px-2 py-0.5 text-[10px] font-bold">
              {inc.severity === 'none' ? 'Bilgi' : inc.severity.toUpperCase()}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

export function KurbanScreen() {
  const { lang, t } = useTranslation();
  return (
    <div className="space-y-3">
      <div className="refik-navy-card p-4">
        <h2 className="font-serif-title text-lg font-bold text-[var(--accent-gold)]">
          {lang === 'tr' ? 'Kurban (Hedy & Ceza Kurbanı) Hükümleri' : 'Qurbani (Hady & Dam) Rules'}
        </h2>
      </div>
      {KURBAN_RULES.map((rule) => (
        <div key={rule.id} className="refik-card p-4">
          <h3 className="text-sm font-bold">{lang === 'tr' ? rule.titleTr : rule.titleEn}</h3>
          <p className="mt-1.5 text-xs leading-relaxed">
            {lang === 'tr' ? rule.bodyTr : rule.bodyEn}
          </p>
          <p className="mt-2 text-[10px] text-[var(--accent-gold)]">
            {t('source')}: {rule.source}
          </p>
        </div>
      ))}
    </div>
  );
}

export function MikatScreen() {
  const { lang } = useTranslation();
  return (
    <div className="space-y-3">
      <div className="refik-navy-card p-4">
        <h2 className="font-serif-title text-lg font-bold text-[var(--accent-gold)]">
          {lang === 'tr' ? 'Mikat Mahalleri Rehberi' : 'Miqat Stations Guide'}
        </h2>
        <p className="mt-1 text-xs opacity-85">
          {lang === 'tr'
            ? '5 dış mikat sınırı ve Mekke içinden umre yapacaklar için 3 Hil bölgesi.'
            : '5 outer Miqat boundaries plus 3 Hil stations near Mecca.'}
        </p>
      </div>
      {MIKAT_POINTS.map((m) => (
        <div key={m.id} className="refik-card p-3.5">
          <div className="flex items-center justify-between">
            <h3 className="flex items-center gap-1.5 text-sm font-bold">
              <MapPin className="h-4 w-4 text-[var(--accent-gold)]" />
              {lang === 'tr' ? m.nameTr : m.nameEn}
            </h3>
            <span className="rounded-full bg-[var(--bg-elevated)] px-2 py-0.5 text-[10px] font-bold">
              ~{m.distanceKm} km
            </span>
          </div>
          <p className="mt-1 text-xs font-semibold text-[var(--accent-gold)]">
            {lang === 'tr' ? m.regionTr : m.regionEn}
          </p>
          <p className="mt-1 text-xs text-[var(--text-secondary)]">
            {lang === 'tr' ? m.noteTr : m.noteEn}
          </p>
        </div>
      ))}
    </div>
  );
}

export function GlossaryScreen() {
  const { lang } = useTranslation();
  const [query, setQuery] = useState('');
  const filtered = useMemo(() => {
    const q = query.trim().toLocaleLowerCase('tr-TR');
    if (!q) return GLOSSARY_TERMS;
    return GLOSSARY_TERMS.filter((g) =>
      `${g.term} ${g.meaningTr} ${g.meaningEn}`.toLocaleLowerCase('tr-TR').includes(q)
    );
  }, [query]);

  return (
    <div className="space-y-3">
      <div className="refik-card flex items-center gap-2 px-3 py-2">
        <Search className="h-4 w-4 text-[var(--accent-gold)]" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={
            lang === 'tr'
              ? `${GLOSSARY_TERMS.length} terim içinde ara (Remel, Iztıba, Dem...)`
              : `Search ${GLOSSARY_TERMS.length} terms...`
          }
          className="w-full bg-transparent text-sm outline-none"
        />
      </div>
      <div className="space-y-2">
        {filtered.map((g) => (
          <div key={g.term} className="refik-card p-3">
            <h3 className="text-sm font-bold text-[var(--accent-gold)]">{g.term}</h3>
            <p className="mt-1 text-xs leading-relaxed">
              {lang === 'tr' ? g.meaningTr : g.meaningEn}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function PostUmrahScreen() {
  const { lang, t } = useTranslation();
  return (
    <div className="space-y-3">
      <div className="refik-navy-card p-4">
        <h2 className="font-serif-title text-lg font-bold text-[var(--accent-gold)]">
          {lang === 'tr' ? 'Umre Sonrası Rehberi' : 'Post-Umrah Guide'}
        </h2>
        <p className="mt-1 text-xs opacity-85">
          {lang === 'tr'
            ? 'Kabul alametleri, devam ettirilmesi gereken güzel ameller ve zemzem adabı.'
            : 'Signs of acceptance, lasting good habits, and Zamzam etiquette.'}
        </p>
      </div>
      {POST_UMRAH_SECTIONS.map((sec) => (
        <div key={sec.id} className="refik-card p-4">
          <h3 className="text-sm font-bold">{lang === 'tr' ? sec.titleTr : sec.titleEn}</h3>
          <ul className="mt-2 list-disc space-y-1.5 pl-4 text-xs leading-relaxed">
            {(lang === 'tr' ? sec.pointsTr : sec.pointsEn).map((pt, i) => (
              <li key={i}>{pt}</li>
            ))}
          </ul>
          <p className="mt-2 text-[10px] text-[var(--accent-gold)]">
            {t('source')}: {sec.source}
          </p>
        </div>
      ))}
    </div>
  );
}
