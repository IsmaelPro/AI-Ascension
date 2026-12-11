import Phaser from 'phaser'
import { GAME_WIDTH, GAME_HEIGHT, TILE_SIZE } from '../constants'
import { Player } from '../objects/Player'
import { NPC } from '../objects/NPC'
import { selectedChar } from './CharSelectScene'
import { dialogues } from '../data/dialogues'
import { setRegionStatus } from '../../store/playerStore'

const T = TILE_SIZE  // 32

// ── Map layout ────────────────────────────────────────────────────────────────
// 0 = grass, 1 = path, 2 = tree, 3 = wall, 4 = water
// Map is 25 cols × 19 rows = 800 × 608
const MAP_COLS = 25
const MAP_ROWS = 19

const MAP: number[][] = [
  [2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2],
  [2,0,0,0,0,0,0,0,0,0,2,0,0,0,0,0,0,0,0,0,0,0,0,0,2],
  [2,0,3,3,3,0,0,0,0,0,2,0,0,2,0,0,0,0,0,3,3,3,0,0,2],
  [2,0,3,0,3,0,0,0,0,0,0,0,0,2,0,0,0,0,0,3,0,3,0,0,2],
  [2,0,3,0,3,0,0,2,0,0,0,0,0,0,0,0,0,0,0,3,0,3,0,0,2],
  [2,0,3,3,3,0,0,2,0,0,0,0,0,0,0,0,0,2,0,3,3,3,0,0,2],
  [2,0,0,0,0,0,0,2,0,0,0,0,0,0,0,0,0,2,0,0,0,0,0,0,2],
  [2,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,2],
  [2,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,2],
  [2,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,2,0,0,2],
  [2,0,2,0,0,1,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,2,0,0,2],
  [2,0,2,0,0,1,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,2],
  [2,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,2],
  [2,0,0,0,0,1,1,1,1,1,0,0,1,1,1,1,1,1,0,0,0,0,0,0,2],
  [2,0,0,0,0,0,0,0,0,1,0,0,1,0,0,0,0,0,0,0,0,0,0,0,2],
  [2,0,3,3,3,0,0,0,0,1,0,0,1,0,0,0,3,3,3,0,0,0,0,0,2],
  [2,0,3,0,3,0,0,0,0,1,0,0,1,0,0,0,3,0,3,0,0,0,0,0,2],
  [2,0,3,3,3,0,0,0,0,1,0,0,1,0,0,0,3,3,3,0,0,0,2,0,2],
  [2,2,2,2,2,2,2,2,2,2,0,0,2,2,2,2,2,2,2,2,2,2,2,2,2],
]

// NPC positions [col, row]
const NPC_POSITIONS = {
  oldWizard:  [6,  5],
  librarian:  [19, 3],
  blacksmith: [3,  14],
  gateGuard:  [19, 15],
}

// Portal (exit) position in tiles
const PORTAL_COL = 10
const PORTAL_ROW = 18

export class VillageScene extends Phaser.Scene {
  private player!: Player
  private obstacles!: Phaser.Physics.Arcade.StaticGroup
  private npcs!: NPC[]
  private npcGroup!: Phaser.Physics.Arcade.StaticGroup
  private portal!: Phaser.GameObjects.Arc
  private portalLabel!: Phaser.GameObjects.Text

  private dialogueBox!: Phaser.GameObjects.Image
  private dialogueText!: Phaser.GameObjects.Text
  private speakerText!: Phaser.GameObjects.Text
  private continueHint!: Phaser.GameObjects.Text
  private dialogueActive = false
  private currentLines: { speaker: string; text: string }[] = []
  private currentLineIndex = 0
  private currentNPC: NPC | null = null

  // Progress
  private npcsDone: Set<string> = new Set()
  private portalUnlocked = false

  // Hud
  private hudText!: Phaser.GameObjects.Text

  constructor() {
    super({ key: 'VillageScene' })
  }

