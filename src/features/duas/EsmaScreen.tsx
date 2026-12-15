import React, { useMemo, useState } from 'react';
import { Search, Sparkles } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useTranslation } from '../../i18n';
import { ESMA_LIST } from '../../data/esma';

export function EsmaScreen() {
  const { navigate } = useApp();
  const { lang } = useTranslation();
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLocaleLowerCase('tr-TR');
    if (!q) return ESMA_LIST;
    return ESMA_LIST.filter((e) =>
      `${e.num} ${e.nameTr} ${e.meaningTr} ${e.meaningEn}`.toLocaleLowerCase('tr-TR').includes(q)
    );
  }, [query]);

  return (
    <div className="space-y-3">
      <div className="refik-navy-card p-4">
        <h2 className="font-serif-title text-lg font-bold text-[var(--accent-gold)]">
          {lang === 'tr' ? 'Esmâ-ül Hüsnâ (Allah’ın 99 İsmi)' : 'Asma-ul Husna (99 Names of Allah)'}
        </h2>
        <button
          type="button"
          onClick={() => navigate('zikirmatik', { mode: 'esma99' })}
          className="refik-gold-btn mt-3 flex w-full items-center justify-center gap-2 py-2.5 text-xs"
        >
          <Sparkles className="h-4 w-4" />
          <span>{lang === 'tr' ? '99 İsmi Sırayla Zikret' : 'Recite All 99 Names Sequentially'}</span>
        </button>
      </div>

      <div className="refik-card flex items-center gap-2 px-3 py-2">
        <Search className="h-4 w-4 text-[var(--accent-gold)]" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={lang === 'tr' ? 'İsim veya anlam ara...' : 'Search name or meaning...'}
          className="w-full bg-transparent text-sm outline-none"
        />
      </div>

      <div className="space-y-2">
        {filtered.map((item) => (
          <div key={item.num} className="refik-card flex items-center justify-between gap-3 p-3.5">
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--bg-navy)] text-[10px] font-bold text-[var(--accent-gold)]">
                  {item.num}
                </span>
                <h3 className="text-sm font-bold">{item.nameTr}</h3>
              </div>
              <p className="mt-1 text-xs text-[var(--text-secondary)]">
                {lang === 'tr' ? item.meaningTr : item.meaningEn}
              </p>
              <p className="mt-1 text-[10px] font-semibold text-[var(--accent-gold)]">
                {item.verseRef}
              </p>
            </div>
            <span className="arabic-text shrink-0 text-2xl font-bold text-[var(--accent-gold)]">
              {item.arabic}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
