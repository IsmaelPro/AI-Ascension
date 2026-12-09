export default function MapBackground() {
  return (
    <svg
      className="absolute inset-0 w-full h-full"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        {/* Parchment base gradient */}
        <radialGradient id="parchment-grad" cx="50%" cy="45%" r="65%">
          <stop offset="0%"   stopColor="#2a2010" />
          <stop offset="40%"  stopColor="#1a1508" />
          <stop offset="100%" stopColor="#0d0b04" />
        </radialGradient>

        {/* Vignette overlay */}
        <radialGradient id="vignette" cx="50%" cy="50%" r="70%">
          <stop offset="40%"  stopColor="transparent" />
          <stop offset="100%" stopColor="rgba(0,0,0,0.75)" />
        </radialGradient>

        {/* Noise / grain filter */}
        <filter id="grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" result="noise" />
          <feColorMatrix type="saturate" values="0" in="noise" result="grayNoise" />
          <feBlend in="SourceGraphic" in2="grayNoise" mode="multiply" result="blended" />
          <feComposite in="blended" in2="SourceGraphic" operator="in" />
        </filter>

        {/* Worn paper texture */}
        <filter id="paper">
          <feTurbulence type="turbulence" baseFrequency="0.02 0.05" numOctaves="4" seed="3" result="warp" />
          <feDisplacementMap in="SourceGraphic" in2="warp" scale="4" xChannelSelector="R" yChannelSelector="G" />
        </filter>

        {/* Glow filter for active regions */}
        <filter id="glow-green" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
        <filter id="glow-blue" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="6" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>

        {/* Road/path pattern */}
        <pattern id="road-dash" patternUnits="userSpaceOnUse" width="16" height="4">
          <rect width="10" height="2" y="1" fill="#5a4a2a" opacity="0.8" rx="1" />
        </pattern>

        {/* Mountain pattern */}
        <pattern id="mountains" patternUnits="userSpaceOnUse" width="40" height="30">
          <polygon points="20,2 36,28 4,28" fill="none" stroke="#3a3020" strokeWidth="1.5" opacity="0.4" />
          <polygon points="30,8 42,28 18,28" fill="none" stroke="#3a3020" strokeWidth="1" opacity="0.25" />
        </pattern>

        {/* Forest pattern */}
        <pattern id="trees" patternUnits="userSpaceOnUse" width="20" height="20">
          <circle cx="10" cy="10" r="5" fill="none" stroke="#2a3a20" strokeWidth="1.2" opacity="0.35" />
          <line x1="10" y1="15" x2="10" y2="19" stroke="#2a3a20" strokeWidth="1" opacity="0.3" />
        </pattern>
      </defs>

      {/* Base parchment */}
      <rect width="100%" height="100%" fill="url(#parchment-grad)" />

      {/* Terrain zones — forest areas */}
      <ellipse cx="12%" cy="62%" rx="14%" ry="10%" fill="url(#trees)" opacity="0.6" />
      <ellipse cx="85%" cy="30%" rx="10%" ry="8%"  fill="url(#trees)" opacity="0.5" />
      <ellipse cx="55%" cy="85%" rx="12%" ry="7%"  fill="url(#trees)" opacity="0.5" />

      {/* Terrain zones — mountain ranges */}
      <ellipse cx="55%" cy="18%" rx="20%" ry="8%"  fill="url(#mountains)" opacity="0.7" />
      <ellipse cx="88%" cy="62%" rx="10%" ry="12%" fill="url(#mountains)" opacity="0.6" />

      {/* Sea / water area bottom-right */}
      <ellipse cx="90%" cy="90%" rx="18%" ry="14%"
        fill="#0d1a2a" opacity="0.5" />
      <ellipse cx="90%" cy="90%" rx="18%" ry="14%"
        fill="none" stroke="#1a3a5a" strokeWidth="1" opacity="0.4" />
      {/* Waves */}
      {[0,1,2,3].map(i => (
        <path
          key={i}
          d={`M ${72 + i*3}% ${84 + i*2}% q 3% -1.5% 6% 0 q 3% 1.5% 6% 0`}
          fill="none" stroke="#1e4a6a" strokeWidth="0.8" opacity="0.4"
        />
      ))}

      {/* Coordinate grid — faint */}
      {[10,20,30,40,50,60,70,80,90].map(x => (
        <line key={`v${x}`} x1={`${x}%`} y1="0" x2={`${x}%`} y2="100%"
          stroke="#3a3020" strokeWidth="0.4" opacity="0.2" />
      ))}
      {[10,20,30,40,50,60,70,80,90].map(y => (
        <line key={`h${y}`} x1="0" y1={`${y}%`} x2="100%" y2={`${y}%`}
          stroke="#3a3020" strokeWidth="0.4" opacity="0.2" />
      ))}

      {/* Compass rose — bottom left */}
      <g transform="translate(6%, 88%) scale(0.06)">
        <circle cx="0" cy="0" r="80" fill="none" stroke="#8a7040" strokeWidth="3" opacity="0.5" />
        <polygon points="0,-70 -10,-20 0,-30 10,-20" fill="#8a7040" opacity="0.6" />
        <polygon points="0,70 -10,20 0,30 10,20"   fill="#5a4a30" opacity="0.5" />
        <polygon points="-70,0 -20,-10 -30,0 -20,10" fill="#5a4a30" opacity="0.5" />
        <polygon points="70,0 20,-10 30,0 20,10"    fill="#5a4a30" opacity="0.5" />
        <text x="-6" y="-78" fill="#8a7040" fontSize="28" opacity="0.7" fontFamily="serif">N</text>
      </g>

      {/* Title cartouche */}
      <g opacity="0.35">
        <rect x="30%" y="1.5%" width="40%" height="7%" rx="4"
          fill="none" stroke="#8a7040" strokeWidth="1" />
        <rect x="30.5%" y="2%" width="39%" height="6%" rx="3"
          fill="none" stroke="#6a5030" strokeWidth="0.5" />
      </g>

      {/* Grain overlay */}
      <rect width="100%" height="100%" fill="transparent" filter="url(#grain)" opacity="0.08" />

      {/* Vignette */}
      <rect width="100%" height="100%" fill="url(#vignette)" />
    </svg>
  )
}
