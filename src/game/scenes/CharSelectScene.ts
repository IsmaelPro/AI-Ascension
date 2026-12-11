import Phaser from 'phaser'
import { GAME_WIDTH, GAME_HEIGHT } from '../constants'
import { getActiveProfile } from '../../store/playerStore'

export interface CharData {
  name: string
  gender: 'male' | 'female'
}

// Runtime cache read once per game session
export let selectedChar: CharData = { name: 'Herói', gender: 'male' }

export class CharSelectScene extends Phaser.Scene {
  constructor() {
    super({ key: 'CharSelectScene' })
  }

  create() {
    // Profile is always set before the game launches (React guard ensures it)
    const profile = getActiveProfile()
    if (profile) {
      selectedChar = profile.char
    }
    this.scene.start('VillageScene')
  }
}
