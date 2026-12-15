import React, { useState } from 'react';
import { CheckCircle2, Circle, ShieldAlert } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useTranslation } from '../../i18n';
import { CHECKLIST_ITEMS, type ChecklistTab } from '../../data/checklists';
import { storage } from '../../services/storage';

const TABS: Array<{ id: ChecklistTab; tr: string; en: string }> = [
  { id: 'zorunlu', tr: 'Zorunlu', en: 'Mandatory' },
  { id: 'otel_cikis', tr: 'Otelden Çıkış', en: 'Daily Exit' },
  { id: 'tavsiye', tr: 'Tavsiye', en: 'Recommended' },
  { id: 'manevi', tr: 'Manevi', en: 'Spiritual' },
  { id: 'kadin', tr: 'Kadınlara Özel', en: 'Women' },
];

export function ChecklistScreen() {
  const { navigate } = useApp();
  const { lang } = useTranslation();
  const [tab, setTab] = useState<ChecklistTab>('zorunlu');
  const [checked, setChecked] = useState<Record<string, boolean>>(() =>
    storage.get<Record<string, boolean>>('checklist_done', {})
  );

  const toggle = (id: string) => {
    const next = { ...checked, [id]: !checked[id] };
    setChecked(next);
    storage.set('checklist_done', next);
  };

  const tabItems = CHECKLIST_ITEMS.filter((i) => i.tab === tab);
  const doneCount = tabItems.filter((i) => checked[i.id]).length;
  const pct = tabItems.length > 0 ? Math.round((doneCount / tabItems.length) * 100) : 0;

  return (
    <div className="space-y-3.5">
      <button
        type="button"
        onClick={() => navigate('ihram_checker')}
        className="refik-card flex w-full items-center justify-between border-[var(--badge-farz)]/40 px-3.5 py-2.5 text-xs font-bold text-[var(--badge-farz)]"
      >
        <span className="flex items-center gap-1.5">
          <ShieldAlert className="h-4 w-4" />
          {lang === 'tr' ? 'İhram Yasakları ve Hızlı Kontrol' : 'Ihram Prohibitions Checker'}
        </span>
        <span>→</span>
      </button>

      <section className="refik-navy-card p-4">
        <div className="flex items-center justify-between text-xs">
          <span className="font-bold text-[var(--accent-gold)]">
            {TABS.find((t) => t.id === tab)?.[lang]}
          </span>
          <span className="font-bold">
            {doneCount} / {tabItems.length} (%{pct})
          </span>
        </div>
        <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white/15">
          <div
            className="h-full rounded-full bg-[var(--accent-gold)] transition-all"
            style={{ width: `${pct}%` }}
          />
        </div>
      </section>

      <div className="flex gap-1.5 overflow-x-auto pb-1 text-xs">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`shrink-0 rounded-full px-3 py-1.5 font-bold ${
              tab === t.id ? 'bg-[var(--bg-navy)] text-[var(--accent-gold)]' : 'refik-card'
            }`}
          >
            {t[lang]}
          </button>
        ))}
      </div>

      <div className="space-y-2">
        {tabItems.map((item) => {
          const isDone = Boolean(checked[item.id]);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => toggle(item.id)}
              className="refik-card flex w-full items-start gap-2.5 p-3 text-left"
            >
              {isDone ? (
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[var(--success)]" />
              ) : (
                <Circle className="mt-0.5 h-5 w-5 shrink-0 text-[var(--border-subtle)]" />
              )}
              <div>
                <p className={`text-sm font-semibold ${isDone ? 'line-through opacity-60' : ''}`}>
                  {lang === 'tr' ? item.titleTr : item.titleEn}
                </p>
                {item.hintTr && (
                  <p className="mt-0.5 text-[11px] text-[var(--accent-gold)]">{item.hintTr}</p>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
