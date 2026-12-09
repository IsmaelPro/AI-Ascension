import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import ptBR from './locales/pt-BR'
import enUS from './locales/en-US'

export const supportedLanguages = [
  { code: 'pt-BR', label: 'Português', flag: '🇧🇷' },
  { code: 'en-US', label: 'English',   flag: '🇺🇸' },
] as const

export type SupportedLanguage = (typeof supportedLanguages)[number]['code']

const savedLang = localStorage.getItem('lang') as SupportedLanguage | null
const browserLang = navigator.language

function detectLanguage(): SupportedLanguage {
  if (savedLang && supportedLanguages.some(l => l.code === savedLang)) return savedLang
  if (browserLang.startsWith('pt')) return 'pt-BR'
  return 'en-US'
}

i18n
  .use(initReactI18next)
  .init({
    resources: {
      'pt-BR': { translation: ptBR },
      'en-US': { translation: enUS },
    },
    lng: detectLanguage(),
    fallbackLng: 'en-US',
    interpolation: {
      escapeValue: false,
    },
  })

export default i18n
