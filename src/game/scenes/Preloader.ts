import { Scene } from 'phaser';
import { generateKitTextures } from '../objects/kit';

export class Preloader extends Scene {
  constructor() { super('Preloader'); }

  create() {
    generateKitTextures(this);

    const go = () => this.scene.start('MenuScene');

    // Ensure Comic Neue is ready so DOM + canvas text render hand-lettered.
    const fonts = (document as any).fonts;
    if (fonts && fonts.load) {
      Promise.all([
        fonts.load('400 16px "Comic Neue"'),
        fonts.load('700 16px "Comic Neue"')
      ]).then(go).catch(go);
    } else {
      go();
    }
  }
}
