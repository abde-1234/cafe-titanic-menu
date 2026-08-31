interface TitanicShipIconProps {
  className?: string;
  size?: number;
}

export function TitanicShipIcon({ className = 'w-10 h-10', size }: TitanicShipIconProps) {
  return (
    <svg
      viewBox="0 0 120 70"
      fill="currentColor"
      className={className}
      style={size ? { width: size, height: size * 0.58 } : undefined}
      aria-hidden="true"
    >
      {/* 3 Smokestacks / Chimneys with gold tops */}
      <rect x="42" y="10" width="6" height="18" rx="1" fill="#d4af37" />
      <rect x="54" y="8" width="6" height="20" rx="1" fill="#dfb758" />
      <rect x="66" y="10" width="6" height="18" rx="1" fill="#d4af37" />
      
      {/* Smoke puffs */}
      <circle cx="45" cy="5" r="2.5" fill="#fceaa1" opacity="0.7" />
      <circle cx="57" cy="3" r="2.5" fill="#fceaa1" opacity="0.7" />
      <circle cx="69" cy="5" r="2.5" fill="#fceaa1" opacity="0.7" />

      {/* Bridge / Upper Decks */}
      <path
        d="M32 28 L82 28 L78 36 L28 36 Z"
        fill="#dfb758"
      />
      
      {/* Cabin Portholes */}
      <circle cx="36" cy="32" r="1.5" fill="#0c0d10" />
      <circle cx="44" cy="32" r="1.5" fill="#0c0d10" />
      <circle cx="52" cy="32" r="1.5" fill="#0c0d10" />
      <circle cx="60" cy="32" r="1.5" fill="#0c0d10" />
      <circle cx="68" cy="32" r="1.5" fill="#0c0d10" />
      <circle cx="76" cy="32" r="1.5" fill="#0c0d10" />

      {/* Main Ship Hull */}
      <path
        d="M14 38 L102 38 Q108 38 104 46 L92 56 Q88 58 80 58 L24 58 Q14 58 10 46 Z"
        fill="#d4af37"
      />

      {/* Hull golden trim stripe */}
      <path
        d="M16 43 L100 43"
        stroke="#fceaa1"
        strokeWidth="1.5"
        strokeLinecap="round"
      />

      {/* Water Waves beneath */}
      <path
        d="M4 63 Q20 57 36 63 T68 63 T100 63 T116 63"
        fill="none"
        stroke="#dfb758"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M12 67 Q28 62 44 67 T76 67 T108 67"
        fill="none"
        stroke="#fceaa1"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.6"
      />
    </svg>
  );
}
