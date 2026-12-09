interface Props {
  width?: number
  height?: number
  children: React.ReactNode
  className?: string
}

/**
 * SVG parchment scroll that wraps any content.
 * Width/height are in px and represent the "natural" size at full map width.
 * The parent scales them via vw units so they stay proportional at any viewport.
 */
export default function ScrollLabel({ width = 160, height = 44, children, className = '' }: Props) {
  const r = 6          // corner radius
  const curl = 10      // side curl depth
  const w = width
  const h = height

  return (
    <div
      className={`relative flex items-center justify-center ${className}`}
      style={{ width: `${w / 12.54}vw`, height: `${h / 12.54}vw` }}
    >
      {/* SVG scroll shape */}
      <svg
        viewBox={`0 0 ${w} ${h}`}
        xmlns="http://www.w3.org/2000/svg"
        className="absolute inset-0 w-full h-full"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="scroll-fill" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%"   stopColor="#f5e6c0" />
            <stop offset="50%"  stopColor="#eedfa0" />
            <stop offset="100%" stopColor="#e8d48a" />
          </linearGradient>
          <linearGradient id="scroll-curl-l" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%"   stopColor="#c8a84a" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#eedfa0" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="scroll-curl-r" x1="100%" y1="0%" x2="0%" y2="0%">
            <stop offset="0%"   stopColor="#c8a84a" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#eedfa0" stopOpacity="0" />
          </linearGradient>
          <filter id="scroll-shadow" x="-10%" y="-20%" width="120%" height="140%">
            <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#000" floodOpacity="0.45" />
          </filter>
        </defs>

        {/* Main body */}
        <path
          d={`
            M ${curl} ${r}
            Q ${curl} 0 ${curl + r} 0
            L ${w - curl - r} 0
            Q ${w - curl} 0 ${w - curl} ${r}
            L ${w - curl} ${h - r}
            Q ${w - curl} ${h} ${w - curl - r} ${h}
            L ${curl + r} ${h}
            Q ${curl} ${h} ${curl} ${h - r}
            Z
          `}
          fill="url(#scroll-fill)"
          filter="url(#scroll-shadow)"
        />

        {/* Left curl shadow */}
        <path
          d={`M ${curl} 0 Q 0 ${h * 0.25} ${curl * 0.4} ${h * 0.5} Q 0 ${h * 0.75} ${curl} ${h} L ${curl} 0 Z`}
          fill="url(#scroll-curl-l)"
        />
        {/* Left curl edge */}
        <path
          d={`M ${curl} 0 Q 0 ${h * 0.25} ${curl * 0.4} ${h * 0.5} Q 0 ${h * 0.75} ${curl} ${h}`}
          fill="none" stroke="#b89030" strokeWidth="1" opacity="0.7"
        />

        {/* Right curl shadow */}
        <path
          d={`M ${w - curl} 0 Q ${w} ${h * 0.25} ${w - curl * 0.4} ${h * 0.5} Q ${w} ${h * 0.75} ${w - curl} ${h} L ${w - curl} 0 Z`}
          fill="url(#scroll-curl-r)"
        />
        {/* Right curl edge */}
        <path
          d={`M ${w - curl} 0 Q ${w} ${h * 0.25} ${w - curl * 0.4} ${h * 0.5} Q ${w} ${h * 0.75} ${w - curl} ${h}`}
          fill="none" stroke="#b89030" strokeWidth="1" opacity="0.7"
        />

        {/* Top border line */}
        <line x1={curl} y1="3" x2={w - curl} y2="3"
          stroke="#b89030" strokeWidth="0.8" opacity="0.5" />
        {/* Bottom border line */}
        <line x1={curl} y1={h - 3} x2={w - curl} y2={h - 3}
          stroke="#b89030" strokeWidth="0.8" opacity="0.5" />

        {/* Outer stroke */}
        <path
          d={`
            M ${curl} ${r}
            Q ${curl} 0 ${curl + r} 0
            L ${w - curl - r} 0
            Q ${w - curl} 0 ${w - curl} ${r}
            L ${w - curl} ${h - r}
            Q ${w - curl} ${h} ${w - curl - r} ${h}
            L ${curl + r} ${h}
            Q ${curl} ${h} ${curl} ${h - r}
            Z
          `}
          fill="none"
          stroke="#a07820"
          strokeWidth="1.2"
          opacity="0.8"
        />
      </svg>

      {/* Content on top of SVG */}
      <div className="relative z-10 flex items-center justify-center w-full h-full px-4">
        {children}
      </div>
    </div>
  )
}
