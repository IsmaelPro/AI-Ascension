import Phaser from 'phaser'
import { GAME_WIDTH, GAME_HEIGHT } from '../constants'
import { villageQuestions, type Question } from '../data/questions'
import { getRegionStatus, setRegionStatus, addXP } from '../../store/playerStore'

interface BattleData {
  regionId:   string
  enemyKey:   string
  enemyName:  string
  enemyHp:    number
  bgKey:      string
  gender:     'male' | 'female'
  playerName: string
}

export class BattleScene extends Phaser.Scene {
  private data_!: BattleData

  // HP
  private playerHp = 100
  private playerMaxHp = 100
  private enemyHp!: number
  private enemyMaxHp!: number

  // UI
  private playerHpBar!: Phaser.GameObjects.Image
  private enemyHpBar!: Phaser.GameObjects.Image
  private playerHpText!: Phaser.GameObjects.Text
  private enemyHpText!: Phaser.GameObjects.Text
  private questionText!: Phaser.GameObjects.Text
  private feedbackText!: Phaser.GameObjects.Text
  private optionBtns: Phaser.GameObjects.Image[] = []
  private optionTexts: Phaser.GameObjects.Text[] = []
  private enemySprite!: Phaser.GameObjects.Image
  private playerSprite!: Phaser.GameObjects.Image

  // State
  private questions: Question[] = []
  private currentQ = 0
  private answered = false
  private score = 0

  constructor() {
    super({ key: 'BattleScene' })
  }

  init(data: BattleData) {
    this.data_ = data
    this.enemyHp = data.enemyHp
    this.enemyMaxHp = data.enemyHp
    this.playerHp = 100
    this.score = 0
    this.currentQ = 0
    this.answered = false
    // Shuffle questions and pick 10
    this.questions = Phaser.Utils.Array.Shuffle([...villageQuestions]).slice(0, 10)
  }

  create() {
    const W = GAME_WIDTH
    const H = GAME_HEIGHT

    // ── Background ──────────────────────────────
    this.add.image(W / 2, H / 2, this.data_.bgKey)

    // ── Enemy ────────────────────────────────────
    this.enemySprite = this.add.image(W * 0.65, 220, this.data_.enemyKey)
      .setScale(2.2).setDepth(3)

    // Enemy name
    this.add.text(W * 0.65, 120, this.data_.enemyName, {
      fontFamily: 'Georgia, serif',
      fontSize: '20px',
      color: '#ff6644',
      stroke: '#000',
      strokeThickness: 4,
    }).setOrigin(0.5).setDepth(4)

    // ── Player back sprite ───────────────────────
    const pKey = this.data_.gender === 'male' ? 'battle_player_m' : 'battle_player_f'
    this.playerSprite = this.add.image(W * 0.2, 300, pKey)
      .setScale(1.6).setDepth(3)

    this.add.text(W * 0.2, 185, this.data_.playerName, {
      fontFamily: 'Georgia, serif',
      fontSize: '14px',
      color: '#e0d4a0',
      stroke: '#000',
      strokeThickness: 3,
    }).setOrigin(0.5).setDepth(4)

    // ── HP Bars ──────────────────────────────────
    this.buildHpBars()

    // ── Question panel ───────────────────────────
    const panelY = 380
    const panel = this.add.graphics()
    panel.fillStyle(0x0a0905, 0.9)
    panel.fillRoundedRect(20, panelY, W - 40, 210, 8)
    panel.lineStyle(2, 0xc8963c)
    panel.strokeRoundedRect(20, W - 40, panelY, 8)

    this.questionText = this.add.text(W / 2, panelY + 18, '', {
      fontFamily: 'Georgia, serif',
      fontSize: '15px',
      color: '#e0d4a0',
      wordWrap: { width: W - 80 },
      align: 'center',
    }).setOrigin(0.5, 0).setDepth(10)

    // 4 option buttons — 2×2 grid
    const positions = [
      [W / 2 - 185, panelY + 90],
      [W / 2 + 185, panelY + 90],
      [W / 2 - 185, panelY + 150],
      [W / 2 + 185, panelY + 150],
    ]

    positions.forEach(([x, y], i) => {
      const btn = this.add.image(x, y, 'ui_option')
        .setDisplaySize(340, 46)
        .setInteractive({ useHandCursor: true })
        .setDepth(10)

      const txt = this.add.text(x, y, '', {
        fontFamily: 'Georgia, serif',
        fontSize: '12px',
        color: '#e0d4a0',
        wordWrap: { width: 310 },
        align: 'center',
      }).setOrigin(0.5).setDepth(11)

      btn.on('pointerover', () => {
        if (!this.answered) btn.setTexture('ui_option_hover')
      })
      btn.on('pointerout', () => {
        if (!this.answered) btn.setTexture('ui_option')
      })
      btn.on('pointerdown', () => this.answer(i))

      this.optionBtns.push(btn)
      this.optionTexts.push(txt)
    })

    // Feedback text
    this.feedbackText = this.add.text(W / 2, panelY + 195, '', {
      fontFamily: 'Georgia, serif',
      fontSize: '13px',
      color: '#44cc44',
      stroke: '#000',
      strokeThickness: 3,
      align: 'center',
      wordWrap: { width: W - 80 },
    }).setOrigin(0.5).setDepth(12)

    // Progress counter
    this.add.text(W - 30, panelY + 8, '', {
      fontFamily: 'Georgia, serif',
      fontSize: '12px',
      color: '#888866',
    }).setOrigin(1, 0).setDepth(11).setName('progress')

    // Space to continue
    this.input.keyboard?.on('keydown-SPACE', () => {
      if (this.answered) this.nextQuestion()
    })

    // ── Show first question ───────────────────────
    this.showQuestion()
  }

