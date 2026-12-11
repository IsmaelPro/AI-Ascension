import Phaser from 'phaser'
import { GAME_WIDTH, GAME_HEIGHT } from '../constants'
import { getChar, saveChar, setRegionStatus, type CharData } from '../../store/playerStore'

export type { CharData }

// Runtime cache so scenes don't need to call localStorage every frame
export let selectedChar: CharData = { name: 'Herói', gender: 'male' }

export class CharSelectScene extends Phaser.Scene {
  private selectedGender: 'male' | 'female' = 'male'
  private nameInput!: HTMLInputElement
  private maleFrame!: Phaser.GameObjects.Image
  private femaleFrame!: Phaser.GameObjects.Image
  private maleSprite!: Phaser.GameObjects.Image
  private femaleSprite!: Phaser.GameObjects.Image

  constructor() {
    super({ key: 'CharSelectScene' })
  }

  create() {
    // If character already exists, skip selection
    const existing = getChar()
    if (existing) {
      selectedChar = existing
      this.scene.start('VillageScene')
      return
    }

    const W = GAME_WIDTH
    const H = GAME_HEIGHT

    // Background
    const bg = this.add.graphics()
    bg.fillGradientStyle(0x0f0e17, 0x0f0e17, 0x1a1829, 0x1a1829, 1)
    bg.fillRect(0, 0, W, H)

    // Stars
    for (let i = 0; i < 80; i++) {
      const x = Phaser.Math.Between(0, W)
      const y = Phaser.Math.Between(0, H)
      const r = Phaser.Math.FloatBetween(0.5, 2)
      this.add.circle(x, y, r, 0xffffff, Phaser.Math.FloatBetween(0.2, 0.7))
    }

    // Title
    this.add.text(W / 2, 60, 'AI ASCENSION', {
      fontFamily: 'Georgia, serif',
      fontSize: '36px',
      color: '#c8963c',
      stroke: '#000',
      strokeThickness: 4,
    }).setOrigin(0.5)

    this.add.text(W / 2, 105, 'Escolha seu personagem', {
      fontFamily: 'Georgia, serif',
      fontSize: '18px',
      color: '#e0d4a0',
    }).setOrigin(0.5)

    // ── Male card ──
    const maleX = W / 2 - 160

    this.maleFrame = this.add.image(maleX, 280, 'ui_option')
      .setDisplaySize(200, 220)
      .setInteractive({ useHandCursor: true })

    this.maleSprite = this.add.image(maleX, 260, 'player_m_0')
      .setScale(3)

    this.add.text(maleX, 370, '⚔️ Guerreiro', {
      fontFamily: 'Georgia, serif',
      fontSize: '16px',
      color: '#e0d4a0',
    }).setOrigin(0.5)

    this.maleFrame.on('pointerdown', () => this.selectGender('male'))
    this.maleFrame.on('pointerover', () => {
      if (this.selectedGender !== 'male') this.maleFrame.setTexture('ui_option_hover')
    })
    this.maleFrame.on('pointerout', () => {
      if (this.selectedGender !== 'male') this.maleFrame.setTexture('ui_option')
    })

    // ── Female card ──
    const femaleX = W / 2 + 160

    this.femaleFrame = this.add.image(femaleX, 280, 'ui_option')
      .setDisplaySize(200, 220)
      .setInteractive({ useHandCursor: true })

    this.femaleSprite = this.add.image(femaleX, 260, 'player_f_0')
      .setScale(3)

    this.add.text(femaleX, 370, '✨ Maga', {
      fontFamily: 'Georgia, serif',
      fontSize: '16px',
      color: '#e0d4a0',
    }).setOrigin(0.5)

    this.femaleFrame.on('pointerdown', () => this.selectGender('female'))
    this.femaleFrame.on('pointerover', () => {
      if (this.selectedGender !== 'female') this.femaleFrame.setTexture('ui_option_hover')
    })
    this.femaleFrame.on('pointerout', () => {
      if (this.selectedGender !== 'female') this.femaleFrame.setTexture('ui_option')
    })

    // Start with male selected
    this.selectGender('male')

    // ── Name input ──
    this.add.text(W / 2, 420, 'Seu nome:', {
      fontFamily: 'Georgia, serif',
      fontSize: '16px',
      color: '#c8963c',
    }).setOrigin(0.5)

    // HTML input overlay
    this.nameInput = document.createElement('input')
    this.nameInput.type = 'text'
    this.nameInput.maxLength = 16
    this.nameInput.placeholder = 'Digite seu nome...'
    this.nameInput.value = 'Herói'
    Object.assign(this.nameInput.style, {
      position: 'absolute',
      width: '200px',
      padding: '8px 12px',
      background: '#1a1210',
      border: '2px solid #c8963c',
      borderRadius: '6px',
      color: '#e0d4a0',
      fontFamily: 'Georgia, serif',
      fontSize: '16px',
      outline: 'none',
      textAlign: 'center',
    })
    this.positionInput()
    document.body.appendChild(this.nameInput)

    // ── Start button ──
    const startBtn = this.add.image(W / 2, 530, 'ui_option_hover')
      .setDisplaySize(220, 52)
      .setInteractive({ useHandCursor: true })

    this.add.text(W / 2, 530, '▶  Começar Jornada', {
      fontFamily: 'Georgia, serif',
      fontSize: '18px',
      color: '#c8963c',
    }).setOrigin(0.5)

    startBtn.on('pointerdown', () => this.startGame())
    startBtn.on('pointerover', () => startBtn.setAlpha(0.85))
    startBtn.on('pointerout',  () => startBtn.setAlpha(1))

    // Enter key
    this.input.keyboard?.on('keydown-ENTER', () => this.startGame())
  }

  private positionInput() {
    const canvas = this.game.canvas
    const rect = canvas.getBoundingClientRect()
    const scaleX = rect.width / GAME_WIDTH
    const centerX = rect.left + rect.width / 2
    const y445 = rect.top + 445 * (rect.height / GAME_HEIGHT)
    this.nameInput.style.left = `${centerX - 100 * scaleX}px`
    this.nameInput.style.top  = `${y445}px`
  }

  private selectGender(gender: 'male' | 'female') {
    this.selectedGender = gender
    this.maleFrame.setTexture(gender === 'male' ? 'ui_option_hover' : 'ui_option')
    this.femaleFrame.setTexture(gender === 'female' ? 'ui_option_hover' : 'ui_option')
    this.maleSprite.setAlpha(gender === 'male' ? 1 : 0.5)
    this.femaleSprite.setAlpha(gender === 'female' ? 1 : 0.5)
  }

  private startGame() {
    const name = this.nameInput.value.trim() || 'Herói'
    selectedChar = { name, gender: this.selectedGender }
    saveChar(selectedChar)
    setRegionStatus('village', 'in-progress')
    document.body.removeChild(this.nameInput)
    this.scene.start('VillageScene')
  }

  shutdown() {
    if (this.nameInput.parentNode) {
      document.body.removeChild(this.nameInput)
    }
  }
}
