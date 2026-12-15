import React from 'react';

export function TawafTasbih({
  completedLaps,
  onPullBead,
  lang,
}: {
  completedLaps: number;
  onPullBead: () => void;
  lang: 'tr' | 'en';
}) {
  return (
    <div className="flex flex-col items-center rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-2 py-3 shadow-sm">
      <span className="mb-2 text-xs font-bold tracking-tight text-[var(--accent-gold-text)]">
        {lang === 'tr' ? 'Tesbih' : 'Beads'}
      </span>
      <div className="relative flex flex-col items-center gap-2 py-1">
        <div className="absolute top-2 bottom-2 w-0.5 rounded-full bg-[var(--accent-gold)]/45" />
        {[1, 2, 3, 4, 5, 6, 7].map((num) => {
          const done = num <= completedLaps;
          const next = num === completedLaps + 1;
          return (
            <button
              key={num}
              type="button"
              onClick={next ? onPullBead : undefined}
              aria-label={`${num}. şavt boncuğu`}
              className={`relative z-10 flex h-10 w-10 items-center justify-center rounded-full text-sm font-extrabold tabular-nums transition-all duration-300 ${
                done
                  ? 'translate-y-0.5 bg-[var(--accent-gold)] text-[#0F1D3A] shadow'
                  : next
                  ? 'scale-105 border-2 border-[var(--accent-gold)] bg-[var(--bg-navy)] text-[var(--accent-gold)] shadow-md ring-4 ring-[var(--accent-gold)]/20 active:scale-95'
                  : 'border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)]'
              }`}
            >
              {num}
            </button>
          );
        })}
      </div>
    </div>
  );
}
