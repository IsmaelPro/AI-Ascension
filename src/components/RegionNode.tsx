import { useTranslation } from 'react-i18next'
import type { Region } from '@/types'

interface Props {
  region: Region
}

const statusStyles: Record<Region['status'], string> = {
  unlocked:    'border-forest-500 bg-forest-900/50 glow-forest',
  'in-progress': 'border-mystic-500 bg-mystic-900/50 glow-mystic',
  completed:   'border-parchment-300 bg-parchment-900/50',
  locked:      'border-[#2e2b4a] bg-[#0f0e17]/50 opacity-50 cursor-not-allowed',
}

const labelStyles: Record<Region['status'], string> = {
  unlocked:      'text-forest-300',
  'in-progress': 'text-mystic-300',
  completed:     'text-parchment-200',
  locked:        'text-parchment-600',
}

export default function RegionNode({ region }: Props) {
  const { t } = useTranslation()

  const isClickable = region.status !== 'locked'

  return (
    <button
      className="region-node"
      style={{
        left: `${region.position.x}%`,
        top: `${region.position.y}%`,
        transform: 'translate(-50%, -50%)',
      }}
      disabled={!isClickable}
      title={isClickable ? t(`${region.translationKey}.name`) : t('map.locked')}
      aria-label={t(`${region.translationKey}.name`)}
    >
      <div className={`region-node__icon ${statusStyles[region.status]}`}>
        {region.icon}
      </div>
      <span className={`region-node__label text-shadow ${labelStyles[region.status]}`}>
        {t(`${region.translationKey}.name`)}
      </span>
      {region.status !== 'locked' && (
        <span className="text-[10px] text-parchment-500">
          {region.missionCount} {t('common.missions')}
        </span>
      )}
      {region.status === 'locked' && (
        <span className="text-lg">🔒</span>
      )}
    </button>
  )
}
