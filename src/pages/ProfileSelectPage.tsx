import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  getAllProfiles,
  createProfile,
  deleteProfile,
  setActiveProfile,
  type Profile,
} from '@/store/playerStore'

type Screen = 'list' | 'create'

const genderLabel = { male: '⚔️ Guerreiro', female: '✨ Maga' }
const genderColor  = { male: 'border-blue-600 bg-blue-900/40', female: 'border-purple-500 bg-purple-900/40' }

export default function ProfileSelectPage() {
  const navigate = useNavigate()
  const [screen, setScreen] = useState<Screen>('list')
  const [profiles, setProfiles] = useState<Profile[]>([])
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null)

  // Create form state
  const [name, setName]       = useState('')
  const [gender, setGender]   = useState<'male' | 'female'>('male')
  const [nameError, setNameError] = useState('')

  useEffect(() => {
    setProfiles(getAllProfiles().sort((a, b) => b.lastPlayedAt - a.lastPlayedAt))
  }, [])

  function refresh() {
    setProfiles(getAllProfiles().sort((a, b) => b.lastPlayedAt - a.lastPlayedAt))
  }

  function handleSelect(profile: Profile) {
    setActiveProfile(profile.id)
    navigate('/')
  }

  function handleDelete(id: string) {
    deleteProfile(id)
    setConfirmDelete(null)
    refresh()
  }

  function handleCreate() {
    const trimmed = name.trim()
    if (!trimmed) { setNameError('Digite um nome para o personagem'); return }
    if (trimmed.length > 20) { setNameError('Máximo 20 caracteres'); return }
    const profile = createProfile({ name: trimmed, gender })
    setActiveProfile(profile.id)
    navigate('/')
  }

  function formatDate(ts: number) {
    return new Intl.DateTimeFormat('pt-BR', { dateStyle: 'short', timeStyle: 'short' }).format(ts)
  }

  function regionsDone(p: Profile) {
    return Object.values(p.regionStatus).filter(s => s === 'completed').length
  }

  // ── List screen ──────────────────────────────────────────────────────────────
  if (screen === 'list') {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-4 py-12">
        {/* Title */}
        <div className="text-center mb-10">
          <div className="text-5xl mb-3">🗡️</div>
          <h1 className="font-display text-4xl font-bold text-parchment-100 mb-2">
            AI Ascension
          </h1>
          <p className="text-parchment-500 text-sm">Escolha um aventureiro para continuar</p>
        </div>

        <div className="w-full max-w-lg space-y-3">
          {/* Existing profiles */}
          {profiles.length === 0 && (
            <p className="text-center text-parchment-600 text-sm py-6">
              Nenhum aventureiro encontrado. Crie o seu primeiro!
            </p>
          )}

          {profiles.map(p => (
            <div
              key={p.id}
              className="relative group card flex items-center gap-4 cursor-pointer
                         hover:border-parchment-500 transition-colors"
              onClick={() => handleSelect(p)}
            >
              {/* Avatar */}
              <div className={`
                w-14 h-14 rounded-full flex items-center justify-center text-2xl
                border-2 shrink-0 ${genderColor[p.char.gender]}
              `}>
                {p.char.gender === 'male' ? '⚔️' : '✨'}
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <p className="font-display font-bold text-parchment-100 text-lg leading-tight">
                  {p.char.name}
                </p>
                <p className="text-parchment-500 text-xs">
                  {genderLabel[p.char.gender]} · {p.xp} XP · {regionsDone(p)}/6 regiões
                </p>
                <p className="text-parchment-700 text-xs mt-0.5">
                  Último acesso: {formatDate(p.lastPlayedAt)}
                </p>
              </div>

              {/* Delete button */}
              <button
                onClick={e => { e.stopPropagation(); setConfirmDelete(p.id) }}
                className="opacity-0 group-hover:opacity-100 transition-opacity
                           text-parchment-700 hover:text-red-400 text-lg px-2"
                title="Excluir perfil"
              >
                🗑️
              </button>
            </div>
          ))}

          {/* New profile button */}
          <button
            onClick={() => { setScreen('create'); setName(''); setNameError('') }}
            className="w-full card border-dashed border-parchment-700 hover:border-parchment-500
                       flex items-center justify-center gap-2 text-parchment-400
                       hover:text-parchment-200 transition-colors py-4 cursor-pointer"
          >
            <span className="text-xl">＋</span>
            <span className="font-display text-sm">Novo Aventureiro</span>
          </button>
        </div>

        {/* Confirm delete modal */}
        {confirmDelete && (
          <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 px-4">
            <div className="card max-w-sm w-full text-center space-y-4">
              <p className="text-2xl">⚠️</p>
              <p className="font-display text-parchment-100 font-bold">Excluir aventureiro?</p>
              <p className="text-parchment-400 text-sm">
                Todo o progresso será perdido permanentemente.
              </p>
              <div className="flex gap-3 justify-center pt-2">
                <button
                  onClick={() => setConfirmDelete(null)}
                  className="btn-secondary text-sm"
                >
                  Cancelar
                </button>
                <button
                  onClick={() => handleDelete(confirmDelete)}
                  className="px-6 py-2.5 rounded-lg bg-red-800 hover:bg-red-700
                             text-white font-medium transition-colors text-sm"
                >
                  Excluir
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    )
  }

  // ── Create screen ────────────────────────────────────────────────────────────
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-12">
      <div className="w-full max-w-sm">
        <button
          onClick={() => setScreen('list')}
          className="text-parchment-500 hover:text-parchment-300 text-sm mb-6 flex items-center gap-1"
        >
          ← Voltar
        </button>

        <h2 className="font-display text-2xl font-bold text-parchment-100 mb-8 text-center">
          Novo Aventureiro
        </h2>

        {/* Gender selection */}
        <p className="text-parchment-400 text-xs mb-3">Escolha sua classe</p>
        <div className="grid grid-cols-2 gap-3 mb-6">
          {(['male', 'female'] as const).map(g => (
            <button
              key={g}
              onClick={() => setGender(g)}
              className={`
                card flex flex-col items-center gap-2 py-5 transition-all cursor-pointer
                ${gender === g
                  ? 'border-parchment-400 bg-parchment-900/40'
                  : 'border-[#2e2b4a] hover:border-parchment-600'}
              `}
            >
              <span className="text-3xl">{g === 'male' ? '⚔️' : '✨'}</span>
              <span className={`font-display text-sm font-bold
                ${gender === g ? 'text-parchment-100' : 'text-parchment-500'}`}>
                {genderLabel[g]}
              </span>
            </button>
          ))}
        </div>

        {/* Name input */}
        <p className="text-parchment-400 text-xs mb-2">Nome do personagem</p>
        <input
          type="text"
          value={name}
          onChange={e => { setName(e.target.value); setNameError('') }}
          onKeyDown={e => e.key === 'Enter' && handleCreate()}
          maxLength={20}
          placeholder="Digite seu nome..."
          className="w-full px-4 py-3 rounded-lg bg-[#1a1407] border border-[#3a2a10]
                     text-parchment-100 placeholder-parchment-700 font-display
                     focus:outline-none focus:border-parchment-500 transition-colors mb-1"
        />
        {nameError && (
          <p className="text-red-400 text-xs mb-3">{nameError}</p>
        )}

        <button
          onClick={handleCreate}
          className="btn-primary w-full mt-4 font-display"
        >
          ▶ Começar Jornada
        </button>
      </div>
    </div>
  )
}
