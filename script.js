// Name any p5.js functions we use in `global` so Glitch can recognize them.
/* global
 *    HSB, background, color, colorMode, createCanvas, ellipse, fill, height, line, mouseX,
 *    mouseY, noStroke, stroke, text, width
 *    sat, bright, color2Hue
 */

// We'll use variables for most of our colors in this code-along.
let backgroundColor, color1, color2, color3;

function setup() {
  // Canvas & color settings
  createCanvas(400, 400);
  colorMode(HSB, 360, 100, 100); // Look this up in the reference if you're curious about what it does! :)
  noStroke();

  // When used with three arguments, the function takes, in this order:
  // HUE - 0 to 360 degrees on a color wheel - 0 is red, 120 is green and 240
  //       is blue.
  // SATURATION - 0 is no color (greyscale), and 100 is as bold as possible.
  // BRIGHTNESS - 0 is no light (black), and 100 is as bright as possible.
  sat = 50;
  bright = 100;
  color2Hue = 120;
  color1 = color(0, sat, bright);
  color2 = color(color2Hue, sat, bright);
  
  // When used with only one argument, the color mode is greyscale.
  // 0 is black and 100 is white.
  color3 = color(20);
  backgroundColor = color(80);
}

function draw() {
  background(backgroundColor);
  
  // Hey lets' color them for night mode
  if (mouseX > 200) {
    nightMode();
  } else {  // Let's color them for day mode
    dayMode();
  }
  
  // Call our very custom function
  drawCenterLine();

  // Draw the red circle
  fill(color1);
  ellipse(100, 200, 50);
  
  // Draw the blue circle
  fill(color2);
  ellipse(300, 200, 50);

  // Draw grey circle and the text "Flip the switch"
  fill(color3);
  ellipse(mouseX, mouseY, 50);
  text("Flip the switch", 20, 20);
}


// This is our very own custom function!
function drawCenterLine() {
  // This function will turn stroke on, draw the line, and then turn stroke
  // back off.
  // Remember a line segment in p5.js has four arguments: x1, y1, x2, y2
  stroke(color3);
  line(200, 0, 200, 400);
  noStroke();
}

function nightMode() {
  backgroundColor = color(20);
  color1 = color(color2Hue, sat, bright);
  color2 = color(0, sat, bright);
  color3 = color(100);
}

function dayMode() {
  backgroundColor = color(100);
  color1 = color(0, sat, bright);
  color2 = color(color2Hue, sat, bright);
  color3 = color(20);
}