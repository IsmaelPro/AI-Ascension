import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  const { t } = useTranslation()

  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center gap-6 text-center px-4">
      <span className="text-7xl">🧭</span>
      <h1 className="font-display text-3xl font-bold text-parchment-100">
        {t('notFound.title')}
      </h1>
      <p className="text-parchment-400 max-w-sm">
        {t('notFound.description')}
      </p>
      <Link to="/" className="btn-primary">
        {t('notFound.action')}
      </Link>
    </div>
  )
}
