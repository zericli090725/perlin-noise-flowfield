/// Configuration
///////////////////
let particles = [];
let num = 7000;
let noiseScale = 0.01;
let freeze = false;
let name = "flowfield";
let noiseOffset = 0;
let backgroundColor = 255;
noise(30)
//////////////
/// Global
/////////////


function mouseReleased() {
  noiseSeed(millis());
}

function onScreen(v) {
  return v.x >= 0 && v.x < width && v.y >= 0 && v.y < height;
}

///////////
/// Sketch
///////////


function setup() {
  createCanvas(windowWidth, windowHeight);
  for (let i = 0; i < num; i++) {
    particles.push(createVector(random(width), random(height)));
  }
  colorMode(HSB, 255);
  strokeWeight(3);
  frameRate(50);
}

function draw() {
  background(backgroundColor, 10);
  for (let i = 0; i < num; i++) {
    noiseOffset += 1;
    let p = particles[i];
    let colorOffset = noise(p.x * noiseScale, p.y * noiseScale) * 105
    let n = noise(p.x * noiseScale, p.y * noiseScale);
    let hue = n * 255;
    stroke(colorOffset+hue, 255, 255, 150);
    point(p.x, p.y);
    let angle = TAU * n;
    p.x += cos(angle);
    p.y += sin(angle);
    if (!onScreen(p)) {
      p.x = random(width);
      p.y = random(height);
    }
  }
  if (frameCount % 400 == 0){
    noiseSeed(millis());
  }
  if (frameCount === 70 && freeze) {
    noLoop();
  }
}