  create() {
    // Mark region as in-progress when player enters
    setRegionStatus('village', 'in-progress')
    // ── Tilemap ───────────────────────────────────
    this.obstacles = this.physics.add.staticGroup()

    for (let row = 0; row < MAP_ROWS; row++) {
      for (let col = 0; col < MAP_COLS; col++) {
        const tile = MAP[row][col]
        const x = col * T + T / 2
        const y = row * T + T / 2

        switch (tile) {
          case 0: this.add.image(x, y, 'tile_grass').setDepth(0); break
          case 1: this.add.image(x, y, 'tile_grass').setDepth(0)
                  this.add.image(x, y, 'tile_path').setDepth(1).setAlpha(0.85); break
          case 2: this.add.image(x, y, 'tile_grass').setDepth(0)
                  this.add.image(x, y, 'tile_tree').setDepth(2)
                  this.obstacles.create(x, y, 'tile_tree').setDepth(2).refreshBody(); break
          case 3: this.add.image(x, y, 'tile_wall').setDepth(2)
                  this.obstacles.create(x, y, 'tile_wall').setDepth(2).refreshBody(); break
          case 4: this.add.image(x, y, 'tile_water').setDepth(1)
                  this.obstacles.create(x, y, 'tile_water').setDepth(1).refreshBody(); break
        }
      }
    }

    // ── Portal ────────────────────────────────────
    const portalX = PORTAL_COL * T + T / 2
    const portalY = PORTAL_ROW * T + T / 2
    this.portal = this.add.circle(portalX, portalY, 20, 0x224488, 0.5).setDepth(1)
    this.portalLabel = this.add.text(portalX, portalY - 28, '🔒 Portal', {
      fontFamily: 'Georgia, serif',
      fontSize: '11px',
      color: '#888888',
      stroke: '#000',
      strokeThickness: 2,
    }).setOrigin(0.5).setDepth(3)

    // Portal pulse
    this.tweens.add({
      targets: this.portal,
      scaleX: 1.2, scaleY: 1.2,
      alpha: 0.8,
      duration: 1000,
      ease: 'Sine.easeInOut',
      yoyo: true,
      repeat: -1,
    })

    // ── NPCs ──────────────────────────────────────
    this.npcGroup = this.physics.add.staticGroup()
    this.npcs = []

    const npcDefs = [
      { id: 'oldWizard',   key: 'npc_wizard',    name: 'Mago Aldric',    pos: NPC_POSITIONS.oldWizard },
      { id: 'librarian',   key: 'npc_librarian', name: 'Lyra',           pos: NPC_POSITIONS.librarian },
      { id: 'blacksmith',  key: 'npc_blacksmith',name: 'Ferreiro Bran',  pos: NPC_POSITIONS.blacksmith },
      { id: 'gateGuard',   key: 'npc_guard',     name: 'Guarda Theron',  pos: NPC_POSITIONS.gateGuard },
    ]

    npcDefs.forEach(({ id, key, name, pos }) => {
      const x = pos[0] * T + T / 2
      const y = pos[1] * T + T / 2
      const npc = new NPC(this, x, y, key, id, name)
      this.npcGroup.add(npc)
      this.npcs.push(npc)
    })

    // First NPC always has quest icon
    this.npcs[0].showQuestIcon()

    // ── Player ────────────────────────────────────
    const startX = 11 * T + T / 2
    const startY = 10 * T + T / 2
    this.player = new Player(this, startX, startY, selectedChar.gender, selectedChar.name)

    // Collisions
    this.physics.add.collider(this.player, this.obstacles)
    this.physics.add.collider(this.player, this.npcGroup)

    // Camera
    this.cameras.main.setBounds(0, 0, MAP_COLS * T, MAP_ROWS * T)
    this.cameras.main.startFollow(this.player, true, 0.1, 0.1)
    this.cameras.main.setZoom(1)

    // ── Dialogue UI ───────────────────────────────
    this.dialogueBox  = this.add.image(GAME_WIDTH / 2, GAME_HEIGHT - 75, 'ui_dialogue')
      .setScrollFactor(0).setDepth(20).setVisible(false)

    this.speakerText = this.add.text(GAME_WIDTH / 2 - 360, GAME_HEIGHT - 128, '', {
      fontFamily: 'Georgia, serif',
      fontSize: '13px',
      color: '#c8963c',
      fontStyle: 'bold',
    }).setScrollFactor(0).setDepth(21).setVisible(false)

    this.dialogueText = this.add.text(GAME_WIDTH / 2 - 360, GAME_HEIGHT - 108, '', {
      fontFamily: 'Georgia, serif',
      fontSize: '13px',
      color: '#e0d4a0',
      wordWrap: { width: 720 },
    }).setScrollFactor(0).setDepth(21).setVisible(false)

    this.continueHint = this.add.text(GAME_WIDTH / 2 + 320, GAME_HEIGHT - 32, '[ Espaço / E ]', {
      fontFamily: 'Georgia, serif',
      fontSize: '11px',
      color: '#888866',
    }).setOrigin(1, 0.5).setScrollFactor(0).setDepth(21).setVisible(false)

    // ── HUD ───────────────────────────────────────
    this.add.rectangle(10, 10, 230, 32, 0x000000, 0.6)
      .setOrigin(0).setScrollFactor(0).setDepth(20)
    this.hudText = this.add.text(18, 18, this.hudMessage(), {
      fontFamily: 'Georgia, serif',
      fontSize: '11px',
      color: '#c8963c',
    }).setScrollFactor(0).setDepth(21)

    // ── Input ─────────────────────────────────────
    this.input.keyboard?.on('keydown-SPACE', () => this.handleInteract())
    this.input.keyboard?.on('keydown-E',     () => this.handleInteract())
  }

  private hudMessage(): string {
    const done = this.npcsDone.size
    return `${selectedChar.name}  |  Mestres: ${done}/4  |  ${this.portalUnlocked ? '🗝️ Portal aberto!' : '🔒 Portal fechado'}`
  }

