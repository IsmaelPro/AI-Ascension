import { useTranslation } from 'react-i18next'
import { useEffect, useState } from 'react'
import { regions } from '@/data/regions'
import RegionNode from '@/components/RegionNode'
import { loadStore, type RegionStatus } from '@/store/playerStore'

export default function MapPage() {
  const { t } = useTranslation()
  const [regionStatuses, setRegionStatuses] = useState<Record<string, RegionStatus>>({})

  // Read status from store on mount and whenever page gains focus
  useEffect(() => {
    function refresh() {
      const store = loadStore()
      setRegionStatuses({ ...store.regionStatus })
    }
    refresh()
    window.addEventListener('focus', refresh)
    return () => window.removeEventListener('focus', refresh)
  }, [])

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

      {/* Header */}
      <div className="text-center mb-6">
        <h1 className="font-display text-4xl font-bold text-parchment-100 mb-2 drop-shadow-lg">
          {t('map.title')}
        </h1>
        <p className="text-parchment-500 text-base">
          {t('map.subtitle')}
        </p>
      </div>

      {/* Map container — image is 1254×1254, aspect ratio 1:1 */}
      <div
        className="relative w-full rounded-xl overflow-hidden shadow-2xl"
        style={{ paddingTop: '100%' }}
      >
        <img
          src="/assets/world-map.png"
          alt={t('map.title')}
          className="absolute inset-0 w-full h-full object-cover select-none"
          draggable={false}
        />

        {regions.map(region => (
          <RegionNode
            key={region.id}
            region={region}
            liveStatus={regionStatuses[region.id]}
          />
        ))}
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
