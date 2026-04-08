class Background {
  constructor(cvs, sprite) {
    this.cvs = cvs;
    this.ctx = cvs.getContext("2d");
    this.sprite = sprite;

    this.bg = {
      sX: 0,
      sY: 0,
      w: 275,
      h: 226,
      x: 0,
      y: cvs.height - 226,
    };
  }

  draw() {
    const { ctx, sprite, bg } = this;
    const { sX, sY, w, h, x, y } = bg;

    ctx.drawImage(sprite, sX, sY, w, h, x, y, w, h);
    ctx.drawImage(sprite, sX, sY, w, h, x + w, y, w, h);
  }
}

export default Background;
