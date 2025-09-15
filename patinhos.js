let targets = [];
let score = 0;
let phase = 1;
let gameOver = false;

function setup() {
  createCanvas(800, 400);
  resetPhase();
}

function draw() {
  background(135, 206, 250); // céu azul

  // Exibir placar
  fill(0);
  textSize(20);
  textAlign(LEFT, TOP);
  text("Pontos: " + score, 10, 10);
  text("Fase: " + phase, 10, 40);

  if (gameOver) {
    textAlign(CENTER, CENTER);
    textSize(48);
    fill(255, 0, 0);
    text("🎉 PARABÉNS! 🎉", width / 2, height / 2);
    noLoop();
    return;
  }

  // Atualizar e desenhar alvos
  for (let t of targets) {
    t.move();
    t.show();
  }
}

function mousePressed() {
  for (let t of targets) {
    if (t.isHit(mouseX, mouseY)) {
      score++;
      // Reposiciona alvo
      t.reset();
      checkProgress();
    }
  }
}

function checkProgress() {
  if (phase === 1 && score >= 5) {
    phase = 2;
    resetPhase();
  } else if (phase === 2 && score >= 10) {
    gameOver = true;
  }
}

function resetPhase() {
  targets = [];
  let speed = (phase === 1) ? 2 : 2.6; // 30% mais rápido na fase 2
  for (let i = 0; i < 5; i++) {
    targets.push(new Target(speed));
  }
}

class Target {
  constructor(speed) {
    this.speed = speed;
    this.reset();
  }

  reset() {
    this.x = random(width);
    this.y = random(100, height - 50);
    this.size = 40;
  }

  move() {
    this.x += this.speed;
    if (this.x > width + this.size) {
      this.x = -this.size;
      this.y = random(100, height - 50);
    }
  }

  show() {
    // Corpo do patinho
    fill(255, 255, 0);
    ellipse(this.x, this.y, this.size, this.size * 0.8);

    // Cabeça
    ellipse(this.x + this.size * 0.6, this.y - this.size * 0.2, this.size * 0.5);

    // Bico
    fill(255, 165, 0);
    triangle(
      this.x + this.size * 0.8, this.y - this.size * 0.2,
      this.x + this.size * 1.1, this.y - this.size * 0.1,
      this.x + this.size * 0.8, this.y
    );
  }

  isHit(mx, my) {
    let d = dist(mx, my, this.x, this.y);
    return d < this.size / 2;
  }
}
