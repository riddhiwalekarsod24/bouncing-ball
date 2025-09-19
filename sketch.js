// Create global variables for ball position, ball properties
let x, y;      // ball position
let dx, dy;    // ball velocity
let r = 30;    // ball radius

function setup() {
  createCanvas(600, 400);

  // set up everything that doesn't change
  x = width / 2;
  y = height / 2;
  dx = 3;
  dy = 2;
  // "dip a brush" into color once // the color will remain the sa unless I change it again

fill(" pink");
}

function draw() {
  background('black');

  // create a ball on a screen
  ellipse(x, y, r * 2, r * 2);

  // move a ball continuously until it reaches the boundary of a screen
  x += dx;
  y += dy;

  // when the ball reaches the boundary, reverse the movement
  if (x - r <= 0 || x + r >= width) {
    dx *= -1;
  }
  if (y - r <= 0 || y + r >= height) {
    dy *= -1;
  
  }
}