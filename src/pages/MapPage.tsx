import { useTranslation } from 'react-i18next'
import { regions } from '@/data/regions'
import RegionNode from '@/components/RegionNode'

export default function MapPage() {
  const { t } = useTranslation()

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="font-display text-4xl font-bold text-parchment-100 mb-3">
          {t('map.title')}
        </h1>
        <p className="text-parchment-400 text-lg">
          {t('map.subtitle')}
        </p>
      </div>

      {/* Map container */}
      <div
        className="relative w-full rounded-2xl border border-[#2e2b4a] bg-[#1a1829] overflow-hidden"
        style={{ paddingTop: '60%' }}
      >
        {/* Background grid pattern */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              'radial-gradient(circle, #4f63f7 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        />

        {/* Path lines between regions — SVG */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none"
          preserveAspectRatio="none"
        >
          {/* village → fortress */}
          <line x1="23%" y1="68%" x2="43%" y2="43%" stroke="#2e2b4a" strokeWidth="2" strokeDasharray="6 4" />
          {/* fortress → tower */}
          <line x1="43%" y1="43%" x2="68%" y2="33%" stroke="#2e2b4a" strokeWidth="2" strokeDasharray="6 4" />
          {/* tower → battlefield */}
          <line x1="68%" y1="33%" x2="83%" y2="58%" stroke="#2e2b4a" strokeWidth="2" strokeDasharray="6 4" />
          {/* battlefield → city */}
          <line x1="83%" y1="58%" x2="68%" y2="78%" stroke="#2e2b4a" strokeWidth="2" strokeDasharray="6 4" />
          {/* city → sanctuary */}
          <line x1="68%" y1="78%" x2="48%" y2="88%" stroke="#2e2b4a" strokeWidth="2" strokeDasharray="6 4" />
        </svg>

        {/* Region nodes */}
        {regions.map(region => (
          <RegionNode key={region.id} region={region} />
        ))}
      </div>

      {/* Legend */}
      <div className="flex flex-wrap justify-center gap-6 mt-8 text-sm text-parchment-400">
        <span className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-forest-500 inline-block" />
          {t('map.unlocked')}
        </span>
        <span className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-mystic-500 inline-block" />
          {t('map.inProgress')}
        </span>
        <span className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-parchment-600 inline-block" />
          {t('map.locked')}
        </span>
        <span className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-parchment-200 inline-block" />
          {t('map.completed')}
        </span>
      </div>
    </div>
  )
}
