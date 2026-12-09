import Phaser from 'phaser'

export class Player extends Phaser.Physics.Arcade.Sprite {
  private cursors!: Phaser.Types.Input.Keyboard.CursorKeys
  private wasd!: {
    up: Phaser.Input.Keyboard.Key
    down: Phaser.Input.Keyboard.Key
    left: Phaser.Input.Keyboard.Key
    right: Phaser.Input.Keyboard.Key
  }
  private frameTimer = 0
  private frameIndex = 0
  private gender: 'male' | 'female'
  private moving = false
  private nameLabel!: Phaser.GameObjects.Text
  readonly speed = 160

  constructor(
    scene: Phaser.Scene,
    x: number,
    y: number,
    gender: 'male' | 'female',
    playerName: string,
  ) {
    const key = gender === 'male' ? 'player_m_0' : 'player_f_0'
    super(scene, x, y, key)

    this.gender = gender
    scene.add.existing(this)
    scene.physics.add.existing(this)

    this.setCollideWorldBounds(true)
    this.setDepth(5)

    // Shrink physics body for better feel
    const body = this.body as Phaser.Physics.Arcade.Body
    body.setSize(20, 24)
    body.setOffset(6, 24)

    // Name above head
    this.nameLabel = scene.add.text(x, y - 30, playerName, {
      fontFamily: 'Georgia, serif',
      fontSize: '11px',
      color: '#ffffff',
      stroke: '#000000',
      strokeThickness: 3,
    }).setOrigin(0.5).setDepth(6)

    this.cursors = scene.input.keyboard!.createCursorKeys()
    this.wasd = {
      up:    scene.input.keyboard!.addKey(Phaser.Input.Keyboard.KeyCodes.W),
      down:  scene.input.keyboard!.addKey(Phaser.Input.Keyboard.KeyCodes.S),
      left:  scene.input.keyboard!.addKey(Phaser.Input.Keyboard.KeyCodes.A),
      right: scene.input.keyboard!.addKey(Phaser.Input.Keyboard.KeyCodes.D),
    }
  }

  update(delta: number) {
    const body = this.body as Phaser.Physics.Arcade.Body
    body.setVelocity(0)

    const left  = this.cursors.left.isDown  || this.wasd.left.isDown
    const right = this.cursors.right.isDown || this.wasd.right.isDown
    const up    = this.cursors.up.isDown    || this.wasd.up.isDown
    const down  = this.cursors.down.isDown  || this.wasd.down.isDown

    if (left)  { body.setVelocityX(-this.speed); this.setFlipX(true) }
    if (right) { body.setVelocityX(this.speed);  this.setFlipX(false) }
    if (up)    body.setVelocityY(-this.speed)
    if (down)  body.setVelocityY(this.speed)

    // Normalize diagonal
    if ((left || right) && (up || down)) {
      body.velocity.scale(0.707)
    }

    this.moving = left || right || up || down

    // Animate walk frames
    if (this.moving) {
      this.frameTimer += delta
      if (this.frameTimer > 180) {
        this.frameTimer = 0
        this.frameIndex = this.frameIndex === 1 ? 2 : 1
        this.setTexture(`player_${this.gender === 'male' ? 'm' : 'f'}_${this.frameIndex}`)
      }
    } else {
      this.frameIndex = 0
      this.setTexture(`player_${this.gender === 'male' ? 'm' : 'f'}_0`)
    }

    // Update name label position
    this.nameLabel.setPosition(this.x, this.y - 34)
  }

  disableMovement() {
    const body = this.body as Phaser.Physics.Arcade.Body
    body.setVelocity(0)
    this.cursors.left.reset()
    this.cursors.right.reset()
    this.cursors.up.reset()
    this.cursors.down.reset()
  }

  destroy(fromScene?: boolean) {
    this.nameLabel?.destroy()
    super.destroy(fromScene)
  }
}
