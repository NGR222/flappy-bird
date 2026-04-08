import Background from './background.js'
import Foreground from './foreground.js'
import Bird from './bird.js'
import GetReady from './ready-message.js'
import GameOver from './over-message.js'
import ControlGame from './control-game.js'
import Score from './score.js'
import Pipes from './pipes.js'
import { gameState } from './game-state.js';

class Main {
  constructor() {
    this.cvs = document.getElementById("bird");
    this.ctx = this.cvs.getContext("2d");
    this.frames = 0;
    this.DEGREE = Math.PI / 180;
    this.sprite = new Image();
    this.sprite.src = "img/sprite.png";
    this.state = {
      current: 0,
      getReady: 0,
      game: 1,
      over: 2,
    };
    this.startBtn = {
      x: 120,
      y: 263,
      w: 83,
      h: 29,
    }
    this.bg = new Background(this.cvs, this.sprite);
    this.fg = new Foreground(this.cvs, this.sprite, this.state);
    this.bird = new Bird(this.cvs, this.sprite, this.state, this.fg, this.DEGREE);
    this.getReady = new GetReady(this.cvs, this.state, this.sprite);
    this.gameOver = new GameOver(this.cvs, this.state, this.sprite);
    this.score = new Score(this.cvs, this.state);
    this.pipes = new Pipes(this.cvs, this.sprite, this.state, this.bird, this.score, this.frames);
    this.controlGame = new ControlGame(this.bird, this.pipes, this.state, this.cvs, this.score, this.startBtn);
  }
}

const main = new Main();

function draw(){
    main.ctx.fillStyle = "#70c5ce";
    main.ctx.fillRect(0, 0, main.cvs.width, main.cvs.height);
    
    main.bg.draw();
    main.pipes.draw();
    main.fg.draw();
    main.bird.draw();
    main.getReady.draw();
    main.gameOver.draw();
    main.score.draw();
}

function update() {
    main.bird.update();
    main.fg.update();
    main.pipes.update();
}

function loop() {
  main.frames++;
  gameState.frames++;
  update();
  draw();
  requestAnimationFrame(loop);
}

loop();


export default Main;
