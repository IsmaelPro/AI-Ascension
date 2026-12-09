import { useTranslation } from 'react-i18next'
import { supportedLanguages, type SupportedLanguage } from '@/i18n'

export default function LanguageSwitcher() {
  const { i18n } = useTranslation()

  function handleChange(code: SupportedLanguage) {
    i18n.changeLanguage(code)
    localStorage.setItem('lang', code)
  }

  return (
    <div className="flex items-center gap-1 bg-[#1a1829] border border-[#2e2b4a] rounded-lg p-1">
      {supportedLanguages.map(lang => (
        <button
          key={lang.code}
          onClick={() => handleChange(lang.code)}
          title={lang.label}
          className={`px-2 py-1 rounded text-sm transition-colors ${
            i18n.language === lang.code
              ? 'bg-mystic-700 text-white'
              : 'text-parchment-400 hover:text-parchment-200'
          }`}
        >
          {lang.flag}
        </button>
      ))}
    </div>
  )
}
