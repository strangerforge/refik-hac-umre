import { jsPDF } from 'jspdf';
import { Filesystem, Directory } from '@capacitor/filesystem';
import { Share } from '@capacitor/share';
import type { WorshipSessionRecord } from '../types/app';

function formatSec(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

const MODE_LABELS: Record<string, string> = {
  umrah_tawaf: 'Umre Tavafi',
  nafile_tawaf: 'Nafile Tavaf',
  kudum_tawaf: 'Kudum Tavafi',
  veda_tawaf: 'Veda Tavafi',
  ziyaret_tawaf: 'Ziyaret Tavafi',
  say: "Sa'y (Safa - Merve)",
};

export function formatModeLabel(mode: string): string {
  return MODE_LABELS[mode] ?? mode;
}

export function exportCompletionPdf(session: WorshipSessionRecord): Uint8Array {
  const doc = new jsPDF({ unit: 'pt', format: 'a4' });
  doc.setFillColor(15, 29, 58);
  doc.rect(0, 0, 595, 130, 'F');

  doc.setTextColor(212, 162, 56);
  doc.setFontSize(22);
  doc.text('Refik: Hac & Umre Arkadasi', 40, 58);

  doc.setTextColor(247, 243, 234);
  doc.setFontSize(13);
  doc.text('Elhamdulillah - Ibadet Hatira Ozeti / Worship Summary', 40, 92);

  doc.setTextColor(18, 26, 43);
  doc.setFontSize(12);
  const lines = [
    `Oturum Turu: ${formatModeLabel(session.mode)}`,
    `Baslangic: ${new Date(session.startedAt).toLocaleString('tr-TR')}`,
    `Bitis: ${new Date(session.completedAt).toLocaleString('tr-TR')}`,
    `Toplam Sure: ${formatSec(session.durationSeconds)}`,
    `Tavaf Savt: ${session.tawafLaps} / 7`,
    `Sa'y Savt: ${session.sayLaps} / 7`,
    `Tahmini Adim: ${session.stepsCount}`,
  ];
  lines.forEach((line, idx) => {
    doc.text(line, 40, 175 + idx * 24);
  });

  if (session.lapDurations.length > 0) {
    doc.setFontSize(13);
    doc.setTextColor(15, 29, 58);
    doc.text('Savt Sureleri:', 40, 365);
    doc.setFontSize(11);
    session.lapDurations.forEach((sec, idx) => {
      doc.text(`${idx + 1}. Savt: ${formatSec(sec)}`, 50, 390 + idx * 20);
    });
  }

  doc.setTextColor(120, 120, 120);
  doc.setFontSize(10);
  doc.text('Allah ibadetlerinizi kabul etsin. - Refik', 40, 780);

  const ab = doc.output('arraybuffer');
  return new Uint8Array(ab);
}

export async function saveAndSharePdf(session: WorshipSessionRecord): Promise<void> {
  const bytes = exportCompletionPdf(session);
  const fileName = `Refik-Ozet-${session.id}.pdf`;

  try {
    let binary = '';
    bytes.forEach((b) => {
      binary += String.fromCharCode(b);
    });
    const base64 = btoa(binary);
    const saved = await Filesystem.writeFile({
      path: fileName,
      data: base64,
      directory: Directory.Cache,
    });
    await Share.share({
      title: 'Refik İbadet Özeti PDF',
      url: saved.uri,
    });
    return;
  } catch {
    const blob = new Blob([bytes.buffer as ArrayBuffer], { type: 'application/pdf' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = fileName;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
}
