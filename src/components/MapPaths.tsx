import { regions } from '@/data/regions'

interface PathDef {
  from: string
  to: string
}

const paths: PathDef[] = [
  { from: 'village',     to: 'fortress'    },
  { from: 'fortress',   to: 'tower'       },
  { from: 'tower',      to: 'battlefield' },
  { from: 'battlefield',to: 'city'        },
  { from: 'city',       to: 'sanctuary'   },
]

function getRegion(id: string) {
  return regions.find(r => r.id === id)!
}

export default function MapPaths() {
  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none"
      preserveAspectRatio="none"
    >
      <defs>
        <filter id="path-shadow">
          <feDropShadow dx="0" dy="1" stdDeviation="2"
            floodColor="#000" floodOpacity="0.6" />
        </filter>
      </defs>

      {paths.map(({ from, to }) => {
        const a = getRegion(from)
        const b = getRegion(to)

        const x1 = a.position.x
        const y1 = a.position.y
        const x2 = b.position.x
        const y2 = b.position.y

        // Slight organic curve
        const cx = (x1 + x2) / 2 + (y2 - y1) * 0.18
        const cy = (y1 + y2) / 2 - (x2 - x1) * 0.12

        const d = `M ${x1}% ${y1}% Q ${cx}% ${cy}% ${x2}% ${y2}%`

        const isActive =
          a.status === 'completed' ||
          a.status === 'in-progress' ||
          b.status === 'unlocked'

        return (
          <g key={`${from}-${to}`}>
            {/* Shadow */}
            <path d={d} fill="none" stroke="#000"
              strokeWidth="6" opacity="0.35"
              filter="url(#path-shadow)" />
            {/* Road base — dirt */}
            <path d={d} fill="none"
              stroke={isActive ? '#7a5c28' : '#2a2010'}
              strokeWidth="4.5"
              opacity={isActive ? 0.9 : 0.35} />
            {/* Center dashes — golden trail */}
            <path d={d} fill="none"
              stroke={isActive ? '#c8963c' : '#4a3818'}
              strokeWidth="1.5"
              strokeDasharray="8 7"
              opacity={isActive ? 0.75 : 0.25} />
          </g>
        )
      })}
    </svg>
  )
}
