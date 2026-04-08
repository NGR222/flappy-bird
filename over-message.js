class GameOver {
  constructor(cvs, state, sprite) {
    this.cvs = cvs;
    this.ctx = cvs.getContext("2d");
    this.state = state;
    this.sprite = sprite;

    this.gameOver = {
      sX: 175,
      sY: 228,
      w: 225,
      h: 200,
      x: cvs.width / 2 - 225 / 2,
      y: 90,
    };
  }

  draw() {
    const { ctx, sprite, gameOver } = this;
    const { sX, sY, w, h, x, y } = gameOver;
    if (this.state.current == this.state.over) {
      ctx.drawImage(sprite, sX, sY, w, h, x, y, w, h);
    }
  }
}

export default GameOver;
