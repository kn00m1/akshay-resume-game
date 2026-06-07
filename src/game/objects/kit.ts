import { Scene } from 'phaser';

// Texture keys (generated once in Preloader, used everywhere).
export const TEX = {
  COIN: 'tex-coin',
  PLAYER: 'tex-player',
  SIGN: 'tex-sign'
} as const;

const INK = 0x1a1a1a;
const GOLD = 0xffd54a;
const GOLD_EDGE = 0xb8860b;
const RED = 0xe53e3e;
const PAPER = 0xfbfbf2;

// Gold disc = one collectible fact.
function makeCoin(scene: Scene) {
  const g = scene.add.graphics();
  g.fillStyle(GOLD, 1).fillCircle(16, 16, 14);
  g.lineStyle(3, GOLD_EDGE, 1).strokeCircle(16, 16, 14);
  g.lineStyle(2, GOLD_EDGE, 0.55).strokeCircle(16, 16, 8);
  g.generateTexture(TEX.COIN, 32, 32);
  g.destroy();
}

// Stick figure on a red hoverboard — the avatar (the one signature flourish).
function makePlayer(scene: Scene) {
  const g = scene.add.graphics();
  g.lineStyle(3, INK, 1);
  g.strokeCircle(20, 12, 8);                       // head
  g.lineBetween(20, 20, 23, 42);                   // torso
  g.lineBetween(21, 27, 8, 33);                    // back arm
  g.lineBetween(21, 27, 34, 24);                   // front arm
  g.lineBetween(23, 42, 13, 54);                   // back leg
  g.lineBetween(23, 42, 33, 54);                   // front leg
  g.fillStyle(RED, 1).fillRoundedRect(8, 55, 30, 6, 3);   // board
  g.generateTexture(TEX.PLAYER, 48, 64);
  g.destroy();
}

// Bordered placard backing for "writing on the wall" (text drawn separately).
function makeSign(scene: Scene) {
  const g = scene.add.graphics();
  g.fillStyle(PAPER, 1).fillRoundedRect(0, 0, 280, 60, 6);
  g.lineStyle(2, INK, 1).strokeRoundedRect(1, 1, 278, 58, 6);
  g.generateTexture(TEX.SIGN, 280, 60);
  g.destroy();
}

export function generateKitTextures(scene: Scene) {
  makeCoin(scene);
  makePlayer(scene);
  makeSign(scene);
}

// A reusable speech bubble (rounded rect + tail) with hand-lettered text.
// Returns a Container positioned at (x,y) anchored bottom-center on the tail.
export function speechBubble(scene: Scene, x: number, y: number, text: string, maxWidth = 220) {
  const pad = 10;
  const label = scene.add.text(0, 0, text, {
    fontFamily: 'Comic Neue, cursive', fontSize: '16px', color: '#1a1a1a',
    wordWrap: { width: maxWidth }, align: 'left'
  });
  const w = label.width + pad * 2;
  const h = label.height + pad * 2;
  const g = scene.add.graphics();
  g.fillStyle(0xffffff, 1).fillRoundedRect(0, 0, w, h, 12);
  g.lineStyle(2, INK, 1).strokeRoundedRect(0, 0, w, h, 12);
  g.fillStyle(0xffffff, 1).fillTriangle(18, h, 30, h, 20, h + 12);
  g.lineStyle(2, INK, 1).lineBetween(18, h, 20, h + 12).lineBetween(20, h + 12, 30, h);
  label.setPosition(pad, pad);
  const c = scene.add.container(x - w / 2, y - h - 12, [g, label]);
  c.setSize(w, h);
  return c;
}
