class Bird {
  constructor(cvs, sprite, state, fg, DEGREE) {
    this.cvs = cvs;
    this.ctx = cvs.getContext("2d");
    this.sprite = sprite;
    this.state = state;
    this.fg = fg;  
    this.DEGREE = DEGREE;

    this.bird = {
      animation: [
        { sX: 276, sY: 112 },
        { sX: 276, sY: 139 },
        { sX: 276, sY: 164 },
        { sX: 276, sY: 139 },
      ],
      x: 50,
      y: 150,
      w: 34,
      h: 26,

      radius: 12,

      frame: 0,

      gravity: 0.25,
      jump: 4.6,
      speed: 0,
      rotation: 0,
    };
  }

  draw() {
    const { ctx, sprite, bird } = this;
    const { sX, sY } = bird.animation[bird.frame];
    ctx.save();
    ctx.translate(bird.x, bird.y);
    ctx.rotate(bird.rotation);
    ctx.drawImage(
      sprite,
      sX,
      sY,
      bird.w,
      bird.h,
      -bird.w / 2,
      -bird.h / 2,
      bird.w,
      bird.h,
    );
    ctx.restore();
  }

  flap() {
    this.bird.speed = -this.bird.jump;
  }

  // update() {
  //   this.bird.period = this.state.current == this.state.getReady ? 10 : 5;
  //   this.bird.frame += this.frames % this.bird.period == 0 ? 1 : 0;
  //   this.bird.frame = this.bird.frame % this.bird.animation.length;

  //   if (this.state.current == this.state.getReady) {
  //     this.bird.y = 150;
  //     this.bird.rotation = 0 * this.DEGREE;
  //   } else {
  //     this.bird.speed += this.bird.gravity;
  //     this.bird.y += this.bird.speed;
  //     if (this.bird.y + this.bird.h / 2 >= this.cvs.height - this.fg.h) {
  //       this.bird.y = this.cvs.height - this.fg.h - this.bird.h / 2;
  //       if (this.state.current == this.state.game) {
  //         this.state.current = this.state.over;
  //         DIE.play();
  //       }
  //     }

  //     if (this.bird.speed >= this.bird.jump) {
  //       this.bird.rotation = 90 * this.DEGREE;
  //       this.bird.frame = 1; 
  //     } else {
  //       this.bird.rotation = -25 * this.DEGREE;
  //     }
  //   }
  // }

  update() {
    const period = this.state.current == this.state.getReady ? 10 : 5;
    this.bird.frame += this.frames % period == 0 ? 1 : 0;
    this.bird.frame = this.bird.frame % this.bird.animation.length;

    if (this.state.current == this.state.getReady) {
      this.bird.y = 150;
      this.bird.rotation = 0 * this.DEGREE;
    } else {
      this.bird.speed += this.bird.gravity;
      this.bird.y += this.bird.speed;
      if (this.bird.y + this.bird.h / 2 >= this.cvs.height - this.fg.h) {
        this.bird.y = this.cvs.height - this.fg.h - this.bird.h / 2;
        if (this.state.current == this.state.game) {
          this.state.current = this.state.over;
        }
      }

      if (this.bird.speed >= this.bird.jump) {
        this.bird.rotation = 90 * this.DEGREE;
        this.bird.frame = 1; 
      } else {
        this.bird.rotation = -25 * this.DEGREE;
      }
    }
}

  speedReset() {
    this.bird.speed = 0;
  }
}

export default Bird;
