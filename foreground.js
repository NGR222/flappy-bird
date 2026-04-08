class Foreground {
  constructor(cvs, sprite, state) {
    this.cvs = cvs;
    this.ctx = cvs.getContext("2d");
    this.sprite = sprite;
    this.state = state;

    this.fg = {
      sX: 276,
      sY: 0,
      w: 224,
      h: 112,
      x: 0,
      y: cvs.height - 112,

      dx: 2,
    };
  }

  draw () {
      const { ctx, sprite, fg } = this;
      const { sX, sY, w, h, x, y } = fg;
      ctx.drawImage(sprite, sX, sY, w, h, x, y, w, h);
      ctx.drawImage(sprite, sX, sY, w, h, x + w, y, w, h);
    }

    update() {
    if (this.state.current == this.state.game) {
      this.fg.x = (this.fg.x - this.fg.dx) % (this.fg.w / 2);
    }
  }
}

export default Foreground;
