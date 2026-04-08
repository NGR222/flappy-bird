class GetReady {
  constructor(cvs, state, sprite) {
    this.cvs = cvs;
    this.ctx = cvs.getContext("2d");
    this.state = state;
    this.sprite = sprite;

    this.getReady = {
      sX: 0,
      sY: 228,
      w : 173,
      h : 152,
      x : cvs.width/2 - 173/2,
      y : 80,
    };
  }

  draw() {
      const { ctx, sprite, getReady } = this;
      const { sX, sY, w, h, x, y } = getReady;
      if (this.state.current == this.state.getReady) {
        ctx.drawImage(sprite, sX, sY, w, h, x, y, w, h);
      }
    }
};

export default GetReady;