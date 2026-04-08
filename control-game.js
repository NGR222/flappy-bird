class ControlGame {
  constructor(bird, pipes, state, cvs, score, startBtn) {
    this.bird = bird;
    this.pipes = pipes;
    this.state = state;
    this.cvs = cvs;
    this.score = score;
    this.startBtn = startBtn;

    this.cvs.addEventListener("click", (evt) => {
      switch (this.state.current) {
        case this.state.getReady:
          this.state.current = this.state.game;
          break;
        case this.state.game:
          this.bird.flap();
          break;
        case this.state.over:
          let rect = this.cvs.getBoundingClientRect();
          let clickX = evt.clientX - rect.left;
          let clickY = evt.clientY - rect.top;

          if (clickX >= this.startBtn.x && clickX <= this.startBtn.x + this.startBtn.w && clickY >= this.startBtn.y && clickY <= this.startBtn.y + this.startBtn.h) {
            this.pipes.reset();
            this.bird.speedReset();
            this.score.reset();
            this.state.current = this.state.getReady;
          }
        }
      });
    }
}

export default ControlGame;