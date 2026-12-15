import React from 'react';
import { Download, Share2, Check, Sparkles } from 'lucide-react';
import type { WorshipSessionRecord } from '../../types/app';
import { saveAndSharePdf } from '../../services/pdfExport';
import { Share } from '@capacitor/share';

function formatMinSec(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m} dk ${s} sn`;
}

export function CompletionModal({
  session,
  onClose,
  lang,
}: {
  session: WorshipSessionRecord;
  onClose: () => void;
  lang: 'tr' | 'en';
}) {
  const avgLap =
    session.lapDurations.length > 0
      ? Math.round(
          session.lapDurations.reduce((a, b) => a + b, 0) / session.lapDurations.length
        )
      : 0;

  const isSay = session.mode === 'say';

  const handleShareText = async () => {
    const text =
      lang === 'tr'
        ? `Elhamdülillah! Refik ile ibadet tamamlandı.\nSüre: ${formatMinSec(session.durationSeconds)}\nTavaf: ${session.tawafLaps}/7 · Sa'y: ${session.sayLaps}/7\nAdım: ${session.stepsCount}`
        : `Alhamdulillah! Worship completed with Refik.\nDuration: ${formatMinSec(session.durationSeconds)}\nTawaf: ${session.tawafLaps}/7 · Sa'y: ${session.sayLaps}/7`;
    try {
      await Share.share({ title: 'Refik İbadet Özeti', text });
    } catch {
      if (navigator.clipboard) await navigator.clipboard.writeText(text).catch(() => undefined);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
    >
      <div className="refik-navy-card refik-sheet-in w-full max-w-sm space-y-4 border border-[var(--accent-gold)]/55 p-5 text-center shadow-2xl">
        {/* Authored 8-pointed Rub el Hizb animated gold star */}
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[var(--accent-gold)]/12">
          <svg viewBox="0 0 64 64" className="h-14 w-14" aria-hidden="true">
            <rect
              x="14"
              y="14"
              width="36"
              height="36"
              rx="4"
              fill="none"
              stroke="#E5B44B"
              strokeWidth="2"
              className="refik-star-draw"
            />
            <rect
              x="14"
              y="14"
              width="36"
              height="36"
              rx="4"
              fill="none"
              stroke="#E5B44B"
              strokeWidth="2"
              transform="rotate(45 32 32)"
              className="refik-star-draw"
            />
            <circle cx="32" cy="32" r="7" fill="#E5B44B" opacity="0.22" />
            <circle cx="32" cy="32" r="3" fill="#E5B44B" />
          </svg>
        </div>

        <div>
          <p className="arabic-text text-center text-xl text-[var(--accent-gold)]">
            الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ
          </p>
          <h2 className="mt-1 font-serif-title text-xl font-bold text-[#F7F3EA]">
            {lang === 'tr' ? 'Elhamdülillah, Tamamlandı' : 'Alhamdulillah, Completed'}
          </h2>
          <p className="mt-1 text-xs text-[#F7F3EA]/80">
            {lang === 'tr'
              ? 'Allah ibadetinizi makbul eylesin. Kaydınız Yolculuk Geçmişim’e eklendi.'
              : 'May Allah accept your worship. Saved to Your Journey History.'}
          </p>
        </div>

        {/* Spiritual Next Sunnah Step Guidance */}
        <div className="rounded-xl border border-[var(--accent-gold)]/35 bg-[var(--accent-gold)]/10 p-3 text-left text-xs">
          <p className="flex items-center gap-1.5 font-bold text-[var(--accent-gold)]">
            <Sparkles className="h-3.5 w-3.5 shrink-0" />
            <span>{lang === 'tr' ? 'Sonraki Sünnet Adımı' : 'Next Sunnah Step'}</span>
          </p>
          <p className="mt-1 leading-relaxed text-[#F7F3EA]/90">
            {isSay
              ? lang === 'tr'
                ? 'Merve tepesinde kıbleye dönerek dua edin; ardından saç tıraşı/kısaltma ile ihramdan çıkabilirsiniz.'
                : 'Make dua facing the Qibla on Marwa, then complete trimming/shaving to exit Ihram.'
              : lang === 'tr'
              ? 'Makam-ı İbrahim arkasında 2 rekât tavaf namazı kılın, ardından kıbleye dönerek dua ile Zemzem için.'
              : 'Pray 2 rak’ahs behind Maqam Ibrahim, then drink Zamzam facing the Qibla with dua.'}
          </p>
        </div>

        {/* Quiet dignified summary strip */}
        <div className="grid grid-cols-3 gap-2 rounded-xl bg-white/8 px-3 py-2.5 text-center text-xs tabular-nums">
          <div>
            <p className="text-[11px] opacity-70">{lang === 'tr' ? 'Süre' : 'Time'}</p>
            <p className="font-bold">{formatMinSec(session.durationSeconds)}</p>
          </div>
          <div>
            <p className="text-[11px] opacity-70">{lang === 'tr' ? 'Şavt' : 'Laps'}</p>
            <p className="font-bold text-[var(--accent-gold)]">
              {isSay ? `${session.sayLaps}/7` : `${session.tawafLaps}/7`}
            </p>
          </div>
          <div>
            <p className="text-[11px] opacity-70">{lang === 'tr' ? 'Ort. / Adım' : 'Avg / Steps'}</p>
            <p className="font-bold">
              {avgLap > 0 ? `${Math.round(avgLap / 60)} dk` : `${session.stepsCount}`}
            </p>
          </div>
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={handleShareText}
            className="flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-white/25 py-2.5 text-xs font-bold"
          >
            <Share2 className="h-4 w-4" />
            <span>{lang === 'tr' ? 'Paylaş' : 'Share'}</span>
          </button>
          <button
            type="button"
            onClick={() => void saveAndSharePdf(session)}
            className="refik-gold-btn flex flex-1 items-center justify-center gap-1.5 py-2.5 text-xs"
          >
            <Download className="h-4 w-4" />
            <span>{lang === 'tr' ? 'PDF İndir' : 'Export PDF'}</span>
          </button>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-white/15 py-2.5 text-xs font-bold transition-colors active:bg-white/25"
        >
          <Check className="h-4 w-4" />
          <span>{lang === 'tr' ? 'Kapat' : 'Done'}</span>
        </button>
      </div>
    </div>
  );
}
