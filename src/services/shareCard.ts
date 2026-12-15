import { Share } from '@capacitor/share';

export interface ShareCardPayload {
  badge: string;
  arabic: string;
  text: string;
  source: string;
}

function wrapText(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = '';
  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (ctx.measureText(candidate).width > maxWidth && current) {
      lines.push(current);
      current = word;
    } else {
      current = candidate;
    }
  }
  if (current) lines.push(current);
  return lines;
}

export async function generateDailyShareCard(
  payload: ShareCardPayload,
  theme: 'light' | 'dark' = 'dark'
): Promise<Blob | null> {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = 1080;
  canvas.height = 1080;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const bg = theme === 'dark' ? '#0A1224' : '#0F1D3A';
  const gold = '#E5B44B';
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 1080, 1080);

  ctx.strokeStyle = gold;
  ctx.lineWidth = 6;
  ctx.strokeRect(48, 48, 984, 984);

  ctx.fillStyle = gold;
  ctx.font = 'bold 34px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(payload.badge.toUpperCase(), 540, 140);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '48px serif';
  const arLines = wrapText(ctx, payload.arabic, 860);
  arLines.slice(0, 4).forEach((line, i) => {
    ctx.fillText(line, 540, 280 + i * 74);
  });

  ctx.fillStyle = '#F7F3EA';
  ctx.font = '34px sans-serif';
  const bodyLines = wrapText(ctx, payload.text, 860);
  const bodyStart = 280 + Math.min(arLines.length, 4) * 74 + 70;
  bodyLines.slice(0, 6).forEach((line, i) => {
    ctx.fillText(line, 540, bodyStart + i * 52);
  });

  ctx.fillStyle = gold;
  ctx.font = '26px sans-serif';
  ctx.fillText(payload.source, 540, 910);

  ctx.fillStyle = 'rgba(247, 243, 234, 0.7)';
  ctx.font = 'bold 26px sans-serif';
  ctx.fillText('Refik: Hac & Umre Arkadaşı', 540, 975);

  return new Promise((resolve) => {
    canvas.toBlob((blob) => resolve(blob), 'image/png');
  });
}

export async function shareDailyCardTextOrImage(payload: ShareCardPayload): Promise<void> {
  const text = `${payload.badge}\n\n${payload.arabic}\n\n${payload.text}\n— ${payload.source}\n\nRefik: Hac & Umre Arkadaşı`;
  try {
    await Share.share({ title: payload.badge, text });
    return;
  } catch {
    if (typeof navigator !== 'undefined' && navigator.share) {
      await navigator.share({ title: payload.badge, text }).catch(() => undefined);
    } else if (typeof navigator !== 'undefined' && navigator.clipboard) {
      await navigator.clipboard.writeText(text).catch(() => undefined);
    }
  }
}
