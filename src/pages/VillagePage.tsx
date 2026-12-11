import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import PhaserGame from '@/game/PhaserGame'

export default function VillagePage() {
  const navigate = useNavigate()

  useEffect(() => {
    const handleExit = () => {
      window.dispatchEvent(new Event('focus')) // força MapPage a reler o store
      navigate('/')
    }
    window.addEventListener('rpg:exit', handleExit)
    return () => window.removeEventListener('rpg:exit', handleExit)
  }, [navigate])

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      {/* Back button */}
      <div className="flex items-center gap-3 mb-4">
        <button
          onClick={() => navigate('/')}
          className="btn-secondary text-sm flex items-center gap-2"
        >
          ← Voltar ao Mapa
        </button>
        <div>
          <h1 className="font-display text-xl font-bold text-parchment-100">
            🏰 Vilarejo do Iniciante
          </h1>
          <p className="text-parchment-500 text-xs">Engenharia de Prompt · Use WASD ou setas para mover · E ou Espaço para interagir</p>
        </div>
      </div>

      <PhaserGame />
    </div>
  )
}
