export default function MapBackground() {
  return (
    <svg
      className="absolute inset-0 w-full h-full"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 1000 580"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        {/* ── Gradients ── */}
        <radialGradient id="sky-grad" cx="50%" cy="0%" r="80%">
          <stop offset="0%"   stopColor="#1a2a4a" />
          <stop offset="100%" stopColor="#0a0d14" />
        </radialGradient>

        {/* Forest biome */}
        <radialGradient id="forest-grad" cx="50%" cy="50%" r="60%">
          <stop offset="0%"   stopColor="#1a3a1a" />
          <stop offset="100%" stopColor="#0d1f0d" />
        </radialGradient>

        {/* Frozen mountains */}
        <radialGradient id="frozen-grad" cx="50%" cy="30%" r="70%">
          <stop offset="0%"   stopColor="#c8dff0" stopOpacity="0.15" />
          <stop offset="100%" stopColor="#0a1520" stopOpacity="0" />
        </radialGradient>

        {/* Desert */}
        <radialGradient id="desert-grad" cx="50%" cy="50%" r="60%">
          <stop offset="0%"   stopColor="#6b4a10" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#3a2508" stopOpacity="0" />
        </radialGradient>

        {/* Volcano */}
        <radialGradient id="volcano-grad" cx="50%" cy="80%" r="60%">
          <stop offset="0%"   stopColor="#8b2000" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#1a0a00" stopOpacity="0" />
        </radialGradient>

        {/* Futuristic city */}
        <radialGradient id="city-grad" cx="50%" cy="50%" r="60%">
          <stop offset="0%"   stopColor="#0a2a4a" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#050a14" stopOpacity="0" />
        </radialGradient>

        {/* Space */}
        <radialGradient id="space-grad" cx="50%" cy="50%" r="60%">
          <stop offset="0%"   stopColor="#0a0a2a" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#000005" stopOpacity="0" />
        </radialGradient>

        {/* Ocean */}
        <linearGradient id="ocean-grad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%"   stopColor="#0a2a4a" />
          <stop offset="100%" stopColor="#050d1a" />
        </linearGradient>

        {/* Lava glow */}
        <radialGradient id="lava-glow" cx="50%" cy="100%" r="60%">
          <stop offset="0%"   stopColor="#ff4400" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#ff0000" stopOpacity="0" />
        </radialGradient>

        {/* Filters */}
        <filter id="blur-soft">
          <feGaussianBlur stdDeviation="8" />
        </filter>
        <filter id="blur-med">
          <feGaussianBlur stdDeviation="4" />
        </filter>
        <filter id="glow-fire">
          <feGaussianBlur stdDeviation="3" result="b" />
          <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
        <filter id="glow-neon">
          <feGaussianBlur stdDeviation="2" result="b" />
          <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
        <filter id="glow-star">
          <feGaussianBlur stdDeviation="1.5" result="b" />
          <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
        <filter id="noise">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="4" result="n" />
          <feColorMatrix type="saturate" values="0" in="n" result="g" />
          <feBlend in="SourceGraphic" in2="g" mode="soft-light" />
        </filter>
        <clipPath id="map-clip">
          <rect width="1000" height="580" />
        </clipPath>
      </defs>

      <g clipPath="url(#map-clip)">

        {/* ════════════════════════════════════════
            BASE — night sky background
        ════════════════════════════════════════ */}
        <rect width="1000" height="580" fill="url(#sky-grad)" />

        {/* Scattered stars */}
        {[
          [50,30],[120,15],[200,45],[310,20],[450,10],[560,35],[680,18],[780,40],[900,12],[960,55],
          [80,80],[170,65],[260,90],[380,55],[500,70],[620,60],[740,85],[860,70],[980,45],
          [30,120],[140,110],[230,130],[350,100],[470,115],[590,95],[710,125],[830,105],[950,88],
        ].map(([x,y], i) => (
          <circle key={i} cx={x} cy={y} r={Math.random()*1.2+0.4}
            fill="white" opacity={0.3 + (i%5)*0.1} />
        ))}

        {/* ════════════════════════════════════════
            OCEAN — right side
        ════════════════════════════════════════ */}
        <path d="M 820 0 Q 900 100 950 200 Q 1000 300 1000 400 L 1000 580 L 820 580 Q 780 480 760 380 Q 740 280 780 180 Q 800 80 820 0 Z"
          fill="url(#ocean-grad)" opacity="0.9" />
        {/* Waves */}
        {[1,2,3,4,5,6].map(i => (
          <path key={i}
            d={`M 840 ${80+i*60} Q ${860+i*5} ${70+i*60} ${880+i*3} ${80+i*60} Q ${900+i*4} ${90+i*60} ${920} ${80+i*60}`}
            fill="none" stroke="#1e4a7a" strokeWidth="1.2" opacity="0.4" />
        ))}
        {/* Ocean label */}
        <text x="905" y="300" fill="#1e4a7a" fontSize="11" opacity="0.5"
          fontFamily="Georgia,serif" textAnchor="middle" transform="rotate(90,905,300)">
          OCEANO ARCANO
        </text>

        {/* ════════════════════════════════════════
            BIOME 1 — FOREST (bottom-left) — Vilarejo
        ════════════════════════════════════════ */}
        {/* Forest ground */}
        <ellipse cx="160" cy="400" rx="180" ry="130" fill="#0d2010" opacity="0.95" />
        <ellipse cx="160" cy="400" rx="180" ry="130" fill="url(#forest-grad)" />

        {/* Grass texture */}
        <ellipse cx="160" cy="430" rx="160" ry="80" fill="#122a12" opacity="0.8" />

        {/* Tree canopy layers — back */}
        {[
          [60,370,38],[100,350,45],[145,340,50],[190,345,47],[235,355,42],[275,370,36],
          [40,395,30],[80,375,36],[120,365,40],[165,360,43],[210,368,38],[255,378,33],
        ].map(([x,y,r],i) => (
          <ellipse key={i} cx={x} cy={y} rx={r} ry={r*0.8}
            fill={`hsl(${125+i*3}, ${40+i*2}%, ${10+i}%)`} opacity="0.9" />
        ))}

        {/* Tree trunks */}
        {[[70,395],[110,378],[150,368],[195,370],[238,380],[272,392]].map(([x,y],i) => (
          <rect key={i} x={x-2} y={y} width="4" height="20"
            fill="#2a1a08" opacity="0.7" />
        ))}

        {/* Tree canopy — front brighter */}
        {[
          [55,375,25],[95,358,30],[135,348,33],[175,350,32],[215,358,28],[258,370,24],
        ].map(([x,y,r],i) => (
          <ellipse key={i} cx={x} cy={y} rx={r} ry={r*0.75}
            fill={`hsl(${130+i*4}, 45%, ${14+i*2}%)`} opacity="0.95" />
        ))}

        {/* Fireflies */}
        {[[90,385],[140,370],[175,382],[220,375]].map(([x,y],i) => (
          <circle key={i} cx={x} cy={y} r="1.5"
            fill="#aaff44" opacity="0.7" filter="url(#glow-neon)" />
        ))}

        {/* Forest mist */}
        <ellipse cx="155" cy="425" rx="155" ry="30"
          fill="#1a3a1a" opacity="0.4" filter="url(#blur-soft)" />

        {/* ════════════════════════════════════════
            BIOME 2 — FROZEN MOUNTAINS (top-center) — Fortaleza
        ════════════════════════════════════════ */}
        <ellipse cx="370" cy="195" rx="160" ry="120" fill="#0a1a2a" opacity="0.8" />
        <ellipse cx="370" cy="195" rx="160" ry="120" fill="url(#frozen-grad)" />

        {/* Mountain silhouettes — back */}
        <polygon points="260,260 310,150 360,260" fill="#1a2a3a" opacity="0.9" />
        <polygon points="300,260 360,120 420,260" fill="#1e3040" opacity="0.95" />
        <polygon points="340,260 410,100 480,260" fill="#1a2a3a" opacity="0.9" />
        <polygon points="390,260 450,130 510,260" fill="#1e2e3c" opacity="0.85" />

        {/* Snow caps */}
        <polygon points="310,150 335,185 285,185" fill="#c8dff0" opacity="0.7" />
        <polygon points="360,120 390,165 330,165" fill="#d8eaf8" opacity="0.8" />
        <polygon points="410,100 445,152 375,152" fill="#e0eef8" opacity="0.85" />
        <polygon points="450,130 478,170 422,170" fill="#c8dff0" opacity="0.7" />

        {/* Snow details */}
        <path d="M 355 148 Q 365 142 375 148" fill="none" stroke="white" strokeWidth="1" opacity="0.5" />
        <path d="M 405 128 Q 420 120 435 128" fill="none" stroke="white" strokeWidth="1" opacity="0.5" />

        {/* Ice crystals */}
        {[[290,200],[330,190],[380,185],[430,195],[470,205]].map(([x,y],i) => (
          <polygon key={i}
            points={`${x},${y-6} ${x+3},${y} ${x},${y+6} ${x-3},${y}`}
            fill="#a0d0f0" opacity="0.4" />
        ))}

        {/* Frozen mist */}
        <ellipse cx="375" cy="255" rx="145" ry="25"
          fill="#8ab8d8" opacity="0.1" filter="url(#blur-soft)" />

        {/* Aurora-like glow above mountains */}
        <path d="M 240 160 Q 320 130 400 150 Q 480 170 520 155"
          fill="none" stroke="#40a0c0" strokeWidth="8" opacity="0.08"
          filter="url(#blur-soft)" />

        {/* ════════════════════════════════════════
            BIOME 3 — DESERT (top-right area) — Torre
        ════════════════════════════════════════ */}
        <ellipse cx="620" cy="175" rx="150" ry="110" fill="#2a1a06" opacity="0.85" />
        <ellipse cx="620" cy="175" rx="150" ry="110" fill="url(#desert-grad)" />

        {/* Sand dunes */}
        <path d="M 490 220 Q 530 180 570 200 Q 610 220 650 185 Q 690 150 730 175 Q 760 195 780 220 L 780 260 L 490 260 Z"
          fill="#3a2808" opacity="0.95" />
        <path d="M 500 240 Q 545 215 585 230 Q 625 245 665 215 Q 700 190 735 210 Q 760 225 775 245"
          fill="none" stroke="#6b4a18" strokeWidth="1.5" opacity="0.6" />

        {/* Pyramid */}
        <polygon points="590,135 630,205 550,205" fill="#4a3210" opacity="0.95" />
        <polygon points="590,135 610,170 570,170" fill="#6a4a18" opacity="0.6" />
        {/* Pyramid detail lines */}
        <line x1="590" y1="135" x2="590" y2="205" stroke="#8a6228" strokeWidth="0.8" opacity="0.4" />

        {/* Small pyramid */}
        <polygon points="655,165 675,205 635,205" fill="#3a2808" opacity="0.9" />
        <polygon points="655,165 665,185 645,185" fill="#5a3c14" opacity="0.5" />

        {/* Oasis */}
        <ellipse cx="720" cy="195" rx="20" ry="10" fill="#0a3a2a" opacity="0.8" />
        <ellipse cx="720" cy="192" rx="16" ry="8" fill="#0d4a35" opacity="0.7" />
        {/* Palm trees */}
        {[[714,185],[726,183]].map(([x,y],i) => (
          <g key={i}>
            <line x1={x} y1={y+12} x2={x} y2={y} stroke="#3a2808" strokeWidth="1.5" />
            <ellipse cx={x} cy={y} rx="6" ry="4" fill="#1a4a18"
              transform={`rotate(${i*20-10},${x},${y})`} opacity="0.9" />
          </g>
        ))}

        {/* Sand particles / heat shimmer */}
        {[[510,195],[555,180],[600,170],[645,178],[695,185]].map(([x,y],i) => (
          <circle key={i} cx={x} cy={y} r="1" fill="#c8963c" opacity="0.3" />
        ))}

        {/* Sun glow */}
        <circle cx="695" cy="130" r="22" fill="#c8963c" opacity="0.1"
          filter="url(#blur-med)" />
        <circle cx="695" cy="130" r="10" fill="#e8b040" opacity="0.15" />

        {/* ════════════════════════════════════════
            BIOME 4 — VOLCANO / LAVA (right-center) — Campo de Batalha
        ════════════════════════════════════════ */}
        <ellipse cx="770" cy="360" rx="130" ry="110" fill="#1a0800" opacity="0.9" />
        <ellipse cx="770" cy="360" rx="130" ry="110" fill="url(#volcano-grad)" />

        {/* Volcano cone */}
        <polygon points="770,250 835,390 705,390" fill="#2a1008" opacity="0.98" />
        <polygon points="770,250 800,310 740,310" fill="#3a1a0a" opacity="0.7" />

        {/* Crater */}
        <ellipse cx="770" cy="255" rx="22" ry="10" fill="#8b2000" opacity="0.9" />
        <ellipse cx="770" cy="255" rx="16" ry="7"  fill="#cc3300" opacity="0.8" />
        <ellipse cx="770" cy="255" rx="10" ry="4"  fill="#ff6600" opacity="0.9"
          filter="url(#glow-fire)" />

        {/* Lava streams */}
        <path d="M 770 258 Q 760 285 755 310 Q 750 330 760 350"
          stroke="#cc4400" strokeWidth="3" fill="none" opacity="0.7" />
        <path d="M 770 258 Q 782 290 785 320 Q 788 345 778 365"
          stroke="#cc4400" strokeWidth="2.5" fill="none" opacity="0.6" />
        <path d="M 770 258 Q 760 285 755 310 Q 750 330 760 350"
          stroke="#ff8800" strokeWidth="1.5" fill="none" opacity="0.5"
          filter="url(#glow-fire)" />

        {/* Lava lake at base */}
        <ellipse cx="768" cy="385" rx="68" ry="18" fill="#8b2000" opacity="0.8" />
        <ellipse cx="768" cy="383" rx="55" ry="13" fill="#cc3300" opacity="0.7" />
        {/* Lava bubbles */}
        {[[750,382],[768,380],[784,383]].map(([x,y],i) => (
          <circle key={i} cx={x} cy={y} r="3" fill="#ff6600" opacity="0.6"
            filter="url(#glow-fire)" />
        ))}

        {/* Smoke plumes */}
        <ellipse cx="765" cy="235" rx="12" ry="20" fill="#2a1810" opacity="0.5"
          filter="url(#blur-med)" />
        <ellipse cx="778" cy="220" rx="10" ry="18" fill="#1a1008" opacity="0.4"
          filter="url(#blur-med)" />
        <ellipse cx="755" cy="215" rx="14" ry="22" fill="#2a1810" opacity="0.3"
          filter="url(#blur-soft)" />

        {/* Ember particles */}
        {[[760,270],[774,265],[782,278],[755,290],[785,285]].map(([x,y],i) => (
          <circle key={i} cx={x} cy={y} r="1.5"
            fill="#ff8800" opacity="0.6" filter="url(#glow-fire)" />
        ))}

        {/* Rock formations */}
        <polygon points="705,390 720,360 735,390" fill="#1a0a04" opacity="0.8" />
        <polygon points="800,390 818,355 836,390" fill="#1a0a04" opacity="0.8" />

        {/* ════════════════════════════════════════
            BIOME 5 — FUTURISTIC CITY (bottom-center) — Cidade do Futuro
        ════════════════════════════════════════ */}
        <ellipse cx="610" cy="450" rx="150" ry="100" fill="#040e1a" opacity="0.9" />
        <ellipse cx="610" cy="450" rx="150" ry="100" fill="url(#city-grad)" />

        {/* City skyline silhouette */}
        {[
          [490,420,12,80],[510,400,16,100],[535,385,10,115],[555,370,14,130],
          [578,360,18,140],[600,350,22,150],[622,355,18,145],[645,365,15,135],
          [668,378,12,122],[688,390,10,110],[708,405,14,95],[728,415,10,85],
        ].map(([x,y,w,h],i) => (
          <rect key={i} x={x-w/2} y={y} width={w} height={h}
            fill={`hsl(${210+i*5}, 60%, ${6+i%3*2}%)`} opacity="0.95" />
        ))}

        {/* Neon window lights */}
        {[
          [556,375,2,'#00ffff'],[571,382,2,'#ff00ff'],[588,368,2,'#00ffff'],
          [604,358,3,'#ff4488'],[618,362,2,'#44aaff'],[634,370,2,'#00ffcc'],
          [648,378,2,'#ff8800'],[662,388,2,'#4488ff'],[510,408,2,'#00aaff'],
          [525,395,2,'#ff44cc'],[542,390,2,'#44ff88'],[578,375,2,'#ffaa00'],
        ].map(([x,y,r,c],i) => (
          <circle key={i} cx={x as number} cy={y as number} r={r as number}
            fill={c as string} opacity="0.8" filter="url(#glow-neon)" />
        ))}

        {/* Ground grid / holographic floor */}
        {[0,1,2,3,4].map(i => (
          <line key={i}
            x1={480+i*50} y1="460" x2={490+i*50} y2="500"
            stroke="#004466" strokeWidth="0.8" opacity="0.4" />
        ))}
        {[0,1,2].map(i => (
          <line key={i}
            x1="480" y1={462+i*12} x2="738" y2={462+i*12}
            stroke="#004466" strokeWidth="0.5" opacity="0.3" />
        ))}

        {/* Flying vehicles */}
        {[[520,440],[600,430],[680,445]].map(([x,y],i) => (
          <g key={i} opacity="0.6">
            <ellipse cx={x} cy={y} rx="8" ry="3" fill="#0066aa" />
            <circle cx={x} cy={y} r="1.5" fill="#00ccff"
              filter="url(#glow-neon)" />
          </g>
        ))}

        {/* City ground glow */}
        <ellipse cx="610" cy="498" rx="130" ry="20"
          fill="#002244" opacity="0.5" filter="url(#blur-med)" />

        {/* ════════════════════════════════════════
            BIOME 6 — SPACE / COSMOS (bottom-left of center) — Santuário
        ════════════════════════════════════════ */}
        <ellipse cx="390" cy="450" rx="140" ry="105" fill="#020210" opacity="0.95" />
        <ellipse cx="390" cy="450" rx="140" ry="105" fill="url(#space-grad)" />

        {/* Deep space stars — dense */}
        {Array.from({length: 60}, (_,i) => {
          const x = 260 + (i*37)%260
          const y = 360 + (i*23)%180
          const r = (i%4)*0.4+0.3
          return <circle key={i} cx={x} cy={y} r={r}
            fill="white" opacity={0.3+(i%5)*0.12}
            filter={i%8===0 ? "url(#glow-star)" : undefined} />
        })}

        {/* Nebula cloud */}
        <ellipse cx="380" cy="430" rx="60" ry="40"
          fill="#4400aa" opacity="0.12" filter="url(#blur-soft)" />
        <ellipse cx="410" cy="445" rx="45" ry="30"
          fill="#aa0066" opacity="0.1" filter="url(#blur-soft)" />
        <ellipse cx="365" cy="455" rx="50" ry="25"
          fill="#0044aa" opacity="0.1" filter="url(#blur-soft)" />

        {/* Large planet */}
        <circle cx="420" cy="420" r="30" fill="#1a0a3a" opacity="0.9" />
        <circle cx="420" cy="420" r="30" fill="none"
          stroke="#6622aa" strokeWidth="1" opacity="0.6" />
        {/* Planet rings */}
        <ellipse cx="420" cy="420" rx="46" ry="10"
          fill="none" stroke="#6622aa" strokeWidth="1.5" opacity="0.4" />
        <ellipse cx="420" cy="420" rx="52" ry="12"
          fill="none" stroke="#4411aa" strokeWidth="1" opacity="0.25" />
        {/* Planet surface details */}
        <path d="M 400 415 Q 415 410 430 415 Q 415 420 400 415"
          fill="#2a1050" opacity="0.6" />
        <path d="M 395 425 Q 412 418 428 425"
          fill="none" stroke="#3a1860" strokeWidth="1" opacity="0.5" />

        {/* Small moon */}
        <circle cx="460" cy="445" r="8" fill="#1a1a2a" opacity="0.9" />
        <circle cx="460" cy="445" r="8" fill="none" stroke="#4a3a6a" strokeWidth="0.8" opacity="0.5" />

        {/* Shooting star */}
        <line x1="280" y1="375" x2="320" y2="390"
          stroke="white" strokeWidth="1.2" opacity="0.4" />
        <circle cx="280" cy="375" r="1.5" fill="white" opacity="0.6"
          filter="url(#glow-star)" />

        {/* Constellation lines */}
        <g stroke="#aaaaff" strokeWidth="0.5" opacity="0.2">
          <line x1="300" y1="390" x2="330" y2="410" />
          <line x1="330" y1="410" x2="350" y2="395" />
          <line x1="350" y1="395" x2="370" y2="415" />
        </g>

        {/* ════════════════════════════════════════
            TERRAIN TRANSITIONS — smooth blending
        ════════════════════════════════════════ */}
        {/* Forest ↔ Frozen mountains */}
        <path d="M 240 310 Q 290 330 340 310 Q 360 300 380 290"
          stroke="#1a2a1a" strokeWidth="20" fill="none" opacity="0.4"
          filter="url(#blur-soft)" />

        {/* Frozen ↔ Desert */}
        <path d="M 450 230 Q 500 220 540 230"
          stroke="#2a2010" strokeWidth="18" fill="none" opacity="0.5"
          filter="url(#blur-soft)" />

        {/* Desert ↔ Volcano */}
        <path d="M 700 230 Q 730 260 750 290"
          stroke="#1a0f05" strokeWidth="16" fill="none" opacity="0.5"
          filter="url(#blur-soft)" />

        {/* Forest ↔ Space */}
        <path d="M 260 430 Q 300 440 330 435"
          stroke="#0a0a18" strokeWidth="14" fill="none" opacity="0.4"
          filter="url(#blur-soft)" />

        {/* ════════════════════════════════════════
            DECORATIVE ELEMENTS
        ════════════════════════════════════════ */}

        {/* Compass rose — bottom left */}
        <g transform="translate(55, 510)" opacity="0.55">
          <circle cx="0" cy="0" r="28" fill="none" stroke="#8a7040" strokeWidth="1" />
          <circle cx="0" cy="0" r="20" fill="none" stroke="#6a5030" strokeWidth="0.5" />
          {/* N */}
          <polygon points="0,-24 -5,-10 0,-14 5,-10" fill="#c8963c" />
          <polygon points="0,-24 -5,-10 0,-14 5,-10" fill="#c8963c" />
          {/* S */}
          <polygon points="0,24 -4,10 0,14 4,10" fill="#6a5030" />
          {/* E */}
          <polygon points="24,0 10,-4 14,0 10,4" fill="#6a5030" />
          {/* W */}
          <polygon points="-24,0 -10,-4 -14,0 -10,4" fill="#6a5030" />
          {/* Center */}
          <circle cx="0" cy="0" r="3" fill="#c8963c" opacity="0.8" />
          <text x="0" y="-30" textAnchor="middle" fill="#c8963c"
            fontSize="8" fontFamily="Georgia,serif" opacity="0.8">N</text>
        </g>

        {/* Map title cartouche */}
        <g transform="translate(500, 20)">
          <rect x="-110" y="-14" width="220" height="28" rx="4"
            fill="#0a0905" opacity="0.7" stroke="#8a7040" strokeWidth="1" />
          <rect x="-106" y="-10" width="212" height="20" rx="3"
            fill="none" stroke="#5a4a20" strokeWidth="0.5" />
          <text x="0" y="4" textAnchor="middle" fill="#c8963c"
            fontSize="9" fontFamily="Georgia,serif" letterSpacing="3" opacity="0.8">
            AI ASCENSION · WORLD MAP
          </text>
        </g>

        {/* Scale bar — bottom right */}
        <g transform="translate(870, 545)" opacity="0.4">
          <line x1="-40" y1="0" x2="40" y2="0" stroke="#8a7040" strokeWidth="1" />
          <line x1="-40" y1="-3" x2="-40" y2="3" stroke="#8a7040" strokeWidth="1" />
          <line x1="0"   y1="-2" x2="0"   y2="2" stroke="#8a7040" strokeWidth="1" />
          <line x1="40"  y1="-3" x2="40"  y2="3" stroke="#8a7040" strokeWidth="1" />
          <text x="0" y="-6" textAnchor="middle" fill="#8a7040" fontSize="7"
            fontFamily="Georgia,serif">100 léguas</text>
        </g>

        {/* ════════════════════════════════════════
            VIGNETTE OVERLAY
        ════════════════════════════════════════ */}
        <radialGradient id="vig" cx="50%" cy="50%" r="70%">
          <stop offset="45%"  stopColor="transparent" />
          <stop offset="100%" stopColor="rgba(0,0,0,0.75)" />
        </radialGradient>
        <rect width="1000" height="580" fill="url(#vig)" />

        {/* Frame border inner glow */}
        <rect x="2" y="2" width="996" height="576" rx="2"
          fill="none" stroke="#c8963c" strokeWidth="1" opacity="0.15" />

      </g>
    </svg>
  )
}
