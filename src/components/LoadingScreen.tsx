import { useTranslation } from 'react-i18next'

export default function LoadingScreen() {
  const { t } = useTranslation()

  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-6">
      <div className="text-6xl animate-bounce">🗡️</div>
      <p className="text-parchment-400 font-display text-lg animate-pulse">
        {t('app.loading')}
      </p>
    </div>
  )
}
