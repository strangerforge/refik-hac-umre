import type { FamilyPin } from '../types/app';

export function generateFamilyCode(): string {
  const num = Math.floor(100 + Math.random() * 900);
  return `RFK-${num}`;
}

export function encodeFamilyPin(
  code: string,
  label: string,
  lat: number,
  lng: number,
  timestamp = new Date().toISOString()
): string {
  const safeCode = code.replace(/\|/g, '').trim() || 'RFK-100';
  const safeLabel = label.replace(/\|/g, '').trim() || 'Buluşma Noktası';
  return `REFIK-PIN|${safeCode}|${safeLabel}|${lat.toFixed(6)}|${lng.toFixed(6)}|${timestamp}`;
}

export function decodeFamilyPin(raw: string): FamilyPin | null {
  const match = raw.trim().match(/REFIK-PIN\|([^|]+)\|([^|]+)\|(-?\d+(?:\.\d+)?)\|(-?\d+(?:\.\d+)?)\|?([^\s]*)/);
  if (!match) return null;
  const lat = Number(match[3]);
  const lng = Number(match[4]);
  if (Number.isNaN(lat) || Number.isNaN(lng)) return null;
  return {
    code: match[1].trim(),
    label: match[2].trim(),
    lat,
    lng,
    timestamp: match[5] || new Date().toISOString(),
  };
}
