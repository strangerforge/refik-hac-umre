import React from 'react';
import type { Language, RulingType } from '../types/app';

const RULING_STYLE: Record<RulingType, { bg: string; tr: string; en: string }> = {
  farz: { bg: 'var(--badge-farz)', tr: 'Farz', en: 'Fard' },
  rukun: { bg: 'var(--badge-farz)', tr: 'Rükün', en: 'Pillar' },
  sart: { bg: 'var(--badge-vacip)', tr: 'Şart', en: 'Condition' },
  vacip: { bg: 'var(--badge-vacip)', tr: 'Vacip', en: 'Wajib' },
  sunnet: { bg: 'var(--badge-sunnet)', tr: 'Sünnet', en: 'Sunnah' },
  mustehap: { bg: 'var(--badge-mustehap)', tr: 'Müstehap', en: 'Recommended' },
};

export function RulingBadge({ ruling, lang }: { ruling: RulingType; lang: Language }) {
  const cfg = RULING_STYLE[ruling];
  return (
    <span
      style={{ backgroundColor: cfg.bg }}
      className="inline-flex items-center rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white"
    >
      {cfg[lang]}
    </span>
  );
}
