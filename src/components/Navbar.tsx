import { useTranslation } from 'react-i18next'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import LanguageSwitcher from './LanguageSwitcher'
import { getActiveProfile, clearActiveProfile } from '@/store/playerStore'

export default function Navbar() {
  const { t } = useTranslation()
  const location = useLocation()
  const navigate = useNavigate()
  const profile = getActiveProfile()

  const links = [
    { to: '/', label: t('nav.map') },
  ]

  function handleLogoff() {
    clearActiveProfile()
    navigate('/profiles')
  }

  return (
    <nav className="border-b border-[#2e2b4a] bg-[#0f0e17]/80 backdrop-blur-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <span className="text-2xl">🗡️</span>
            <span className="font-display font-semibold text-parchment-200 group-hover:text-parchment-100 transition-colors">
              {t('app.title')}
            </span>
          </Link>

          {/* Nav links */}
          <div className="hidden sm:flex items-center gap-6">
            {links.map(link => (
              <Link
                key={link.to}
                to={link.to}
                className={`text-sm font-medium transition-colors ${
                  location.pathname === link.to
                    ? 'text-mystic-400'
                    : 'text-parchment-400 hover:text-parchment-200'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right side */}
          <div className="flex items-center gap-3">
            <LanguageSwitcher />

            {profile && (
              <div className="flex items-center gap-2 border-l border-[#2e2b4a] pl-3">
                {/* Active character info */}
                <span className="text-sm hidden sm:block">
                  <span className="text-parchment-500 text-xs">
                    {profile.char.gender === 'male' ? '⚔️' : '✨'}
                  </span>
                  {' '}
                  <span className="text-parchment-300 font-display text-xs font-semibold">
                    {profile.char.name}
                  </span>
                  {' '}
                  <span className="text-parchment-600 text-xs">
                    · {profile.xp} XP
                  </span>
                </span>

                {/* Logoff button */}
                <button
                  onClick={handleLogoff}
                  title="Trocar personagem"
                  className="text-parchment-600 hover:text-parchment-300 transition-colors
                             text-xs border border-[#2e2b4a] hover:border-parchment-600
                             px-2 py-1 rounded"
                >
                  ⇄ Trocar
                </button>
              </div>
            )}
          </div>

        </div>
      </div>
    </nav>
  )
}
