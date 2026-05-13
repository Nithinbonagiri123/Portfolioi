// Pure SVG illustrations — no JS, no scroll listeners.
// Used in Hero and Contact sections.

export function MountainRange({ className = '', style }) {
  return (
    <svg
      viewBox="0 0 1600 600"
      preserveAspectRatio="xMidYMax slice"
      className={className}
      style={style}
    >
      <defs>
        <linearGradient id="mtn-back" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%"   stopColor="#2a2218" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#0a0e18" stopOpacity="0.85" />
        </linearGradient>
        <linearGradient id="mtn-mid" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%"   stopColor="#1c1810" />
          <stop offset="100%" stopColor="#0a0e18" />
        </linearGradient>
        <linearGradient id="mtn-front" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%"   stopColor="#0d1018" />
          <stop offset="100%" stopColor="#040508" />
        </linearGradient>
        <linearGradient id="snow" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%"   stopColor="#e8c89a" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#d4a574" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Background range — softest, lightest */}
      <path
        d="M0,420 L0,360 L120,300 L240,340 L360,260 L500,320 L640,240 L780,310 L900,250 L1040,310 L1180,260 L1320,320 L1450,280 L1600,330 L1600,420 Z"
        fill="url(#mtn-back)"
      />

      {/* Mid range */}
      <path
        d="M0,460 L0,400 L100,360 L220,420 L340,330 L460,400 L600,310 L740,400 L880,340 L1020,400 L1160,330 L1300,410 L1440,360 L1600,400 L1600,460 Z"
        fill="url(#mtn-mid)"
      />

      {/* Snow caps on mid range — warm gold tint */}
      <path
        d="M340,330 L370,355 L400,340 L380,355 L350,360 Z"
        fill="url(#snow)"
      />
      <path
        d="M600,310 L640,345 L680,330 L640,350 Z"
        fill="url(#snow)"
      />
      <path
        d="M880,340 L915,365 L950,345 L915,365 Z"
        fill="url(#snow)"
      />

      {/* Front range — sharpest, darkest */}
      <path
        d="M0,600 L0,470 L80,440 L180,500 L300,420 L420,500 L540,420 L680,490 L820,420 L960,490 L1100,430 L1240,490 L1380,440 L1520,500 L1600,460 L1600,600 Z"
        fill="url(#mtn-front)"
      />
    </svg>
  );
}

export function Climber({ className = '', style }) {
  // Simple silhouette — backpack figure on a peak
  return (
    <svg viewBox="0 0 60 80" className={`climber ${className}`} style={style}>
      {/* Peak/rock under climber */}
      <path d="M5,75 L25,55 L40,68 L55,75 Z" fill="#040508" />
      {/* Body */}
      <g fill="#0a0e18" stroke="#d4a574" strokeWidth="0.6">
        {/* Backpack */}
        <rect x="22" y="38" width="11" height="13" rx="1.5" />
        {/* Torso */}
        <path d="M24,40 L32,40 L34,52 L23,52 Z" />
        {/* Head */}
        <circle cx="28" cy="35" r="3.2" />
        {/* Arms */}
        <path d="M24,42 L19,49 M32,42 L37,48" strokeLinecap="round" />
        {/* Legs */}
        <path d="M26,52 L24,62 M30,52 L33,62" strokeLinecap="round" />
        {/* Trekking pole */}
        <path d="M37,46 L40,62" strokeLinecap="round" stroke="#d4a574" strokeWidth="0.5" />
      </g>
    </svg>
  );
}

export function CloudBlob({ className = '', style, variant = 1 }) {
  const paths = {
    1: 'M30,40 C30,28 40,20 55,22 C65,12 85,12 90,25 C105,22 115,32 110,45 C115,52 105,60 90,58 C82,65 65,65 58,58 C45,62 30,55 30,40 Z',
    2: 'M20,38 C18,28 30,20 45,24 C55,12 75,15 78,28 C95,28 100,42 88,50 C90,58 75,60 65,55 C55,62 35,58 28,50 C18,48 18,42 20,38 Z',
    3: 'M10,38 C10,28 22,22 35,25 C40,15 60,15 65,28 C80,28 85,40 75,48 C72,55 55,55 48,50 C38,55 22,52 18,48 C10,46 10,42 10,38 Z',
  };
  return (
    <svg viewBox="0 0 120 80" className={className} style={style}>
      <path d={paths[variant]} fill="currentColor" opacity="0.85" />
    </svg>
  );
}
