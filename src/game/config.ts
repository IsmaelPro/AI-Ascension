import Phaser from 'phaser'
import { BootScene } from './scenes/BootScene'
import { CharSelectScene } from './scenes/CharSelectScene'
import { VillageScene } from './scenes/VillageScene'
import { BattleScene } from './scenes/BattleScene'

export const GAME_WIDTH  = 800
export const GAME_HEIGHT = 600
export const TILE_SIZE   = 32

export function createConfig(parent: HTMLElement): Phaser.Types.Core.GameConfig {
  return {
    type: Phaser.AUTO,
    width:  GAME_WIDTH,
    height: GAME_HEIGHT,
    parent,
    pixelArt: true,
    backgroundColor: '#1a1a2e',
    physics: {
      default: 'arcade',
      arcade: { gravity: { x: 0, y: 0 }, debug: false },
    },
    scene: [BootScene, CharSelectScene, VillageScene, BattleScene],
    scale: {
      mode: Phaser.Scale.FIT,
      autoCenter: Phaser.Scale.CENTER_BOTH,
    },
  }
}
