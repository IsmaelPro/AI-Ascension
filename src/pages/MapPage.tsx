import { useTranslation } from 'react-i18next'
import { regions } from '@/data/regions'
import RegionNode from '@/components/RegionNode'
import MapBackground from '@/components/MapBackground'
import MapPaths from '@/components/MapPaths'

export default function MapPage() {
  const { t } = useTranslation()

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="font-display text-4xl font-bold text-parchment-100 mb-2 drop-shadow-lg">
          {t('map.title')}
        </h1>
        <p className="text-parchment-500 text-base">
          {t('map.subtitle')}
        </p>
      </div>

      {/* Map frame */}
      <div className="relative rounded-2xl overflow-hidden
        border-2 border-[#6b5020]
        shadow-[0_0_60px_rgba(0,0,0,0.8),inset_0_0_40px_rgba(0,0,0,0.5)]"
      >
        {/* Outer decorative border */}
        <div className="absolute inset-[3px] rounded-xl border border-[#4a3510] pointer-events-none z-30" />

        {/* Corner ornaments */}
        {['top-2 left-2', 'top-2 right-2', 'bottom-2 left-2', 'bottom-2 right-2'].map((pos, i) => (
          <div key={i} className={`absolute ${pos} w-6 h-6 z-30 pointer-events-none`}>
            <svg viewBox="0 0 24 24" fill="none">
              <path
                d={i === 0 ? 'M2 12 L2 2 L12 2' :
                   i === 1 ? 'M22 12 L22 2 L12 2' :
                   i === 2 ? 'M2 12 L2 22 L12 22' :
                             'M22 12 L22 22 L12 22'}
                stroke="#c8963c"
                strokeWidth="2"
                opacity="0.6"
              />
            </svg>
          </div>
        ))}

        {/* Map title inside cartouche */}
        <div className="absolute top-3 left-1/2 -translate-x-1/2 z-20 pointer-events-none">
          <div className="border border-[#6b5020] bg-[#0d0b04]/80 px-6 py-1 rounded">
            <div className="border border-[#4a3510]/50 px-4 py-0.5 rounded-sm">
              <span className="font-display text-xs text-parchment-400 tracking-widest uppercase opacity-70">
                AI Ascension · World Map
              </span>
            </div>
          </div>
        </div>

        {/* Map content area */}
        <div className="relative w-full" style={{ paddingTop: '58%' }}>

          {/* SVG background — terrain, texture, compass */}
          <MapBackground />

          {/* Road paths */}
          <MapPaths />

          {/* Region nodes */}
          {regions.map(region => (
            <RegionNode key={region.id} region={region} />
          ))}

        </div>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap justify-center gap-6 mt-5 text-xs text-parchment-500">
        <span className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-forest-500 shadow-[0_0_6px_rgba(34,197,94,0.6)]" />
          {t('map.unlocked')}
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-mystic-500 shadow-[0_0_6px_rgba(79,99,247,0.6)]" />
          {t('map.inProgress')}
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-parchment-300" />
          {t('map.completed')}
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[#3a3020]" />
          {t('map.locked')}
        </span>
      </div>

    </div>
  )
}
