import { gameState } from './game-state.js';

class Pipes {
  constructor(cvs, sprite, state, bird, score, frames) {
    this.cvs = cvs;
    this.ctx = cvs.getContext("2d");
    this.sprite = sprite;
    this.state = state;
    this.bird = bird;
    this.score = score;
    // this.frames = frames;

    this.pipes = {
      position: [],

      top: {
        sX: 553,
        sY: 0,
      },
      bottom: {
        sX: 502,
        sY: 0,
      },

      w: 53,
      h: 400,
      gap: 85,
      maxYPos: -150,
      dx: 2,
    };
  }

  reset() {
    this.pipes.position = [];
  }

  draw() {
    const { ctx, sprite, pipes } = this;
    const { top, bottom, w, h, position } = pipes;

    for (let i = 0; i < position.length; i++) {
      let p = position[i];
      let topYPos = p.y;
      let bottomYPos = p.y + h + pipes.gap;
      // top pipe
      ctx.drawImage(sprite, top.sX, top.sY, w, h, p.x, topYPos, w, h);
      // bottom pipe
      ctx.drawImage(sprite, bottom.sX, bottom.sY, w, h, p.x, bottomYPos, w, h);
    }
  }

  update() {
  if (this.state.current !== this.state.game) return;

  if (gameState.frames % 100 === 0) {
    this.pipes.position.push({
      x: this.cvs.width,
      y: this.pipes.maxYPos * (Math.random() + 1),
    });
  }

  for (let i = this.pipes.position.length - 1; i >= 0; i--) {
    let p = this.pipes.position[i];
    let bottomPipeYPos = p.y + this.pipes.h + this.pipes.gap;
    
    
    if (
      this.bird.bird.x + this.bird.bird.radius > p.x &&
      this.bird.bird.x - this.bird.bird.radius < p.x + this.pipes.w &&
      this.bird.bird.y + this.bird.bird.radius > p.y &&
      this.bird.bird.y - this.bird.bird.radius < p.y + this.pipes.h
    ) {
      this.state.current = this.state.over;
      return;
    } 

    if (
      this.bird.bird.x + this.bird.bird.radius > p.x &&
      this.bird.bird.x - this.bird.bird.radius < p.x + this.pipes.w &&
      this.bird.bird.y + this.bird.bird.radius > bottomPipeYPos &&
      this.bird.bird.y - this.bird.bird.radius < bottomPipeYPos + this.pipes.h
    ) {
      this.state.current = this.state.over;
      return;
    }

    p.x -= this.pipes.dx;

    if (p.x + this.pipes.w <= 0) {
      this.pipes.position.splice(i, 1);
      this.score.value += 1;
      this.score.best = Math.max(this.score.value, this.score.best);
      localStorage.setItem("best", this.score.best);
    }
  }
}

}

export default Pipes;