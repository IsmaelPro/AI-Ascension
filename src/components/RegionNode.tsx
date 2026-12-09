import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import type { Region } from '@/types'
import RegionTooltip from './RegionTooltip'
import ScrollLabel from './ScrollLabel'

interface Props {
  region: Region
}

const textColor: Record<Region['status'], string> = {
  unlocked:      'text-amber-900',
  'in-progress': 'text-blue-900',
  completed:     'text-green-900',
  locked:        'text-stone-500',
}

const glowClass: Record<Region['status'], string> = {
  unlocked:      'drop-shadow-[0_0_8px_rgba(34,197,94,0.9)]',
  'in-progress': 'drop-shadow-[0_0_8px_rgba(99,102,241,0.9)]',
  completed:     '',
  locked:        'opacity-60 grayscale',
}

export default function RegionNode({ region }: Props) {
  const { t } = useTranslation()
  const [hovered, setHovered] = useState(false)

  const isClickable = region.status !== 'locked'
  const name = t(`${region.translationKey}.name`)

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
        aria-label={name}
        className={`
          relative outline-none transition-transform duration-150
          ${isClickable ? 'cursor-pointer hover:scale-105' : 'cursor-not-allowed'}
          ${glowClass[region.status]}
        `}
      >
        <ScrollLabel>
          <span
            className={`
              font-display font-bold text-center leading-tight
              ${textColor[region.status]}
            `}
            style={{ fontSize: 'clamp(8px, 1vw, 13px)' }}
          >
            {region.status === 'locked' ? `🔒 ${name}` : name}
          </span>
        </ScrollLabel>

        {/* Pulse dot for unlocked */}
        {region.status === 'unlocked' && (
          <span className="
            absolute -top-1 -right-1 z-20
            w-2.5 h-2.5 rounded-full bg-green-400 animate-pulse
            shadow-[0_0_6px_rgba(34,197,94,1)]
          " />
        )}
      </button>

      {hovered && isClickable && (
        <RegionTooltip region={region} />
      )}
    </div>
  )
}
