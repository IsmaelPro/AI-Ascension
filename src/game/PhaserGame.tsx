import { useEffect, useRef } from 'react'
import Phaser from 'phaser'
import { createConfig } from './config'

export default function PhaserGame() {
  const containerRef = useRef<HTMLDivElement>(null)
  const gameRef      = useRef<Phaser.Game | null>(null)

  useEffect(() => {
    if (!containerRef.current || gameRef.current) return

    gameRef.current = new Phaser.Game(createConfig(containerRef.current))

    return () => {
      gameRef.current?.destroy(true)
      gameRef.current = null
    }
  }, [])

  return (
    <div className="flex items-center justify-center w-full">
      <div
        ref={containerRef}
        className="rounded-xl overflow-hidden shadow-2xl"
        style={{ width: '100%', maxWidth: 800, aspectRatio: '800/600' }}
      />
    </div>
  )
}