  private buildHpBars() {
    const W = GAME_WIDTH

    // Enemy HP — top right
    this.add.text(W * 0.65, 140, 'HP', {
      fontFamily: 'Georgia, serif', fontSize: '11px', color: '#aaaaaa',
    }).setOrigin(0.5).setDepth(4)

    this.add.image(W * 0.65, 158, 'ui_hpbar_bg').setDisplaySize(160, 16).setDepth(4)
    this.enemyHpBar = this.add.image(W * 0.65 - 80, 158, 'ui_hpbar_fill')
      .setDisplaySize(160, 16).setOrigin(0, 0.5).setDepth(5)
    this.enemyHpText = this.add.text(W * 0.65, 158, `${this.enemyHp}/${this.enemyMaxHp}`, {
      fontFamily: 'Georgia, serif', fontSize: '10px', color: '#ffffff',
    }).setOrigin(0.5).setDepth(6)

    // Player HP — top left
    this.add.text(W * 0.2, 140, 'HP', {
      fontFamily: 'Georgia, serif', fontSize: '11px', color: '#aaaaaa',
    }).setOrigin(0.5).setDepth(4)

    this.add.image(W * 0.2, 158, 'ui_hpbar_bg').setDisplaySize(160, 16).setDepth(4)
    this.playerHpBar = this.add.image(W * 0.2 - 80, 158, 'ui_hpbar_fill')
      .setDisplaySize(160, 16).setOrigin(0, 0.5).setDepth(5)
    this.playerHpText = this.add.text(W * 0.2, 158, `${this.playerHp}/${this.playerMaxHp}`, {
      fontFamily: 'Georgia, serif', fontSize: '10px', color: '#ffffff',
    }).setOrigin(0.5).setDepth(6)
  }

  private showQuestion() {
    if (this.currentQ >= this.questions.length) {
      this.endBattle(true)
      return
    }

    this.answered = false
    const q = this.questions[this.currentQ]

    this.questionText.setText(`${this.currentQ + 1}/${this.questions.length}  ${q.text}`)
    this.feedbackText.setText('')

    q.options.forEach((opt, i) => {
      this.optionBtns[i].setTexture('ui_option')
      this.optionTexts[i].setText(`${['A','B','C','D'][i]}) ${opt}`)
        .setColor('#e0d4a0')
    })
  }

  private answer(index: number) {
    if (this.answered) return
    this.answered = true

    const q = this.questions[this.currentQ]
    const isCorrect = index === q.correct

    // Visual feedback on buttons
    this.optionBtns.forEach((btn, i) => {
      if (i === q.correct) {
        btn.setTexture('ui_option_correct')
        this.optionTexts[i].setColor('#44ff44')
      } else if (i === index && !isCorrect) {
        btn.setTexture('ui_option_wrong')
        this.optionTexts[i].setColor('#ff4444')
      }
    })

    if (isCorrect) {
      this.score++
      const dmg = Phaser.Math.Between(8, 15)
      this.enemyHp = Math.max(0, this.enemyHp - dmg)
      this.feedbackText.setText(`✅ Correto! Você causou ${dmg} de dano!\n${q.explanation}`)
        .setColor('#44cc44')
      this.attackEnemy()
    } else {
      const dmg = Phaser.Math.Between(8, 12)
      this.playerHp = Math.max(0, this.playerHp - dmg)
      this.feedbackText.setText(`❌ Errado! O Golem causou ${dmg} de dano!\n${q.explanation}`)
        .setColor('#cc4444')
      this.attackPlayer()
    }

    this.updateHpBars()

    // Check win/lose immediately
    if (this.enemyHp <= 0) {
      this.time.delayedCall(1800, () => this.endBattle(true))
      return
    }
    if (this.playerHp <= 0) {
      this.time.delayedCall(1800, () => this.endBattle(false))
      return
    }

    // Show continue hint
    this.feedbackText.setText(
      this.feedbackText.text + '\n\n[ Espaço para continuar ]'
    )
  }

