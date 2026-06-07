import { AUTO, Game, Scale } from 'phaser';
import { Preloader } from './scenes/Preloader';
import { MenuScene } from './scenes/MenuScene';
import { WorldScene } from './scenes/WorldScene';
import { UIScene } from './scenes/UIScene';

//  https://docs.phaser.io/api-documentation/typedef/types-core#gameconfig
const config: Phaser.Types.Core.GameConfig = {
    type: AUTO,
    parent: 'game-container',
    backgroundColor: '#fbfbf2',      // cream paper (route-c palette)
    scale: {
        mode: Scale.FIT,
        autoCenter: Scale.CENTER_BOTH,
        width: 1024,
        height: 768
    },
    physics: {
        default: 'arcade',
        arcade: { gravity: { x: 0, y: 900 }, debug: false }
    },
    dom: { createContainer: true },  // enables real <a>/HTML for the menu + HUD links
    scene: [Preloader, MenuScene, WorldScene, UIScene]
};

const StartGame = (parent: string) => new Game({ ...config, parent });

export default StartGame;