  update(_time: number, delta: number) {
    if (!this.dialogueActive) {
      this.player.update(delta)
      this.checkNPCProximity()
      this.checkPortalProximity()
    } else {
      this.player.disableMovement()
    }
  }

  private checkNPCProximity() {
    this.npcs.forEach((npc, i) => {
      const dist = Phaser.Math.Distance.Between(this.player.x, this.player.y, npc.x, npc.y)
      const isUnlocked = this.isNPCUnlocked(i)
      if (dist < 60 && isUnlocked && !npc.questDone) {
        npc.showQuestIcon()
      }
    })
  }

  private checkPortalProximity() {
    if (!this.portalUnlocked) return
    const dist = Phaser.Math.Distance.Between(
      this.player.x, this.player.y,
      this.portal.x, this.portal.y,
    )
    if (dist < 36) {
      this.enterPortal()
    }
  }

  private isNPCUnlocked(index: number): boolean {
    if (index === 0) return true
    // Each NPC requires the previous to be done
    const prev = this.npcs[index - 1]
    return prev.questDone
  }

  private handleInteract() {
    if (this.dialogueActive) {
      this.advanceDialogue()
      return
    }

    // Find closest NPC in range — always interactable
    let closest: NPC | null = null
    let minDist = 70

    this.npcs.forEach((npc, _i) => {
      const dist = Phaser.Math.Distance.Between(this.player.x, this.player.y, npc.x, npc.y)
      // Locked NPCs (not yet reached in progression) are still talkable but give a hint
      if (dist < minDist) {
        minDist = dist
        closest = npc
      }
    })

    if (closest) {
      this.startDialogue(closest)
    }
  }

  private startDialogue(npc: NPC) {
    const data = dialogues[npc.npcId]
    if (!data) return

    this.currentNPC = npc
    this.currentLines = data.lines
    this.currentLineIndex = 0
    this.dialogueActive = true

    this.dialogueBox.setVisible(true)
    this.speakerText.setVisible(true)
    this.dialogueText.setVisible(true)
    this.continueHint.setVisible(true)

    this.showLine(this.currentLineIndex)
  }

  private showLine(index: number) {
    const line = this.currentLines[index]
    this.speakerText.setText(line.speaker)
    this.dialogueText.setText(line.text)
  }

  private advanceDialogue() {
    this.currentLineIndex++

    if (this.currentLineIndex < this.currentLines.length) {
      this.showLine(this.currentLineIndex)
    } else {
      this.endDialogue()
    }
  }

  private endDialogue() {
    this.dialogueActive = false
    this.dialogueBox.setVisible(false)
    this.speakerText.setVisible(false)
    this.dialogueText.setVisible(false)
    this.continueHint.setVisible(false)

    if (this.currentNPC) {
      const idx = this.npcs.indexOf(this.currentNPC)
      const isFirstTime = !this.npcsDone.has(this.currentNPC.npcId)

      // Always mark as talked (hides the !)
      this.currentNPC.markTalked()

      if (isFirstTime) {
        // First time: register progress and unlock next NPC
        this.npcsDone.add(this.currentNPC.npcId)
        this.currentNPC.markDone()

        if (idx + 1 < this.npcs.length) {
          this.npcs[idx + 1].showQuestIcon()
        }

        if (this.npcsDone.size >= 4 && !this.portalUnlocked) {
          this.unlockPortal()
        }

        this.hudText.setText(this.hudMessage())
      }

      this.currentNPC = null
    }
  }

  private unlockPortal() {
    this.portalUnlocked = true
    this.portal.setFillStyle(0x4488ff, 0.8)
    this.portalLabel.setText('⚡ Portal Aberto')
    this.portalLabel.setColor('#44aaff')
    this.hudText.setText(this.hudMessage())

    // Flash effect
    this.cameras.main.flash(500, 0, 100, 255)

    this.add.text(GAME_WIDTH / 2, GAME_HEIGHT / 2 - 40,
      'Portal Desbloqueado!\nVá ao portal para enfrentar o Golem do Caos!', {
      fontFamily: 'Georgia, serif',
      fontSize: '20px',
      color: '#44aaff',
      stroke: '#000',
      strokeThickness: 4,
      align: 'center',
    }).setOrigin(0.5).setScrollFactor(0).setDepth(30)
      .setAlpha(0)
      .setVisible(true)
      // fade in then out
  }

  private enterPortal() {
    this.cameras.main.fade(500, 0, 0, 0)
    this.time.delayedCall(500, () => {
      this.scene.start('BattleScene', {
        regionId:   'village',
        enemyKey:   'enemy_golem',
        enemyName:  'Golem do Caos',
        enemyHp:    100,
        bgKey:      'bg_battle_village',
        gender:     selectedChar.gender,
        playerName: selectedChar.name,
      })
    })
  }
}