  private attackEnemy() {
    this.tweens.add({
      targets: this.enemySprite,
      x: this.enemySprite.x - 20,
      duration: 80,
      ease: 'Power1',
      yoyo: true,
      repeat: 1,
    })
    this.cameras.main.shake(120, 0.006)
  }

  private attackPlayer() {
    this.tweens.add({
      targets: this.playerSprite,
      x: this.playerSprite.x + 20,
      duration: 80,
      ease: 'Power1',
      yoyo: true,
      repeat: 1,
    })
    this.cameras.main.shake(100, 0.004)
    this.cameras.main.flash(80, 180, 0, 0)
  }

  private updateHpBars() {
    const eRatio = this.enemyHp / this.enemyMaxHp
    this.enemyHpBar.setDisplaySize(160 * eRatio, 16)
    this.enemyHpText.setText(`${this.enemyHp}/${this.enemyMaxHp}`)

    const pRatio = this.playerHp / this.playerMaxHp
    this.playerHpBar.setDisplaySize(160 * pRatio, 16)
    this.playerHpText.setText(`${this.playerHp}/${this.playerMaxHp}`)
  }

  private nextQuestion() {
    if (!this.answered) return
    this.currentQ++
    this.showQuestion()
  }

  private endBattle(victory: boolean) {
    this.input.keyboard?.removeAllListeners()
    this.optionBtns.forEach(b => b.disableInteractive())

    const W = GAME_WIDTH
    const H = GAME_HEIGHT

    const wasCompleted = getRegionStatus(this.data_.regionId) === 'completed'

    if (victory) {
      setRegionStatus(this.data_.regionId, 'completed')
      // Only award XP on first completion
      if (!wasCompleted) addXP(500)
    }

    // Overlay
    this.add.rectangle(W / 2, H / 2, W, H, 0x000000, 0.75).setDepth(30)

    if (victory) {
      this.cameras.main.flash(400, 255, 215, 0)
      this.add.text(W / 2, H / 2 - 80, '⚔️ VITÓRIA!', {
        fontFamily: 'Georgia, serif',
        fontSize: '48px',
        color: '#ffd700',
        stroke: '#000',
        strokeThickness: 6,
      }).setOrigin(0.5).setDepth(31)

      this.add.text(W / 2, H / 2, `Acertos: ${this.score}/${this.questions.length}${!wasCompleted ? '\n+500 XP' : '\n(XP já conquistado)'}`, {
        fontFamily: 'Georgia, serif',
        fontSize: '22px',
        color: '#e0d4a0',
        align: 'center',
        stroke: '#000',
        strokeThickness: 3,
      }).setOrigin(0.5).setDepth(31)
    } else {
      this.cameras.main.flash(400, 180, 0, 0)
      this.add.text(W / 2, H / 2 - 80, '💀 DERROTA', {
        fontFamily: 'Georgia, serif',
        fontSize: '48px',
        color: '#cc2222',
        stroke: '#000',
        strokeThickness: 6,
      }).setOrigin(0.5).setDepth(31)

      this.add.text(W / 2, H / 2, 'Volte ao vilarejo e estude mais!', {
        fontFamily: 'Georgia, serif',
        fontSize: '20px',
        color: '#e0d4a0',
        stroke: '#000',
        strokeThickness: 3,
      }).setOrigin(0.5).setDepth(31)
    }

    // Buttons
    const retryBtn = this.add.text(W / 2 - 110, H / 2 + 100, '[ Tentar novamente ]', {
      fontFamily: 'Georgia, serif',
      fontSize: '16px',
      color: '#c8963c',
      stroke: '#000',
      strokeThickness: 2,
    }).setOrigin(0.5).setDepth(31).setInteractive({ useHandCursor: true })

    const mapBtn = this.add.text(W / 2 + 110, H / 2 + 100, '[ Voltar ao Mapa ]', {
      fontFamily: 'Georgia, serif',
      fontSize: '16px',
      color: '#c8963c',
      stroke: '#000',
      strokeThickness: 2,
    }).setOrigin(0.5).setDepth(31).setInteractive({ useHandCursor: true })

    retryBtn.on('pointerdown', () => {
      this.scene.start('VillageScene')
    })
    mapBtn.on('pointerdown', () => {
      this.scene.stop()
      this.scene.stop('VillageScene')
      // Signal React to show map
      window.dispatchEvent(new CustomEvent('rpg:exit'))
    })

    retryBtn.on('pointerover', () => retryBtn.setColor('#ffffff'))
    retryBtn.on('pointerout',  () => retryBtn.setColor('#c8963c'))
    mapBtn.on('pointerover',   () => mapBtn.setColor('#ffffff'))
    mapBtn.on('pointerout',    () => mapBtn.setColor('#c8963c'))
  }
}
