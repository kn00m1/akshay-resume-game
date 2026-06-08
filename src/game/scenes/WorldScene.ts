import { Scene, Physics } from 'phaser';
import { failsafeZone, TOTAL_FACTS } from '../../content/zones';
import { progress } from '../../state/progress';
import { Player } from '../objects/Player';
import { TEX, speechBubble } from '../objects/kit';
import { EVT } from '../events';

export class WorldScene extends Scene {
  private player!: Player;

  constructor() { super('WorldScene'); }

  create() {
    const z = failsafeZone;
    this.physics.world.setBounds(0, 0, z.width, z.height);
    this.cameras.main.setBounds(0, 0, z.width, z.height);
    this.cameras.main.setBackgroundColor('#fbfbf2');

    // Ground + ledges as static Arcade bodies built directly on rectangles.
    // (physics.add.existing(rect, true) is more reliable than adding a Shape to a
    // staticGroup, where a group body on a shape often needs refreshBody().)
    const solids: Phaser.GameObjects.GameObject[] = [];
    this.add.graphics().lineStyle(3, 0x1a1a1a, 1).lineBetween(0, z.ground, z.width, z.ground);
    const floor = this.add.rectangle(z.width / 2, z.ground + 30, z.width, 60, 0x000000, 0);
    this.physics.add.existing(floor, true);
    solids.push(floor);

    // A few geometric ledges so multi-jump has a purpose (route-c silhouettes).
    solids.push(this.addLedge(1180, 540, 180));
    solids.push(this.addLedge(2350, 500, 200));

    // Zone title.
    this.add.text(40, 40, z.title, {
      fontFamily: 'Comic Neue, cursive', fontSize: '22px', color: '#1a1a1a'
    }).setScrollFactor(0.4);

    // Walls = "writing on the wall" (sign backing + text).
    for (const w of z.walls) {
      this.add.image(w.x, w.y, TEX.SIGN).setOrigin(0, 0.5);
      this.add.text(w.x + 14, w.y, w.text, {
        fontFamily: 'Comic Neue, cursive', fontSize: '16px', color: '#1a1a1a',
        wordWrap: { width: 250 }
      }).setOrigin(0, 0.5);
    }

    // Real link(s): interactive text -> window.open. (Canonical SEO/a11y link
    // surface is the Read-mode HTML per spec; in-game we open in a new tab.)
    for (const l of z.links) {
      const t = this.add.text(l.x, l.y, l.label, {
        fontFamily: 'Comic Neue, cursive', fontSize: '18px', color: z.accent
      }).setOrigin(0.5).setInteractive({ useHandCursor: true });
      t.on('pointerdown', () => window.open(l.url, '_blank', 'noopener'));
    }

    // Coins = facts. Skip ones already collected (persistence).
    const coins = this.physics.add.staticGroup();
    for (const f of z.facts) {
      if (progress.hasFact(f.id)) continue;
      const coin = coins.create(f.x, f.y, TEX.COIN) as Physics.Arcade.Sprite;
      coin.setData('fact', f);
    }

    // The Homage egg at the right edge: two figures + a clickable "here ->".
    this.buildHomageEgg();

    // Player + colliders + camera follow.
    this.player = new Player(this, 120, z.ground - 80);
    this.physics.add.collider(this.player.sprite, solids);
    this.physics.add.overlap(this.player.sprite, coins, (_p, c) => {
      const coin = c as Physics.Arcade.Sprite;
      const fact = coin.getData('fact');
      coin.destroy();
      if (progress.collectFact(fact.id)) {
        this.game.events.emit(EVT.FACT, {
          id: fact.id, text: fact.text, collected: progress.factCount(), total: TOTAL_FACTS
        });
      }
    });
    this.cameras.main.startFollow(this.player.sprite, true, 0.1, 0.1);

    // Dev hook for the Playwright smoke test.
    if (import.meta.env.DEV) (window as any).__game = { progress, scene: this };
  }

  private addLedge(x: number, y: number, w: number): Phaser.GameObjects.Rectangle {
    this.add.graphics().lineStyle(3, 0x1a1a1a, 1).strokeRect(x - w / 2, y, w, 12);
    const r = this.add.rectangle(x, y + 6, w, 12, 0x000000, 0);
    this.physics.add.existing(r, true);   // static body sized to the rectangle
    return r;
  }

  private buildHomageEgg() {
    const egg = failsafeZone.eggs.find(e => e.id === 'homage')!;
    const z = failsafeZone;
    const GAP = 28;   // min-gap between elements (art-direction rule: 0.75×width, floor 24)

    // Two stick figures, separated by >= GAP (sprites are ~38px wide at 0.8 scale).
    this.add.image(egg.x - 98, z.ground - 32, TEX.PLAYER).setScale(0.8);
    this.add.image(egg.x - 32, z.ground - 32, TEX.PLAYER).setScale(0.8).setFlipX(true).setAlpha(0.6);

    // Dialogue as a vertical exchange, laid out width-aware so the bubbles can
    // never collide: the reply is placed off bubble 1's *measured* box, not a
    // fixed offset (the old bug pinned both bubbles to the same y -> overlap).
    const ask = speechBubble(this, egg.x - 30, z.ground - 150, "isn't this just a rip-off of that hoverboard comic?");
    const reply = speechBubble(this, 0, 0, 'yeah. got a link?');
    reply.setPosition(ask.x + 40, ask.y + ask.height + GAP);

    // "here ->" sits below the reply, clear of both bubbles and the figures.
    const link = this.add.text(reply.x + reply.width / 2, reply.y + reply.height + 14, egg.label, {
      fontFamily: 'Comic Neue, cursive', fontSize: '22px', color: '#e53e3e'
    }).setOrigin(0.5).setInteractive({ useHandCursor: true });
    link.on('pointerdown', () => {
      window.open(egg.url!, '_blank', 'noopener');
      if (progress.collectEgg(egg.id)) {
        this.game.events.emit(EVT.EGG, { id: egg.id, eggs: progress.eggCount() });
      }
    });
  }

  update(time: number) {
    this.player.update(time);
  }
}
