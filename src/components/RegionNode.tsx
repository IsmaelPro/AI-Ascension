import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import type { Region } from '@/types'
import RegionTooltip from './RegionTooltip'

interface Props {
  region: Region
}

const ringColor: Record<Region['status'], string> = {
  unlocked:      'ring-forest-500 shadow-[0_0_18px_rgba(34,197,94,0.45)]',
  'in-progress': 'ring-mystic-500 shadow-[0_0_18px_rgba(79,99,247,0.5)]',
  completed:     'ring-parchment-300 shadow-[0_0_12px_rgba(253,244,208,0.3)]',
  locked:        'ring-[#3a3020] opacity-50',
}

const bgColor: Record<Region['status'], string> = {
  unlocked:      'bg-[#0f1f0f]',
  'in-progress': 'bg-[#0f0f1f]',
  completed:     'bg-[#1f1a0f]',
  locked:        'bg-[#0a0905]',
}

const pulseClass: Record<Region['status'], string> = {
  unlocked:      'animate-pulse',
  'in-progress': 'animate-pulse',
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
        left: `${region.position.x}%`,
        top:  `${region.position.y}%`,
        transform: 'translate(-50%, -50%)',
        zIndex: hovered ? 40 : 10,
      }}
    >
      <button
        disabled={!isClickable}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setHovered(true)}
        onBlur={() => setHovered(false)}
        aria-label={t(`${region.translationKey}.name`)}
        className={`
          relative flex flex-col items-center gap-1.5
          transition-transform duration-200 outline-none
          ${isClickable ? 'cursor-pointer hover:scale-110 focus:scale-110' : 'cursor-not-allowed'}
        `}
      >
        {/* Outer glow ring — only for active */}
        {(region.status === 'unlocked' || region.status === 'in-progress') && (
          <span className={`
            absolute inset-0 rounded-full ring-2 ring-offset-0
            ${pulseClass[region.status]}
            ${ringColor[region.status]}
            w-16 h-16 -top-0.5
          `} />
        )}

        {/* Hexagon-shaped territory marker */}
        <div className={`
          relative w-16 h-16 flex items-center justify-center
          rounded-full ring-2 ring-offset-2 ring-offset-transparent
          transition-all duration-200
          ${ringColor[region.status]}
          ${bgColor[region.status]}
        `}>
          {/* Inner decorative ring */}
          <div className="absolute inset-1.5 rounded-full border border-[#6b5020] opacity-40" />

          {/* Icon */}
          <span className="text-2xl relative z-10 select-none">
            {region.status === 'locked' ? '🔒' : region.icon}
          </span>
        </div>

        {/* Region name */}
        <span className={`
          text-[11px] font-medium text-center leading-tight
          max-w-[90px] drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)]
          font-display
          ${region.status === 'locked'
            ? 'text-parchment-700'
            : 'text-parchment-200'}
        `}>
          {t(`${region.translationKey}.name`)}
        </span>

        {/* Mission count badge */}
        {region.status !== 'locked' && (
          <span className="
            text-[10px] text-parchment-500
            bg-[#1a1407] border border-[#3a2a10]
            px-1.5 py-0.5 rounded-full
          ">
            {region.missionCount} {t('common.missions')}
          </span>
        )}
      </button>

      {/* Tooltip */}
      {hovered && isClickable && (
        <RegionTooltip region={region} />
      )}
    </div>
  )
}
