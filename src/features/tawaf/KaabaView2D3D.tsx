import React, { useState } from 'react';
import type { CounterMode } from '../../services/tawafEngine';

export function KaabaView2D3D({
  mode,
  lapProgressPct,
  sayDirection,
  lang,
}: {
  mode: CounterMode;
  lapProgressPct: number;
  sayDirection: 'safa_to_marwa' | 'marwa_to_safa';
  lang: 'tr' | 'en';
}) {
  const [viewMode, setViewMode] = useState<'2d' | '3d'>('2d');
  const [cameraAngle, setCameraAngle] = useState<'top' | 'side'>('top');
  const [yaw, setYaw] = useState(0);

  // Mataf orbit geometry (centered at 140, 100 with generous label margins)
  const cx = 140;
  const cy = 100;
  const r = 56;
  const circumference = 2 * Math.PI * r;
  const clampedPct = Math.max(0, Math.min(100, lapProgressPct));
  const strokeDashoffset = circumference * (1 - clampedPct / 100);

  // Start at Hajar al-Aswad (SE corner = -45 deg in standard math, moving CCW)
  const rad = ((-45 + (clampedPct / 100) * 360) * Math.PI) / 180;
  const markerX = cx + r * Math.cos(rad);
  const markerY = cy - r * Math.sin(rad);

  if (mode === 'say') {
    const yPos =
      sayDirection === 'safa_to_marwa'
        ? 154 - (clampedPct / 100) * 112
        : 42 + (clampedPct / 100) * 112;
    return (
      <div className="refik-card p-3.5">
        <div className="mb-2 flex items-center justify-between text-xs font-bold">
          <span>{lang === 'tr' ? 'Mes’a (Safâ ↔ Merve) Planı' : 'Mas’a Track View'}</span>
          <span className="text-[var(--accent-gold-text)]">
            {sayDirection === 'safa_to_marwa' ? 'Safâ → Merve' : 'Merve → Safâ'}
          </span>
        </div>
        <svg viewBox="0 0 240 196" className="mx-auto h-44 w-full max-w-xs">
          <rect
            x="78"
            y="18"
            width="84"
            height="160"
            rx="34"
            fill="var(--bg-elevated)"
            stroke="var(--accent-gold)"
            strokeWidth="1.8"
          />
          <line
            x1="120"
            y1="42"
            x2="120"
            y2="154"
            stroke="var(--accent-gold)"
            strokeDasharray="5 4"
            strokeWidth="2"
          />
          {/* Green lights zone */}
          <rect
            x="86"
            y="78"
            width="68"
            height="38"
            rx="8"
            fill="rgba(30,107,82,0.18)"
            stroke="#1E6B52"
            strokeWidth="1.4"
          />
          <text x="120" y="101" textAnchor="middle" fontSize="9.5" fill="#1E6B52" fontWeight="bold">
            Mîl-i Ahdar
          </text>
          <circle cx="120" cy="36" r="14" fill="#0F1D3A" stroke="#D4A238" strokeWidth="1.4" />
          <text x="120" y="39" textAnchor="middle" fontSize="7.5" fill="#E5B44B" fontWeight="bold">
            MERVE
          </text>
          <circle cx="120" cy="160" r="14" fill="#0F1D3A" stroke="#D4A238" strokeWidth="1.4" />
          <text x="120" y="163" textAnchor="middle" fontSize="7.5" fill="#E5B44B" fontWeight="bold">
            SAFÂ
          </text>
          <circle
            cx="120"
            cy={yPos}
            r="7.5"
            fill="#D4A238"
            stroke="#0F1D3A"
            strokeWidth="2.2"
            style={{ transition: 'cy 300ms cubic-bezier(0.16, 1, 0.3, 1)' }}
          />
        </svg>
      </div>
    );
  }

  return (
    <div className="refik-card p-3.5">
      <div className="mb-2 flex items-center justify-between gap-2">
        <div className="inline-flex rounded-full bg-[var(--bg-elevated)] p-0.5 text-xs font-bold">
          <button
            type="button"
            onClick={() => setViewMode('2d')}
            className={`rounded-full px-3 py-1 transition-colors ${
              viewMode === '2d' ? 'bg-[var(--bg-navy)] text-[var(--accent-gold)]' : ''
            }`}
          >
            2B
          </button>
          <button
            type="button"
            onClick={() => setViewMode('3d')}
            className={`rounded-full px-3 py-1 transition-colors ${
              viewMode === '3d' ? 'bg-[var(--bg-navy)] text-[var(--accent-gold)]' : ''
            }`}
          >
            3B
          </button>
        </div>

        <span className="text-xs font-semibold text-[var(--text-secondary)]">
          {lang === 'tr' ? 'Saat yönünün tersi ↺' : 'Counter-clockwise ↺'}
        </span>

        {viewMode === '3d' && (
          <div className="flex gap-1 text-xs font-semibold">
            <button
              type="button"
              onClick={() => setCameraAngle('top')}
              className={`rounded-lg px-2 py-1 ${
                cameraAngle === 'top' ? 'bg-[var(--accent-gold)] text-[#0F1D3A]' : 'bg-[var(--bg-elevated)]'
              }`}
            >
              {lang === 'tr' ? 'Üstten' : 'Top'}
            </button>
            <button
              type="button"
              onClick={() => setCameraAngle('side')}
              className={`rounded-lg px-2 py-1 ${
                cameraAngle === 'side' ? 'bg-[var(--accent-gold)] text-[#0F1D3A]' : 'bg-[var(--bg-elevated)]'
              }`}
            >
              {lang === 'tr' ? 'Yandan' : 'Side'}
            </button>
          </div>
        )}
      </div>

      {viewMode === '2d' ? (
        <svg viewBox="0 0 280 204" className="mx-auto h-48 w-full">
          {/* Outer Mataf floor */}
          <circle
            cx={cx}
            cy={cy}
            r="74"
            fill="var(--bg-elevated)"
            stroke="var(--border-subtle)"
            strokeWidth="1.5"
          />
          {/* Dashed orbit track */}
          <circle
            cx={cx}
            cy={cy}
            r={r}
            fill="none"
            stroke="var(--accent-gold)"
            strokeOpacity="0.4"
            strokeDasharray="4 4"
            strokeWidth="1.8"
          />
          {/* Walked golden trail (CCW from SE Hajar al-Aswad) */}
          <circle
            cx={cx}
            cy={cy}
            r={r}
            fill="none"
            stroke="var(--accent-gold)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            transform={`rotate(45 ${cx} ${cy}) scale(1, -1) translate(0, ${-2 * cy})`}
            style={{ transition: 'stroke-dashoffset 320ms cubic-bezier(0.16, 1, 0.3, 1)' }}
          />

          {/* Hatim / Hijr Ismail arc (North) */}
          <path d="M 122 69 A 19 19 0 0 1 158 69" fill="none" stroke="#B45309" strokeWidth="3" strokeLinecap="round" />
          <text x={cx} y="20" textAnchor="middle" fontSize="9" fill="var(--text-secondary)" fontWeight="bold">
            Hatîm
          </text>

          {/* Kaaba cube with Kiswah gold band */}
          <rect x="122" y="82" width="36" height="36" rx="3" fill="#0A101E" stroke="#D4A238" strokeWidth="2" />
          <rect x="122" y="90" width="36" height="4" fill="#D4A238" opacity="0.9" />

          {/* Hajar al-Aswad corner (SE) + clean outer leader label */}
          <circle cx="158" cy="118" r="7" fill="#38A17A" opacity="0.25" className="refik-halo-pulse" />
          <circle cx="158" cy="118" r="4.2" fill="#1E6B52" stroke="#F7F3EA" strokeWidth="1.2" />
          <line x1="162" y1="122" x2="200" y2="162" stroke="#1E6B52" strokeWidth="1" strokeOpacity="0.65" />
          <text x="202" y="176" textAnchor="middle" fontSize="9.5" fill="var(--text-primary)" fontWeight="bold">
            Hacerülesved
          </text>
          <text x="202" y="188" textAnchor="middle" fontSize="8" fill="#1E6B52" fontWeight="600">
            {lang === 'tr' ? 'Başlangıç' : 'Start'}
          </text>

          {/* Rukn al-Yamani corner (SW) + clean outer leader label */}
          <circle cx="122" cy="118" r="4" fill="#D4A238" stroke="#0F1D3A" strokeWidth="1.2" />
          <line x1="118" y1="122" x2="78" y2="162" stroke="#D4A238" strokeWidth="1" strokeOpacity="0.7" />
          <text x="76" y="176" textAnchor="middle" fontSize="9.5" fill="var(--text-primary)" fontWeight="bold">
            Rükn-i Yemânî
          </text>
          <text x="76" y="188" textAnchor="middle" fontSize="8" fill="var(--accent-gold-text)" fontWeight="600">
            Rabbenâ âtinâ
          </text>

          {/* User live marker */}
          <circle
            cx={markerX}
            cy={markerY}
            r="7.5"
            fill="#D4A238"
            stroke="#0F1D3A"
            strokeWidth="2.4"
            style={{ transition: 'cx 320ms cubic-bezier(0.16, 1, 0.3, 1), cy 320ms cubic-bezier(0.16, 1, 0.3, 1)' }}
          />
        </svg>
      ) : (
        <div className="flex flex-col items-center py-2">
          <div
            className="relative flex h-40 w-full items-center justify-center rounded-2xl bg-gradient-to-b from-[#0F1D3A] to-[#1A2E57]"
            style={{ perspective: '460px' }}
          >
            <div
              className="relative flex h-28 w-28 items-center justify-center rounded-full border-2 border-dashed border-[var(--accent-gold)]/70 transition-transform duration-300"
              style={{
                transform:
                  cameraAngle === 'top'
                    ? `rotateX(52deg) rotateZ(${yaw}deg)`
                    : `rotateX(68deg) rotateZ(${yaw + 35}deg)`,
              }}
            >
              <div className="relative h-12 w-12 rounded-sm border-2 border-[#D4A238] bg-[#0B0F17] shadow-xl">
                <div className="mt-2.5 h-1.5 w-full bg-[#D4A238]" />
                <span className="absolute -right-1.5 -bottom-1.5 h-3 w-3 rounded-full border border-white bg-[#1E6B52]" />
              </div>
              {/* Orbit position dot */}
              <span
                className="absolute h-3.5 w-3.5 rounded-full border-2 border-[#0F1D3A] bg-[#E5B44B] shadow"
                style={{
                  left: `${50 + 48 * Math.cos(rad)}%`,
                  top: `${50 - 48 * Math.sin(rad)}%`,
                  transform: 'translate(-50%, -50%)',
                }}
              />
            </div>
            <div className="absolute right-3 bottom-2 flex items-center gap-2 text-[11px] text-[#F7F3EA]/80">
              <span className="flex items-center gap-1">
                <span className="inline-block h-2 w-2 rounded-full bg-[#1E6B52]" />
                Hacerülesved
              </span>
            </div>
          </div>
          <input
            type="range"
            min={-180}
            max={180}
            value={yaw}
            onChange={(e) => setYaw(Number(e.target.value))}
            aria-label="3B Kâbe açısı"
            className="mt-2.5 w-52 accent-[var(--accent-gold)]"
          />
          <p className="text-xs text-[var(--text-secondary)]">
            {lang === 'tr' ? 'Kaydırarak 3B Kâbe açısını çevirin' : 'Drag slider to rotate 3D Kaaba'}
          </p>
        </div>
      )}
    </div>
  );
}
