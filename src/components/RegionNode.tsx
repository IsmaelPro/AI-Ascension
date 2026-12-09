import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import type { Region } from '@/types'
import RegionTooltip from './RegionTooltip'

interface Props {
  region: Region
}

const statusStyle: Record<Region['status'], string> = {
  unlocked:      'text-amber-800 hover:text-amber-900 cursor-pointer',
  'in-progress': 'text-blue-800  hover:text-blue-900  cursor-pointer',
  completed:     'text-green-800 hover:text-green-900 cursor-pointer',
  locked:        'text-stone-400 cursor-not-allowed opacity-70',
}

const glowStyle: Record<Region['status'], string> = {
  unlocked:      'drop-shadow-[0_0_6px_rgba(34,197,94,0.9)]',
  'in-progress': 'drop-shadow-[0_0_6px_rgba(79,99,247,0.9)]',
  completed:     '',
  locked:        '',
}

export default function RegionNode({ region }: Props) {
  const { t } = useTranslation()
  const [hovered, setHovered] = useState(false)

  const isClickable = region.status !== 'locked'

  return (
    <div
      className="absolute"
      style={{
        left:      `${region.position.x}%`,
        top:       `${region.position.y}%`,
        transform: 'translate(-50%, -50%)',
        zIndex:    hovered ? 40 : 10,
      }}
    >
      <button
        disabled={!isClickable}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={()    => setHovered(true)}
        onBlur={()     => setHovered(false)}
        aria-label={t(`${region.translationKey}.name`)}
        className={`
          relative flex items-center justify-center gap-1
          font-display font-bold tracking-wide
          transition-all duration-150 outline-none
          select-none whitespace-nowrap
          ${statusStyle[region.status]}
          ${isClickable ? `hover:scale-105 ${glowStyle[region.status]}` : ''}
        `}
        style={{ fontSize: 'clamp(9px, 1.1vw, 13px)' }}
      >
        {/* Lock icon for locked regions, otherwise just the name */}
        {region.status === 'locked'
          ? <span className="text-[0.9em]">🔒 {t(`${region.translationKey}.name`)}</span>
          : <span>{t(`${region.translationKey}.name`)}</span>
        }

        {/* Green pulse dot for unlocked */}
        {region.status === 'unlocked' && (
          <span className="
            absolute -top-1.5 -right-1.5
            w-2 h-2 rounded-full bg-green-400 animate-pulse
            shadow-[0_0_5px_rgba(34,197,94,1)]
          " />
        )}
      </button>

      {/* Tooltip above */}
      {hovered && isClickable && (
        <RegionTooltip region={region} />
      )}
    </div>
  )
}
