class Score {
  constructor(cvs, state) {
    this.cvs = cvs;
    this.ctx = cvs.getContext("2d");
    this.state = state;
    this.value = 0;
    this.best = parseInt(localStorage.getItem("best")) || 0;
  }

  draw() {
    const {cvs, ctx, state, value, best } = this;
    ctx.fillStyle = "#FFF";
    ctx.strokeStyle = "#000";

    if (state.current == state.game) {
      ctx.lineWidth = 2;
      ctx.font = "35px Teko";
      ctx.fillText(value, cvs.width / 2, 50);
      ctx.strokeText(value, cvs.width / 2, 50);
    } else if (state.current == state.over) {
      ctx.font = "25px Teko";
      ctx.fillText(value, 225, 186);
      ctx.strokeText(value, 225, 186);
      ctx.fillText(best, 225, 228);
      ctx.strokeText(best, 225, 228);
    }
  }

  reset() {
    this.value = 0;
  }
}

export default Score;