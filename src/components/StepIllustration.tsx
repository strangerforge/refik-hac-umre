import React from 'react';
import type { GuideStep } from '../data/guides';

const COVER_MAP: Record<GuideStep['illustration'], { src: string; alt: string }> = {
  kaaba: { src: '/images/kaaba-haram.jpg', alt: 'Kâbe-i Muazzama ve Mescid-i Harâm' },
  tawaf: { src: '/images/kaaba-haram.jpg', alt: 'Kâbe etrafında Tavaf' },
  say: { src: '/images/safa-marwa.jpg', alt: 'Safâ ve Merve (Mes’a) koridoru' },
  medina: { src: '/images/medina-nabawi.jpg', alt: 'Mescid-i Nebevî ve Kubbe-i Hadrâ' },
  arafat: { src: '/images/arafat-mina.jpg', alt: 'Arafat ve Cebel-i Rahme' },
  mina: { src: '/images/arafat-mina.jpg', alt: 'Mina ve Hac menâsiki' },
  ihram: { src: '/images/ihram-mikat.jpg', alt: 'Mikat ve İhrama hazırlık' },
  prep: { src: '/images/ihram-mikat.jpg', alt: 'Umre ve Hac hazırlığı' },
  prayer: { src: '/images/ihram-mikat.jpg', alt: 'İbadet ve namaz hazırlığı' },
  shave: { src: '/images/ihram-mikat.jpg', alt: 'Tıraş ve ihramdan çıkış' },
};

export function StepIllustration({ kind }: { kind: GuideStep['illustration'] }) {
  const cover = COVER_MAP[kind] ?? COVER_MAP.kaaba;
  return (
    <div className="relative h-40 w-full overflow-hidden rounded-2xl border border-[var(--navy-border)] bg-[#0F1D3A] shadow-sm">
      <img
        src={cover.src}
        alt={cover.alt}
        className="h-full w-full object-cover object-center"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0F1D3A]/65 via-transparent to-[#0F1D3A]/15" />
    </div>
  );
}
