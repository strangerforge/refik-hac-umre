import type { SacredArtVariant } from '../data/siyerPlaces';

interface SacredPlaceArtProps {
  variant: SacredArtVariant;
  className?: string;
}

export function SacredPlaceArt({ variant, className = 'w-full h-28' }: SacredPlaceArtProps) {
  const gradId = `rfk-art-${variant}`;
  return (
    <svg
      viewBox="0 0 320 120"
      className={`${className} rounded-xl overflow-hidden block`}
      role="img"
      aria-label={variant}
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0E1B36" />
          <stop offset="55%" stopColor="#1A3260" />
          <stop offset="100%" stopColor="#26477E" />
        </linearGradient>
      </defs>
      <rect width="320" height="120" fill={`url(#${gradId})`} />
      {/* Subtle geometric stars */}
      <circle cx="34" cy="24" r="1.5" fill="#E8C97A" opacity="0.7" />
      <circle cx="78" cy="16" r="1" fill="#E8C97A" opacity="0.5" />
      <circle cx="268" cy="22" r="1.6" fill="#E8C97A" opacity="0.7" />
      <circle cx="294" cy="36" r="1" fill="#E8C97A" opacity="0.45" />
      {/* Crescent moon */}
      <path d="M276 26 A10 10 0 1 1 264 16 A8 8 0 1 0 276 26 Z" fill="#E8C97A" opacity="0.85" />

      {variant === 'kaaba' && (
        <g>
          <ellipse cx="160" cy="100" rx="115" ry="14" fill="none" stroke="#E8C97A" strokeOpacity="0.35" strokeWidth="1.5" />
          <ellipse cx="160" cy="100" rx="85" ry="10" fill="none" stroke="#E8C97A" strokeOpacity="0.5" strokeWidth="1.5" />
          <rect x="132" y="34" width="56" height="62" rx="3" fill="#0B1120" stroke="#E8C97A" strokeWidth="1.6" />
          <rect x="132" y="48" width="56" height="9" fill="#D4AF37" />
          <rect x="166" y="64" width="11" height="20" rx="1.5" fill="#E8C97A" />
          <circle cx="136" cy="86" r="3" fill="#10B981" stroke="#FFF" strokeWidth="1" />
        </g>
      )}

      {variant === 'safa-merve' && (
        <g>
          <path d="M0 105 Q55 56 105 92 L105 120 L0 120 Z" fill="#243B6B" stroke="#E8C97A" strokeWidth="1.2" />
          <path d="M215 92 Q265 56 320 105 L320 120 L215 120 Z" fill="#243B6B" stroke="#E8C97A" strokeWidth="1.2" />
          <line x1="92" y1="88" x2="228" y2="88" stroke="#E8C97A" strokeWidth="3" strokeDasharray="7 5" />
          <circle cx="92" cy="88" r="6" fill="#E8C97A" />
          <circle cx="228" cy="88" r="6" fill="#10B981" />
          <rect x="132" y="54" width="56" height="8" rx="4" fill="#10B981" opacity="0.85" />
        </g>
      )}

      {variant === 'hira' && (
        <g>
          <polygon points="35,120 160,26 285,120" fill="#1F355E" stroke="#E8C97A" strokeWidth="1.4" />
          <polygon points="105,120 160,48 215,120" fill="#132345" />
          <path d="M148 76 Q160 58 172 76 L172 95 L148 95 Z" fill="#0B1120" stroke="#E8C97A" strokeWidth="1.2" />
          <circle cx="160" cy="40" r="16" fill="#E8C97A" opacity="0.16" />
          <circle cx="160" cy="40" r="5" fill="#FDE68A" />
        </g>
      )}

      {variant === 'sevr' && (
        <g>
          <polygon points="20,120 120,38 220,120" fill="#1C3159" stroke="#E8C97A" strokeWidth="1.2" />
          <polygon points="130,120 225,44 310,120" fill="#15274B" stroke="#E8C97A" strokeWidth="1.2" />
          <path d="M110 86 Q122 68 134 86 L134 104 L110 104 Z" fill="#0A1020" stroke="#E8C97A" strokeWidth="1.2" />
          <path d="M180 42 Q188 35 196 42" fill="none" stroke="#F8FAFC" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M198 48 Q204 43 210 48" fill="none" stroke="#F8FAFC" strokeWidth="1.4" strokeLinecap="round" />
        </g>
      )}

      {variant === 'arafat' && (
        <g>
          <path d="M0 108 Q160 88 320 108 L320 120 L0 120 Z" fill="#1C335E" />
          <polygon points="90,104 160,46 230,104" fill="#264378" stroke="#E8C97A" strokeWidth="1.3" />
          <rect x="157" y="24" width="6" height="24" rx="1.5" fill="#F8FAFC" stroke="#E8C97A" strokeWidth="1" />
          <circle cx="160" cy="24" r="18" fill="#E8C97A" opacity="0.14" />
        </g>
      )}

      {variant === 'mina' && (
        <g>
          <rect x="0" y="96" width="320" height="24" fill="#142547" />
          {[42, 98, 154, 210, 266].map((x) => (
            <g key={x}>
              <polygon points={`${x - 24},98 ${x},62 ${x + 24},98`} fill="#F8F4EC" opacity="0.9" stroke="#E8C97A" strokeWidth="1.2" />
              <line x1={x} y1="62" x2={x} y2="98" stroke="#CBD5E1" strokeWidth="1" />
            </g>
          ))}
        </g>
      )}

      {variant === 'muzdalifah' && (
        <g>
          <path d="M0 98 Q160 84 320 98 L320 120 L0 120 Z" fill="#16284C" />
          <circle cx="90" cy="36" r="1.8" fill="#FDE68A" />
          <circle cx="145" cy="24" r="2" fill="#FDE68A" />
          <circle cx="205" cy="34" r="1.6" fill="#FDE68A" />
          <circle cx="235" cy="52" r="1.3" fill="#FDE68A" />
          {[118, 136, 152, 168, 184, 198, 160].map((x, idx) => (
            <ellipse key={idx} cx={x} cy={idx === 6 ? 108 : 102} rx="6" ry="3.5" fill="#E8C97A" opacity="0.8" />
          ))}
        </g>
      )}

      {variant === 'nabawi' && (
        <g>
          <rect x="70" y="76" width="180" height="32" rx="3" fill="#F8F4EC" opacity="0.92" />
          <path d="M126 76 Q160 22 194 76 Z" fill="#15803D" stroke="#E8C97A" strokeWidth="1.6" />
          <line x1="160" y1="30" x2="160" y2="20" stroke="#E8C97A" strokeWidth="2" />
          {/* Minarets */}
          <rect x="82" y="28" width="9" height="48" fill="#F8F4EC" />
          <polygon points="81,28 86.5,16 92,28" fill="#E8C97A" />
          <rect x="229" y="28" width="9" height="48" fill="#F8F4EC" />
          <polygon points="228,28 233.5,16 239,28" fill="#E8C97A" />
          {[96, 118, 140, 180, 202, 224].map((x) => (
            <path key={x} d={`M${x - 7} 108 L${x - 7} 92 Q${x} 84 ${x + 7} 92 L${x + 7} 108 Z`} fill="#1A3260" />
          ))}
        </g>
      )}

      {variant === 'quba' && (
        <g>
          <rect x="78" y="74" width="164" height="34" rx="3" fill="#F8F4EC" opacity="0.94" />
          <path d="M132 74 Q160 36 188 74 Z" fill="#F8F4EC" stroke="#E8C97A" strokeWidth="1.5" />
          <path d="M92 74 Q110 52 128 74 Z" fill="#E2E8F0" stroke="#E8C97A" strokeWidth="1" />
          <path d="M192 74 Q210 52 228 74 Z" fill="#E2E8F0" stroke="#E8C97A" strokeWidth="1" />
          <rect x="64" y="34" width="8" height="74" fill="#F8F4EC" />
          <polygon points="63,34 68,22 73,34" fill="#E8C97A" />
          <rect x="248" y="34" width="8" height="74" fill="#F8F4EC" />
          <polygon points="247,34 252,22 257,34" fill="#E8C97A" />
        </g>
      )}

      {variant === 'uhud' && (
        <g>
          <path d="M0 112 L52 54 L112 72 L175 34 L245 64 L320 112 L320 120 L0 120 Z" fill="#7C3F2C" opacity="0.72" stroke="#E8C97A" strokeWidth="1.4" />
          <path d="M0 116 L90 78 L160 94 L235 76 L320 116 L320 120 L0 120 Z" fill="#1B3057" opacity="0.85" />
        </g>
      )}

      {variant === 'miqat' && (
        <g>
          <rect x="76" y="74" width="168" height="34" rx="4" fill="#F8F4EC" opacity="0.92" />
          <path d="M134 74 Q160 34 186 74 Z" fill="#E8C97A" opacity="0.92" />
          <rect x="150" y="84" width="20" height="24" rx="10" fill="#1A3260" />
          <path d="M40 108 L76 108 M244 108 L280 108" stroke="#E8C97A" strokeWidth="2" strokeDasharray="5 4" />
        </g>
      )}

      {variant === 'mosque' && (
        <g>
          <rect x="86" y="74" width="148" height="34" rx="3" fill="#F8F4EC" opacity="0.92" />
          <path d="M128 74 Q160 30 192 74 Z" fill="#2A4C87" stroke="#E8C97A" strokeWidth="1.6" />
          <rect x="72" y="38" width="8" height="70" fill="#F8F4EC" />
          <polygon points="71,38 76,26 81,38" fill="#E8C97A" />
          <rect x="240" y="38" width="8" height="70" fill="#F8F4EC" />
          <polygon points="239,38 244,26 249,38" fill="#E8C97A" />
          {[116, 160, 204].map((x) => (
            <path key={x} d={`M${x - 10} 108 L${x - 10} 92 Q${x} 82 ${x + 10} 92 L${x + 10} 108 Z`} fill="#1A3260" />
          ))}
        </g>
      )}
    </svg>
  );
}
