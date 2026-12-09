import Phaser from 'phaser'

export class NPC extends Phaser.Physics.Arcade.Sprite {
  readonly npcId: string
  private label!: Phaser.GameObjects.Text
  private questIcon!: Phaser.GameObjects.Image
  public talked = false
  public questDone = false

  constructor(
    scene: Phaser.Scene,
    x: number,
    y: number,
    texture: string,
    npcId: string,
    displayName: string,
  ) {
    super(scene, x, y, texture)
    this.npcId = npcId

    scene.add.existing(this)
    scene.physics.add.existing(this, true) // static body
    this.setDepth(4)

    // Name label
    this.label = scene.add.text(x, y - 32, displayName, {
      fontFamily: 'Georgia, serif',
      fontSize: '10px',
      color: '#ffdd88',
      stroke: '#000',
      strokeThickness: 3,
    }).setOrigin(0.5).setDepth(5)

    // Quest icon (!)
    this.questIcon = scene.add.image(x + 12, y - 44, 'icon_quest')
      .setDepth(6)
      .setScale(0.9)

    // Bounce the quest icon
    scene.tweens.add({
      targets: this.questIcon,
      y: this.questIcon.y - 5,
      duration: 700,
      ease: 'Sine.easeInOut',
      yoyo: true,
      repeat: -1,
    })
  }

  markTalked() {
    this.talked = true
    this.questIcon.setVisible(false)
  }

  markDone() {
    this.questDone = true
    this.questIcon.setVisible(false)
  }

  showQuestIcon() {
    if (!this.questDone) this.questIcon.setVisible(true)
  }

  hideQuestIcon() {
    this.questIcon.setVisible(false)
  }

  destroy(fromScene?: boolean) {
    this.label?.destroy()
    this.questIcon?.destroy()
    super.destroy(fromScene)
  }
}
