var canvas = document.querySelector("canvas");

function canvasResize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

window.addEventListener("resize", () => {
  canvasResize();
  init();
});

var c = canvas.getContext("2d");

canvasResize();
c.beginPath();
c.moveTo(300, 300);
c.lineTo(500, 300);
c.strokeStyle = "black";
c.stroke();

function Line(x, y, width, height, dx, dy) {
  this.x = x;
  this.y = y;
  this.width = width;
  this.height = height;
  this.dx = dx;
  this.dy = dy;

  this.draw = () => {
    c.beginPath();
    for (var i = this.y; i < this.y + this.height; i++) {
      c.moveTo(this.x, i);
      c.lineTo(this.x + this.width, i);
      c.strokeStyle = `rgba(0,0,0,0.1)`;
      c.shadowColor = `rgba(0,0,0,0.001)`;
      c.shadowOffsetY = 10;
      c.shadowBlur = 20;
      c.stroke();
    }
  };

  this.update = () => {
    if (this.x > innerWidth) {
      this.x = 0 - this.width;
    }

    this.x += 2 * dx;

    this.draw();
  };
}
const createLines = (number) => {
  var linesArr = [];
  for (var i = 0; i < number; i++) {
    linesArr.push(
      new Line(
        Math.random() * innerWidth,
        Math.random() * innerHeight,
        Math.random() * 200 + 100,
        20,
        (Math.random() % 0.2) + 0.2,
      ),
    );
  }
  return linesArr;
};

var lines = createLines(20);

function animate() {
  requestAnimationFrame(animate);
  c.clearRect(0, 0, innerWidth, innerHeight);
  for (var i = 0; i < lines.length; i++) {
    lines[i].update();
  }
}
animate();
