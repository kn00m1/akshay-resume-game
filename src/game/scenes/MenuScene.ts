import { Scene } from 'phaser';

export class MenuScene extends Scene {
  constructor() { super('MenuScene'); }

  create() {
    const { width, height } = this.scale;

    this.add.text(width / 2, height * 0.26, 'Akshay Rawat', {
      fontFamily: 'Comic Neue, cursive', fontSize: '52px', color: '#1a1a1a'
    }).setOrigin(0.5);
    this.add.text(width / 2, height * 0.26 + 46, 'AI / Agent Engineer', {
      fontFamily: 'Comic Neue, cursive', fontSize: '22px', color: '#5b5b54'
    }).setOrigin(0.5);
    this.add.text(width / 2, height * 0.40, 'So… how do you want to do this?', {
      fontFamily: 'Comic Neue, cursive', fontSize: '20px', color: '#1a1a1a'
    }).setOrigin(0.5);

    const html = `
      <div class="phaser-dom" style="display:flex;gap:18px;align-items:stretch;">
        <a id="m-read" href="/resume/Akshay_Rawat_Resume.html" target="_blank" rel="noopener"
           style="${cardCss('#1a1a1a')}">📄<br>Read it<br><small style="color:#5b5b54">one page</small></a>
        <a id="m-dl" href="/resume/Akshay_Rawat_Resume.pdf" download
           style="${cardCss('#1a1a1a')}">⬇️<br>Download it<br><small style="color:#5b5b54">ATS PDF</small></a>
        <button id="m-play" style="${cardCss('#e53e3e', true)}">🎮<br>Play it<br><small style="color:#fff">find it all</small></button>
      </div>`;

    const dom = this.add.dom(width / 2, height * 0.62).createFromHTML(html);
    const playBtn = dom.getChildByID('m-play') as HTMLButtonElement;
    playBtn.addEventListener('click', () => this.startGame());

    // Keyboard: Enter/Space launches Play (the emphasized option).
    this.input.keyboard?.once('keydown-ENTER', () => this.startGame());
    this.input.keyboard?.once('keydown-SPACE', () => this.startGame());
  }

  private startGame() {
    this.scene.start('WorldScene');
    this.scene.launch('UIScene');   // HUD overlay runs in parallel
  }
}

function cardCss(border: string, filled = false): string {
  return [
    'display:flex','flex-direction:column','justify-content:center','align-items:center',
    'width:150px','height:120px','border-radius:14px',`border:2px solid ${border}`,
    `background:${filled ? '#e53e3e' : '#fff'}`, `color:${filled ? '#fff' : '#1a1a1a'}`,
    'font-family:Comic Neue, cursive','font-size:18px','text-align:center','cursor:pointer',
    'text-decoration:none',`box-shadow:3px 3px 0 ${border}`
  ].join(';');
}
