import { useTranslation } from 'react-i18next'

export default function MapScale() {
  const { t } = useTranslation()

  return (
    <div
      className="absolute flex flex-col items-center justify-center gap-0.5"
      style={{
        left:      '74%',
        top:       '89%',
        transform: 'translate(-50%, -50%)',
        zIndex:    10,
      }}
    >
      {/* Label */}
      <span
        className="font-display font-bold text-amber-800 leading-tight text-center"
        style={{ fontSize: 'clamp(7px, 0.85vw, 11px)' }}
      >
        {t('scale.label')}
      </span>

      {/* Bar */}
      <div className="flex items-center gap-1">
        <div className="flex">
          {[0,1,2,3].map(i => (
            <div
              key={i}
              className={`h-1.5 w-4 border border-amber-800 ${i % 2 === 0 ? 'bg-amber-800' : 'bg-amber-100'}`}
            />
          ))}
        </div>
        <span
          className="text-amber-800 font-semibold"
          style={{ fontSize: 'clamp(6px, 0.75vw, 10px)' }}
        >
          100 {t('scale.unit')}
        </span>
      </div>

      {/* Description */}
      <span
        className="text-amber-700 text-center leading-tight opacity-80"
        style={{ fontSize: 'clamp(6px, 0.7vw, 9px)' }}
      >
        {t('scale.description')}
      </span>
    </div>
  )
}
