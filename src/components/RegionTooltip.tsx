import { useTranslation } from 'react-i18next'
import type { Region } from '@/types'

interface Props {
  region: Region
}

const statusLabel: Record<Region['status'], string> = {
  unlocked:      'map.unlocked',
  'in-progress': 'map.inProgress',
  completed:     'map.completed',
  locked:        'map.locked',
}

const statusColor: Record<Region['status'], string> = {
  unlocked:      'text-forest-400',
  'in-progress': 'text-mystic-400',
  completed:     'text-parchment-200',
  locked:        'text-parchment-600',
}

export default function RegionTooltip({ region }: Props) {
  const { t } = useTranslation()

  return (
    <div className="
      absolute bottom-full left-1/2 -translate-x-1/2 mb-3 z-50
      w-52 pointer-events-none
      animate-in fade-in zoom-in-95 duration-150
    ">
      {/* Card */}
      <div className="
        bg-[#1a1407] border border-[#6b5020]
        rounded-lg p-3 shadow-2xl
        relative
      ">
        {/* Top accent line */}
        <div className="absolute top-0 left-4 right-4 h-px bg-gradient-to-r from-transparent via-[#c8963c] to-transparent" />

        <p className="font-display text-sm font-semibold text-parchment-100 mb-1">
          {t(`${region.translationKey}.name`)}
        </p>

        <p className="text-xs text-parchment-400 mb-2 leading-snug">
          {t(`${region.translationKey}.description`)}
        </p>

        <div className="flex items-center justify-between text-xs">
          <span className={`font-medium ${statusColor[region.status]}`}>
            {t(statusLabel[region.status])}
          </span>
          {region.status !== 'locked' && (
            <span className="text-parchment-500">
              {region.xpReward} {t('common.xp')} · {region.missionCount} {t('common.missions')}
            </span>
          )}
        </div>

        {/* Bottom accent line */}
        <div className="absolute bottom-0 left-4 right-4 h-px bg-gradient-to-r from-transparent via-[#6b5020] to-transparent" />
      </div>

      {/* Arrow */}
      <div className="absolute left-1/2 -translate-x-1/2 -bottom-2 w-0 h-0
        border-l-8 border-r-8 border-t-8
        border-l-transparent border-r-transparent border-t-[#6b5020]" />
    </div>
  )
}
