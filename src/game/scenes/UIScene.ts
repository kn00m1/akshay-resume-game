import { Scene } from 'phaser';
import { TOTAL_FACTS } from '../../content/zones';
import { progress } from '../../state/progress';
import { milestoneFor } from '../../state/milestones';
import { EVT } from '../events';

export class UIScene extends Scene {
  private meter!: Phaser.GameObjects.Text;
  private eggs!: Phaser.GameObjects.Text;

  constructor() { super({ key: 'UIScene', active: false }); }

  create() {
    const { width } = this.scale;

    this.meter = this.add.text(20, 18, this.meterText(), {
      fontFamily: 'Comic Neue, cursive', fontSize: '20px', color: '#1a1a1a',
      backgroundColor: '#fbfbf2', padding: { x: 10, y: 6 }
    });
    this.eggs = this.add.text(20, 54, this.eggText(), {
      fontFamily: 'Comic Neue, cursive', fontSize: '16px', color: '#5b5b54'
    });

    // Real, accessible skip-to-résumé link (DOM, screen-space).
    this.add.dom(width - 110, 30).createFromHTML(
      `<a class="phaser-dom" href="/resume/Akshay_Rawat_Resume.html" target="_blank" rel="noopener"
          style="font-family:Comic Neue,cursive;font-size:16px;color:#2a9d8f;text-decoration:underline;">
        📄 just read it
      </a>`
    );

    this.game.events.on(EVT.FACT, this.onFact, this);
    this.game.events.on(EVT.EGG, this.onEgg, this);
    this.events.once('shutdown', () => {
      this.game.events.off(EVT.FACT, this.onFact, this);
      this.game.events.off(EVT.EGG, this.onEgg, this);
    });
  }

  private meterText() { return `Résumé discovered: ${progress.factCount()}/${TOTAL_FACTS} facts`; }
  private eggText()   { return `🥚 secrets: ${progress.eggCount()}`; }

  private onFact(p: { text: string; collected: number; total: number }) {
    this.meter.setText(this.meterText());
    this.flash(p.text, '#1a1a1a');
    const milestone = milestoneFor(p.collected, p.total);
    if (milestone) this.time.delayedCall(900, () => this.flash(milestone, '#e53e3e'));
  }

  private onEgg() {
    this.eggs.setText(this.eggText());
    this.flash('🥚 you found a secret', '#e53e3e');
  }

  // Brief toast near the top-center.
  private flash(text: string, color: string) {
    const { width } = this.scale;
    const t = this.add.text(width / 2, 90, text, {
      fontFamily: 'Comic Neue, cursive', fontSize: '20px', color,
      backgroundColor: '#ffffff', padding: { x: 12, y: 8 },
      wordWrap: { width: width * 0.7 }, align: 'center'
    }).setOrigin(0.5).setAlpha(0);
    this.tweens.add({ targets: t, alpha: 1, duration: 150, yoyo: true, hold: 1400,
      onComplete: () => t.destroy() });
  }
}
