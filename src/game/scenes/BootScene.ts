import Phaser from 'phaser'
import { GAME_WIDTH, GAME_HEIGHT } from '../constants'

export class BootScene extends Phaser.Scene {
  constructor() {
    super({ key: 'BootScene' })
  }

  preload() {
    // Loading bar
    const bar = this.add.rectangle(GAME_WIDTH / 2, GAME_HEIGHT / 2, 300, 20, 0x4a3a18)
    const fill = this.add.rectangle(GAME_WIDTH / 2 - 150, GAME_HEIGHT / 2, 0, 20, 0xc8963c)
    fill.setOrigin(0, 0.5)

    this.load.on('progress', (v: number) => {
      fill.width = 300 * v
    })

    this.load.on('complete', () => {
      bar.destroy()
      fill.destroy()
    })

    // ── Generate all textures procedurally ──

    // We'll create them in create() after the graphics are ready
  }

  create() {
    this.generateTextures()
    this.scene.start('CharSelectScene')
  }

  private generateTextures() {
    const g = this.make.graphics({ x: 0, y: 0 })

    // ── Tiles ──────────────────────────────────────

    // grass tile 32x32
    g.clear()
    g.fillStyle(0x3a7a30)
    g.fillRect(0, 0, 32, 32)
    g.fillStyle(0x2f6628)
    g.fillRect(2, 2, 2, 2)
    g.fillRect(10, 8, 2, 2)
    g.fillRect(20, 15, 2, 2)
    g.fillRect(5, 22, 2, 2)
    g.fillRect(26, 6, 2, 2)
    g.generateTexture('tile_grass', 32, 32)

    // path tile 32x32
    g.clear()
    g.fillStyle(0xa08050)
    g.fillRect(0, 0, 32, 32)
    g.fillStyle(0x906840)
    g.fillRect(4, 4, 2, 2)
    g.fillRect(16, 10, 2, 2)
    g.fillRect(8, 20, 2, 2)
    g.fillRect(24, 24, 2, 2)
    g.generateTexture('tile_path', 32, 32)

    // water tile 32x32
    g.clear()
    g.fillStyle(0x2255aa)
    g.fillRect(0, 0, 32, 32)
    g.fillStyle(0x3366cc)
    g.fillRect(0, 8, 32, 4)
    g.fillRect(0, 20, 32, 4)
    g.generateTexture('tile_water', 32, 32)

    // tree tile 32x32 (solid obstacle)
    g.clear()
    g.fillStyle(0x1a4a18)
    g.fillRect(0, 0, 32, 32)
    g.fillStyle(0x2a6a28)
    g.fillCircle(16, 14, 12)
    g.fillStyle(0x1a3a10)
    g.fillCircle(10, 18, 8)
    g.fillCircle(22, 18, 8)
    g.fillStyle(0x5a3a10)
    g.fillRect(13, 24, 6, 8)
    g.generateTexture('tile_tree', 32, 32)

    // wall tile 32x32
    g.clear()
    g.fillStyle(0x8a7a60)
    g.fillRect(0, 0, 32, 32)
    g.lineStyle(1, 0x6a5a40)
    g.strokeRect(0, 0, 32, 16)
    g.strokeRect(0, 16, 32, 16)
    g.strokeRect(16, 0, 16, 16)
    g.strokeRect(0, 16, 16, 16)
    g.generateTexture('tile_wall', 32, 32)

    // floor tile 32x32 (inside house)
    g.clear()
    g.fillStyle(0xc0a870)
    g.fillRect(0, 0, 32, 32)
    g.lineStyle(1, 0xa08050, 0.5)
    g.strokeRect(0, 0, 32, 32)
    g.generateTexture('tile_floor', 32, 32)

    // ── Characters ────────────────────────────────

    // Player male — 32x48 (3 frames: idle, walk1, walk2)
    for (let frame = 0; frame < 3; frame++) {
      g.clear()
      const ox = 0
      // body
      g.fillStyle(0x3355cc)
      g.fillRect(ox + 10, 20, 12, 18)
      // head
      g.fillStyle(0xf5c58a)
      g.fillCircle(ox + 16, 14, 9)
      // hair
      g.fillStyle(0x4a3010)
      g.fillRect(ox + 7, 6, 18, 6)
      // eyes
      g.fillStyle(0x222222)
      g.fillRect(ox + 12, 13, 2, 2)
      g.fillRect(ox + 18, 13, 2, 2)
      // legs
      g.fillStyle(0x224488)
      const legOffset = frame === 1 ? -3 : frame === 2 ? 3 : 0
      g.fillRect(ox + 10, 38, 5, 10 + (frame === 1 ? legOffset : 0))
      g.fillRect(ox + 17, 38, 5, 10 + (frame === 2 ? legOffset : 0))
      // sword
      g.fillStyle(0xcccccc)
      g.fillRect(ox + 22, 22, 2, 14)
      g.fillStyle(0xc8963c)
      g.fillRect(ox + 20, 24, 6, 2)
      g.generateTexture(`player_m_${frame}`, 32, 48)
    }

    // Player female — 32x48
    for (let frame = 0; frame < 3; frame++) {
      g.clear()
      const ox = 0
      // body / robe
      g.fillStyle(0x993399)
      g.fillRect(ox + 9, 20, 14, 18)
      // skirt
      g.fillStyle(0xbb44bb)
      g.fillRect(ox + 7, 32, 18, 8)
      // head
      g.fillStyle(0xf5c58a)
      g.fillCircle(ox + 16, 14, 9)
      // hair long
      g.fillStyle(0xcc8822)
      g.fillRect(ox + 7, 6, 18, 6)
      g.fillRect(ox + 7, 12, 4, 20)
      g.fillRect(ox + 21, 12, 4, 20)
      // eyes
      g.fillStyle(0x222222)
      g.fillRect(ox + 12, 13, 2, 2)
      g.fillRect(ox + 18, 13, 2, 2)
      // wand
      g.fillStyle(0x8855cc)
      g.fillRect(ox + 22, 20, 2, 16)
      g.fillStyle(0xffdd44)
      g.fillCircle(ox + 23, 19, 3)
      // legs
      g.fillStyle(0x772288)
      const legOffset = frame === 1 ? -3 : frame === 2 ? 3 : 0
      g.fillRect(ox + 10, 40, 5, 8 + (frame === 1 ? legOffset : 0))
      g.fillRect(ox + 17, 40, 5, 8 + (frame === 2 ? legOffset : 0))
      g.generateTexture(`player_f_${frame}`, 32, 48)
    }

    // Player back view male (battle)
    g.clear()
    g.fillStyle(0x3355cc)
    g.fillRect(30, 60, 36, 50)
    g.fillStyle(0xf5c58a)
    g.fillCircle(48, 46, 24)
    g.fillStyle(0x4a3010)
    g.fillRect(24, 22, 48, 18)
    g.fillStyle(0x224488)
    g.fillRect(30, 110, 15, 30)
    g.fillRect(51, 110, 15, 30)
    g.fillStyle(0xcccccc)
    g.fillRect(66, 65, 5, 36)
    g.fillStyle(0xc8963c)
    g.fillRect(62, 70, 13, 5)
    g.generateTexture('battle_player_m', 96, 140)

    // Player back view female (battle)
    g.clear()
    g.fillStyle(0x993399)
    g.fillRect(28, 60, 40, 50)
    g.fillStyle(0xbb44bb)
    g.fillRect(22, 95, 52, 25)
    g.fillStyle(0xf5c58a)
    g.fillCircle(48, 46, 24)
    g.fillStyle(0xcc8822)
    g.fillRect(24, 22, 48, 18)
    g.fillRect(22, 40, 10, 55)
    g.fillRect(62, 40, 10, 55)
    g.fillStyle(0x8855cc)
    g.fillRect(68, 58, 5, 42)
    g.fillStyle(0xffdd44)
    g.fillCircle(70, 55, 8)
    g.generateTexture('battle_player_f', 96, 140)

    // ── NPCs ─────────────────────────────────────

    const npcs = [
      { key: 'npc_wizard',    bodyColor: 0x334488, robeColor: 0x224477, hatColor: 0x334488 },
      { key: 'npc_librarian', bodyColor: 0x885522, robeColor: 0xaa6633, hatColor: 0 },
      { key: 'npc_blacksmith',bodyColor: 0x554433, robeColor: 0x443322, hatColor: 0 },
      { key: 'npc_guard',     bodyColor: 0x556633, robeColor: 0x445522, hatColor: 0 },
    ]

    npcs.forEach(({ key, bodyColor, robeColor, hatColor }) => {
      g.clear()
      // body
      g.fillStyle(bodyColor)
      g.fillRect(10, 20, 12, 18)
      // robe overlay
      g.fillStyle(robeColor)
      g.fillRect(8, 24, 16, 14)
      // head
      g.fillStyle(0xf5c58a)
      g.fillCircle(16, 14, 9)
      // hat (wizard only)
      if (hatColor) {
        g.fillStyle(hatColor)
        g.fillTriangle(16, 2, 8, 20, 24, 20)
        g.fillRect(6, 18, 20, 4)
      }
      // eyes
      g.fillStyle(0x222222)
      g.fillRect(12, 13, 2, 2)
      g.fillRect(18, 13, 2, 2)
      // legs
      g.fillStyle(0x333333)
      g.fillRect(10, 38, 5, 10)
      g.fillRect(17, 38, 5, 10)
      g.generateTexture(key, 32, 48)
    })

    // ── Enemies ──────────────────────────────────

    // Golem boss 96x96
    g.clear()
    g.fillStyle(0x556677)
    g.fillRect(16, 24, 64, 60)
    // head
    g.fillStyle(0x667788)
    g.fillRect(24, 4, 48, 40)
    // cracks
    g.lineStyle(2, 0x334455)
    g.lineBetween(36, 10, 40, 30)
    g.lineBetween(60, 8, 55, 28)
    g.lineBetween(28, 50, 44, 65)
    // eyes (glowing)
    g.fillStyle(0xff4400)
    g.fillRect(32, 16, 10, 10)
    g.fillRect(54, 16, 10, 10)
    g.fillStyle(0xff8800)
    g.fillRect(34, 18, 6, 6)
    g.fillRect(56, 18, 6, 6)
    // arms
    g.fillStyle(0x556677)
    g.fillRect(0, 30, 16, 40)
    g.fillRect(80, 30, 16, 40)
    // legs
    g.fillRect(22, 84, 20, 12)
    g.fillRect(54, 84, 20, 12)
    // lava glow on chest
    g.fillStyle(0xff6600, 0.6)
    g.fillRect(36, 50, 24, 20)
    g.generateTexture('enemy_golem', 96, 96)

    // ── UI elements ──────────────────────────────

    // HP bar background
    g.clear()
    g.fillStyle(0x333333)
    g.fillRect(0, 0, 200, 20)
    g.generateTexture('ui_hpbar_bg', 200, 20)

    // HP bar fill
    g.clear()
    g.fillStyle(0xdd2222)
    g.fillRect(0, 0, 200, 20)
    g.generateTexture('ui_hpbar_fill', 200, 20)

    // MP bar fill
    g.clear()
    g.fillStyle(0x2255dd)
    g.fillRect(0, 0, 200, 20)
    g.generateTexture('ui_mpbar_fill', 200, 20)

    // dialogue box
    g.clear()
    g.fillStyle(0x1a1210, 0.92)
    g.fillRoundedRect(0, 0, 760, 130, 8)
    g.lineStyle(2, 0xc8963c)
    g.strokeRoundedRect(0, 0, 760, 130, 8)
    g.generateTexture('ui_dialogue', 760, 130)

    // option button normal
    g.clear()
    g.fillStyle(0x2a2010, 0.95)
    g.fillRoundedRect(0, 0, 340, 48, 6)
    g.lineStyle(1, 0x8a7040)
    g.strokeRoundedRect(0, 0, 340, 48, 6)
    g.generateTexture('ui_option', 340, 48)

    // option button hover
    g.clear()
    g.fillStyle(0x4a3820, 0.98)
    g.fillRoundedRect(0, 0, 340, 48, 6)
    g.lineStyle(2, 0xc8963c)
    g.strokeRoundedRect(0, 0, 340, 48, 6)
    g.generateTexture('ui_option_hover', 340, 48)

    // option correct
    g.clear()
    g.fillStyle(0x1a3a1a, 0.98)
    g.fillRoundedRect(0, 0, 340, 48, 6)
    g.lineStyle(2, 0x44cc44)
    g.strokeRoundedRect(0, 0, 340, 48, 6)
    g.generateTexture('ui_option_correct', 340, 48)

    // option wrong
    g.clear()
    g.fillStyle(0x3a1a1a, 0.98)
    g.fillRoundedRect(0, 0, 340, 48, 6)
    g.lineStyle(2, 0xcc4444)
    g.strokeRoundedRect(0, 0, 340, 48, 6)
    g.generateTexture('ui_option_wrong', 340, 48)

    // battle background — village
    g.clear()
    g.fillGradientStyle(0x1a3a10, 0x1a3a10, 0x0d1f08, 0x0d1f08, 1)
    g.fillRect(0, 0, 800, 600)
    // ground
    g.fillStyle(0x2a5a20)
    g.fillRect(0, 420, 800, 180)
    // trees silhouette
    g.fillStyle(0x1a3a10)
    for (let i = 0; i < 8; i++) {
      g.fillTriangle(50 + i * 110, 350, 20 + i * 110, 420, 80 + i * 110, 420)
      g.fillTriangle(60 + i * 110, 310, 25 + i * 110, 380, 95 + i * 110, 380)
    }
    // moon
    g.fillStyle(0xeeeebb)
    g.fillCircle(680, 60, 36)
    g.fillStyle(0x1a2a40)
    g.fillCircle(692, 54, 30)
    g.generateTexture('bg_battle_village', 800, 600)

    // exclamation mark (quest available)
    g.clear()
    g.fillStyle(0xffdd00)
    g.fillCircle(10, 10, 10)
    g.fillStyle(0x222222)
    g.fillRect(8, 3, 4, 10)
    g.fillRect(8, 15, 4, 4)
    g.generateTexture('icon_quest', 20, 20)

    g.destroy()
  }
}
