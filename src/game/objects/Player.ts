import { Scene, Physics } from 'phaser';
import { TEX } from './kit';
import { canJump } from './jump';

const SPEED = 280;
const JUMP_V = 420;
const JUMP_COOLDOWN = 250;

export class Player {
  readonly sprite: Physics.Arcade.Sprite;
  private cursors: Phaser.Types.Input.Keyboard.CursorKeys;
  private keyA: Phaser.Input.Keyboard.Key;
  private keyD: Phaser.Input.Keyboard.Key;
  private keyW: Phaser.Input.Keyboard.Key;
  private keySpace: Phaser.Input.Keyboard.Key;
  private lastJumpAt = -Infinity;

  constructor(private scene: Scene, x: number, y: number) {
    this.sprite = scene.physics.add.sprite(x, y, TEX.PLAYER);
    this.sprite.setCollideWorldBounds(true);
    const kb = scene.input.keyboard!;
    this.cursors = kb.createCursorKeys();
    this.keyA = kb.addKey('A'); this.keyD = kb.addKey('D');
    this.keyW = kb.addKey('W'); this.keySpace = kb.addKey('SPACE');
  }

  update(time: number) {
    const left = this.cursors.left.isDown || this.keyA.isDown;
    const right = this.cursors.right.isDown || this.keyD.isDown;
    this.sprite.setVelocityX(left ? -SPEED : right ? SPEED : 0);
    if (left) this.sprite.setFlipX(true);
    else if (right) this.sprite.setFlipX(false);

    const jumpPressed = this.cursors.up.isDown || this.keyW.isDown || this.keySpace.isDown;
    if (jumpPressed && canJump(time, this.lastJumpAt, JUMP_COOLDOWN)) {
      this.sprite.setVelocityY(-JUMP_V);
      this.lastJumpAt = time;
    }
  }
}
