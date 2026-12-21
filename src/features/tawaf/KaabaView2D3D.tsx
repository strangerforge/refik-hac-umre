import React, { useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import type { CounterMode } from '../../services/tawafEngine';

export function KaabaView2D3D({
  mode,
  lapProgressPct,
  sayDirection,
  lang,
  currentLap = 1,
  targetLaps = 7,
}: {
  mode: CounterMode;
  lapProgressPct: number;
  sayDirection: 'safa_to_marwa' | 'marwa_to_safa';
  lang: 'tr' | 'en';
  currentLap?: number;
  targetLaps?: number;
}) {
  const [viewMode, setViewMode] = useState<'2d' | '3d'>('2d');
  const [cameraAngle, setCameraAngle] = useState<'top' | 'side'>('side');
  const [yaw, setYaw] = useState(22);
  const [pitch, setPitch] = useState(-18);
  const [isDragging, setIsDragging] = useState(false);
  const dragRef = useRef<{ x: number; y: number; yaw: number; pitch: number } | null>(null);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const clientX = typeof e.clientX === 'number' && Number.isFinite(e.clientX) ? e.clientX : 0;
    const clientY = typeof e.clientY === 'number' && Number.isFinite(e.clientY) ? e.clientY : 0;
    dragRef.current = { x: clientX, y: clientY, yaw, pitch };
    setIsDragging(true);
    if (typeof e.currentTarget.setPointerCapture === 'function') {
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {
        // Ignore unsupported capture in synthetic test environments
      }
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current) return;
    const clientX = typeof e.clientX === 'number' && Number.isFinite(e.clientX) ? e.clientX : dragRef.current.x;
    const clientY = typeof e.clientY === 'number' && Number.isFinite(e.clientY) ? e.clientY : dragRef.current.y;
    const dx = clientX - dragRef.current.x;
    const dy = clientY - dragRef.current.y;
    const nextYaw = ((dragRef.current.yaw + dx * 0.8 + 180) % 360 + 360) % 360 - 180;
    const nextPitch = Math.max(-72, Math.min(-6, dragRef.current.pitch - dy * 0.5));
    setYaw(Math.round(nextYaw));
    setPitch(Math.round(nextPitch));
  };

  const handlePointerUp = () => {
    dragRef.current = null;
    setIsDragging(false);
  };

  const resetCamera = () => {
    setCameraAngle('side');
    setYaw(22);
    setPitch(-18);
  };

  const setPresetAngle = (preset: 'top' | 'side') => {
    setCameraAngle(preset);
    if (preset === 'top') {
      setPitch(-64);
    } else {
      setPitch(-18);
    }
  };

  // Mataf orbit geometry (centered at 140, 100 with generous label margins)
  const cx = 140;
  const cy = 100;
  const r = 56;
  const circumference = 2 * Math.PI * r;
  const clampedPct = Math.max(0, Math.min(100, lapProgressPct));
  const strokeDashoffset = circumference * (1 - clampedPct / 100);

  // Start at Hajar al-Aswad (SE corner = -45 deg in standard 2D top-down math, moving CCW)
  const rad = ((-45 + (clampedPct / 100) * 360) * Math.PI) / 180;
  const markerX = cx + r * Math.cos(rad);
  const markerY = cy - r * Math.sin(rad);

  // 3D ground ring (front face = +Z/bottom of ring, Hajar al-Aswad = front-left corner at 135 deg, moving CCW across the door)
  const rad3d = ((135 - (clampedPct / 100) * 360) * Math.PI) / 180;
  const hajar3dRad = (135 * Math.PI) / 180;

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
          <div className="flex items-center gap-1 text-xs font-semibold">
            <button
              type="button"
              onClick={() => setPresetAngle('top')}
              className={`rounded-lg px-2 py-1 ${
                cameraAngle === 'top' ? 'bg-[var(--accent-gold)] text-[#0F1D3A]' : 'bg-[var(--bg-elevated)]'
              }`}
            >
              {lang === 'tr' ? 'Üstten' : 'Top'}
            </button>
            <button
              type="button"
              onClick={() => setPresetAngle('side')}
              className={`rounded-lg px-2 py-1 ${
                cameraAngle === 'side' ? 'bg-[var(--accent-gold)] text-[#0F1D3A]' : 'bg-[var(--bg-elevated)]'
              }`}
            >
              {lang === 'tr' ? 'Yandan' : 'Side'}
            </button>
            <button
              type="button"
              onClick={resetCamera}
              aria-label={lang === 'tr' ? '3B açıyı sıfırla' : 'Reset 3D angle'}
              className="rounded-lg bg-[var(--bg-elevated)] p-1.5"
            >
              <RotateCcw className="h-3.5 w-3.5" />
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
        <div className="flex flex-col items-center py-1">
          <div
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            role="region"
            aria-label={lang === 'tr' ? '3B etkileşimli Kâbe' : '3D interactive Kaaba'}
            className="relative flex h-48 w-full select-none items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-b from-[#0F1D3A] via-[#13264B] to-[#0B152A]"
            style={{
              perspective: '680px',
              touchAction: 'none',
              cursor: isDragging ? 'grabbing' : 'grab',
            }}
          >
            {/* 3D scene wrapper rotating freely with drag or slider */}
            <div
              className="relative flex h-24 w-24 items-center justify-center"
              style={{
                transformStyle: 'preserve-3d',
                transform: `rotateX(${pitch}deg) rotateY(${yaw}deg)`,
                transition: isDragging ? 'none' : 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            >
              {/* Mataf orbit ring lying on the ground plane */}
              <div
                className="pointer-events-none absolute h-40 w-40 rounded-full border-2 border-dashed border-[#E5B44B]/60"
                style={{
                  transform: 'translateY(42px) rotateX(90deg)',
                  transformStyle: 'preserve-3d',
                }}
              >
                {/* Fixed green start line marker aligned with Hajar al-Aswad (front-left corner) */}
                <span
                  data-testid="kaaba-3d-start-line"
                  className="absolute h-2.5 w-2.5 rounded-full border border-white/80 bg-[#10B981]/80"
                  style={{
                    left: `${50 + 50 * Math.cos(hajar3dRad)}%`,
                    top: `${50 + 50 * Math.sin(hajar3dRad)}%`,
                    transform: 'translate(-50%, -50%)',
                  }}
                />
                {/* Moving pilgrim position marker (starts exactly at Hajar al-Aswad and moves CCW) */}
                <span
                  data-testid="kaaba-3d-pilgrim-marker"
                  className="absolute h-3.5 w-3.5 rounded-full border-2 border-white bg-[#E5B44B] shadow"
                  style={{
                    left: `${50 + 50 * Math.cos(rad3d)}%`,
                    top: `${50 + 50 * Math.sin(rad3d)}%`,
                    transform: 'translate(-50%, -50%)',
                  }}
                />
              </div>

              {/* 6-faced true CSS 3D Kaaba cube (84px x 84px x 84px) */}
              <div
                className="relative"
                style={{
                  width: '84px',
                  height: '84px',
                  transformStyle: 'preserve-3d',
                }}
              >
                {/* Front Face (NE wall: Golden Door slightly toward Hajar al-Aswad + Hajar al-Aswad on LEFT corner) */}
                <div
                  className="absolute inset-0 border border-[#D4A238]/60 bg-gradient-to-b from-[#161920] via-[#0A0D12] to-[#05070A]"
                  style={{ transform: 'translateZ(42px)' }}
                >
                  <div className="mt-4 h-3 w-full border-y border-[#F2CF73]/80 bg-gradient-to-r from-[#A6781E] via-[#F2CF73] to-[#A6781E]" />
                  {/* Golden Door (Bab al-Kaaba) — positioned slightly closer to Hajar al-Aswad (left corner) */}
                  <div
                    className="ml-6 mt-3 h-9 w-5 rounded-t-md border border-[#F2CF73] bg-gradient-to-b from-[#E8BF5A] to-[#8C6114] shadow-inner"
                    aria-hidden="true"
                  />
                  {/* Hajar al-Aswad on the LEFT corner of the door wall (East/SE corner) */}
                  <span
                    data-testid="kaaba-3d-hajar-aswad"
                    className="absolute left-0.5 bottom-1 h-2.5 w-2.5 rounded-full border border-white/90 bg-[#10B981] shadow"
                  />
                </div>

                {/* Back Face */}
                <div
                  className="absolute inset-0 border border-[#D4A238]/50 bg-gradient-to-b from-[#12151C] via-[#090B10] to-[#05070A]"
                  style={{ transform: 'rotateY(180deg) translateZ(42px)' }}
                >
                  <div className="mt-4 h-3 w-full border-y border-[#F2CF73]/70 bg-gradient-to-r from-[#8C6114] via-[#D9AF49] to-[#8C6114]" />
                </div>

                {/* Right Face */}
                <div
                  className="absolute inset-0 border border-[#D4A238]/50 bg-gradient-to-b from-[#141820] via-[#0A0C12] to-[#05070A]"
                  style={{ transform: 'rotateY(90deg) translateZ(42px)' }}
                >
                  <div className="mt-4 h-3 w-full border-y border-[#F2CF73]/75 bg-gradient-to-r from-[#A6781E] via-[#E8BF5A] to-[#A6781E]" />
                </div>

                {/* Left Face */}
                <div
                  className="absolute inset-0 border border-[#D4A238]/50 bg-gradient-to-b from-[#11141B] via-[#080A0F] to-[#040609]"
                  style={{ transform: 'rotateY(-90deg) translateZ(42px)' }}
                >
                  <div className="mt-4 h-3 w-full border-y border-[#F2CF73]/70 bg-gradient-to-r from-[#8C6114] via-[#D9AF49] to-[#8C6114]" />
                </div>

                {/* Top Face (Roof with live lap counter) */}
                <div
                  className="absolute inset-0 flex items-center justify-center border border-[#D4A238]/70 bg-[#1B1F27]"
                  style={{ transform: 'rotateX(90deg) translateZ(42px)' }}
                >
                  <div className="flex h-16 w-16 items-center justify-center rounded-sm border border-[#D4A238]/50 bg-[#101319]">
                    <span className="text-xs font-extrabold tracking-wide text-[#E5B44B] tabular-nums">
                      {currentLap}/{targetLaps}
                    </span>
                  </div>
                </div>

                {/* Bottom Face (Base shadow) */}
                <div
                  className="absolute inset-0 bg-[#040608]/90 shadow-2xl"
                  style={{ transform: 'rotateX(-90deg) translateZ(42px)' }}
                />
              </div>
            </div>

            <span className="pointer-events-none absolute left-2.5 top-2 rounded-full bg-black/45 px-2.5 py-0.5 text-[10px] font-semibold text-[#F7F3EA]">
              {lang === 'tr' ? 'Döndürmek için sürükleyin' : 'Drag to rotate'}
            </span>
            <div className="pointer-events-none absolute right-2.5 bottom-2 flex items-center gap-1 rounded-full bg-black/45 px-2.5 py-0.5 text-[10px] text-[#F7F3EA]/90">
              <span className="inline-block h-2 w-2 shrink-0 rounded-full bg-[#10B981]" />
              <span>{lang === 'tr' ? 'Hacerülesved (Başlangıç)' : 'Hajar al-Aswad (Start)'}</span>
            </div>
          </div>

          <div className="mt-2.5 flex w-full max-w-xs items-center gap-2 text-[11px] font-semibold text-[var(--text-secondary)]">
            <span>{lang === 'tr' ? 'Açı' : 'Angle'}</span>
            <input
              type="range"
              min={-180}
              max={180}
              value={yaw}
              onChange={(e) => setYaw(Number(e.target.value))}
              aria-label="3B Kâbe açısı"
              className="flex-1 accent-[var(--accent-gold)]"
            />
            <span className="w-10 text-right tabular-nums text-[var(--text-primary)]">{yaw}°</span>
          </div>
        </div>
      )}
    </div>
  );
}
