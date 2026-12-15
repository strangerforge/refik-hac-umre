import React, { useMemo, useState } from 'react';
import { Trash2, Download, Search, Award } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useTranslation } from '../../i18n';
import { saveAndSharePdf } from '../../services/pdfExport';

export function HistoryScreen() {
  const { sessions, deleteSession } = useApp();
  const { lang } = useTranslation();
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLocaleLowerCase('tr-TR');
    if (!q) return sessions;
    return sessions.filter((s) =>
      `${s.mode} ${s.startedAt} ${s.notes ?? ''}`.toLocaleLowerCase('tr-TR').includes(q)
    );
  }, [sessions, query]);

  const totalUmrah = sessions.filter((s) => s.mode === 'umrah_tawaf' || s.mode === 'full_umrah').length;
  const totalTawaf = sessions.filter((s) => s.tawafLaps >= 7).length;

  return (
    <div className="space-y-4">
      <section className="refik-navy-card p-4">
        <div className="flex items-center gap-2">
          <Award className="h-5 w-5 text-[var(--accent-gold)]" />
          <h2 className="font-serif-title text-lg font-bold text-[var(--accent-gold)]">
            {lang === 'tr' ? 'Yolculuk Geçmişim' : 'Your Journey History'}
          </h2>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2 text-center text-xs">
          <div className="rounded-xl bg-white/10 p-2">
            <p className="text-lg font-extrabold text-[var(--accent-gold)]">{sessions.length}</p>
            <p className="opacity-75">{lang === 'tr' ? 'Oturum' : 'Sessions'}</p>
          </div>
          <div className="rounded-xl bg-white/10 p-2">
            <p className="text-lg font-extrabold">{totalUmrah}</p>
            <p className="opacity-75">{lang === 'tr' ? 'Umre' : 'Umrahs'}</p>
          </div>
          <div className="rounded-xl bg-white/10 p-2">
            <p className="text-lg font-extrabold">{totalTawaf}</p>
            <p className="opacity-75">{lang === 'tr' ? 'Tavaf' : 'Tawafs'}</p>
          </div>
        </div>
      </section>

      <div className="refik-card flex items-center gap-2 px-3 py-2">
        <Search className="h-4 w-4 text-[var(--accent-gold)]" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={lang === 'tr' ? 'Oturumlarda ara...' : 'Search sessions...'}
          className="w-full bg-transparent text-sm outline-none"
        />
      </div>

      {filtered.length === 0 ? (
        <div className="refik-card p-6 text-center text-xs text-[var(--text-secondary)]">
          {lang === 'tr'
            ? 'Henüz tamamlanmış bir tavaf veya sa’y kaydınız yok. Tamamlanan oturumlar burada PDF çıktısıyla saklanır.'
            : 'No completed sessions yet. Completed sessions are saved here with PDF export.'}
        </div>
      ) : (
        <div className="space-y-2.5">
          {filtered.map((s) => (
            <div key={s.id} className="refik-card flex items-center justify-between gap-2 p-3.5">
              <div>
                <p className="text-sm font-bold">
                  {s.mode === 'say'
                    ? 'Sa’y'
                    : s.mode === 'nafile_tawaf'
                    ? lang === 'tr'
                      ? 'Nafile Tavaf'
                      : 'Nafl Tawaf'
                    : lang === 'tr'
                    ? 'Umre Tavafı'
                    : 'Umrah Tawaf'}
                </p>
                <p className="text-xs text-[var(--text-secondary)]">
                  {new Date(s.startedAt).toLocaleString('tr-TR')} · {Math.round(s.durationSeconds / 60)} dk
                </p>
                <p className="mt-0.5 text-[11px] font-semibold text-[var(--accent-gold)]">
                  Tavaf: {s.tawafLaps}/7 · Sa’y: {s.sayLaps}/7 · {s.stepsCount} adım
                </p>
              </div>
              <div className="flex gap-1.5">
                <button
                  type="button"
                  onClick={() => void saveAndSharePdf(s)}
                  aria-label="PDF indir"
                  className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--bg-navy)] text-[var(--accent-gold)]"
                >
                  <Download className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => deleteSession(s.id)}
                  aria-label="Sil"
                  className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--danger)]/15 text-[var(--danger)]"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
