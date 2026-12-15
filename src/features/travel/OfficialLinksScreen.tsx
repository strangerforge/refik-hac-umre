import React from 'react';
import { ExternalLink } from 'lucide-react';
import { useTranslation } from '../../i18n';
import { OFFICIAL_LINKS } from '../../data/officialLinks';

export function OfficialLinksScreen() {
  const { lang } = useTranslation();
  return (
    <div className="space-y-3">
      <div className="refik-navy-card p-4">
        <h2 className="font-serif-title text-lg font-bold text-[var(--accent-gold)]">
          {lang === 'tr' ? 'Faydalı Resmî Bağlantılar' : 'Useful Official Links'}
        </h2>
        <p className="mt-1 text-xs opacity-85">
          {lang === 'tr'
            ? 'Nusuk, Suudi e-Vize, GİB Harç, Diyanet ve Haramain treni için güvenilir resmî adresler.'
            : 'Trusted official portals for Nusuk, Saudi e-Visa, Diyanet, and Haramain railway.'}
        </p>
      </div>
      {OFFICIAL_LINKS.map((link) => (
        <a
          key={link.id}
          href={link.url}
          target="_blank"
          rel="noreferrer"
          className="refik-card flex items-center justify-between gap-3 p-3.5"
        >
          <div>
            <p className="text-sm font-bold">{lang === 'tr' ? link.titleTr : link.titleEn}</p>
            <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
              {lang === 'tr' ? link.descTr : link.descEn}
            </p>
          </div>
          <ExternalLink className="h-4 w-4 shrink-0 text-[var(--accent-gold)]" />
        </a>
      ))}
    </div>
  );
}
