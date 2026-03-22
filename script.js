//canvas
let svg = document.getElementById("svg");
svg.setAttribute("width", 500);
svg.setAttribute("height", 500);
//dark skay
svg.appendChild(createRect(0, 0, 500, 500, 20, 20, 50));


//settings
const TWO_PI = 2 * Math.PI;
let angleOffest = -Math.PI / 2;
let counter = 0;



//background fireworks
function bigFireworks() {

  let newBigFirework = createCircle(null, null, null, 200, 50, null, 500, 500);
  svg.appendChild(newBigFirework);
  counter++;

  if (counter > 10) {
    counter = 0;
    svg.removeChildren();
  }
}

setInterval(bigFireworks, 1500);





//1h firework top left
//line fire works one
function lineFireworksOne() {
  let angle = angleOffest + TWO_PI / 14 * counter;
  for (let i = 0; i < 21; i++) {
    let x2 = 100 + Math.cos(angle) * 50;
    let y2 = 100 + Math.sin(angle) * 50;
    let newLine = createLine(100, 100, x2, y2, 2, 255, 10 * i, null)
    svg.appendChild(newLine);
  }
}

//let bloom
function moveLineFireworks() {
  counter++;
  lineFireworksOne();

}
setInterval(moveLineFireworks, 50);
//buff line
function lineFireworksOne2() {
  let angle = angleOffest + TWO_PI / 28 * counter;
  let x2 = 100 + Math.cos(angle) * 70;
  let y2 = 100 + Math.sin(angle) * 70;
  let newLine = createLine(100, 100, x2, y2, 2, 255, 200, null)
  svg.appendChild(newLine);
}
//let bloom
function moveLineFireworks2() {
  counter++;
  lineFireworksOne2();
}
setInterval(moveLineFireworks2, 10);

//circle inside
function circleFireworksForFirstLineFirwoks() {
  let angle = angleOffest + TWO_PI / 21 * counter;
  let line1 = createCircle(100 + Math.cos(angle) * 20, 100 + Math.sin(angle) * 20, null, 200, 180, null, 10, 10);
  svg.appendChild(line1);
  counter++;
}
setInterval(circleFireworksForFirstLineFirwoks, 40);
//ciecle2 bigger round
function circleFireworksForFirstLineFirwoks2() {
  let angle = angleOffest + TWO_PI / 21 * counter;
  let line2 = createCircle(100 + Math.cos(angle) * 60, 100 + Math.sin(angle) * 60, null, 200, 200, null, 30, 30);
  svg.appendChild(line2);
  counter++;
}
setInterval(circleFireworksForFirstLineFirwoks2, 200);
//circle3 bigger!
function circleFireworksForFirstLineFirwoks3() {
  let angle = angleOffest + TWO_PI / 21 * counter;
  let line3 = createCircle(100 + Math.cos(angle) * 80, 100 + Math.sin(angle) * 80, null, 255, 180, null, 40, 40);
  svg.appendChild(line3);
  counter++;
}
setInterval(circleFireworksForFirstLineFirwoks3, 50);











//second line fireworks right bottom
function lineFireworksTwo() {
  let angle = angleOffest + TWO_PI / 14 * counter;
  let x2 = 400 + Math.cos(angle) * 45;
  let y2 = 400 + Math.sin(angle) * 45;
  let newLineTwo = createLine(400, 400, x2, y2, 2, null, 255, 100)
  svg.appendChild(newLineTwo);
}
//bloom
let stepIntervalTwo = 50;
function moveSmallFireworksTwo() {
  counter++;
  lineFireworksTwo();
}
setInterval(moveSmallFireworksTwo, stepIntervalTwo);
//line buff
function lineFireworksTwo2() {
  let angle = angleOffest + TWO_PI / 28 * counter;
  let x2 = 400 + Math.cos(angle) * 55;
  let y2 = 400 + Math.sin(angle) * 55;
  let newLineTwo = createLine(400, 400, x2, y2, 2, null, 255, 100)
  svg.appendChild(newLineTwo);
}
//bloom

function moveSmallFireworksTwo2() {
  counter++;
  lineFireworksTwo2();
}
setInterval(moveSmallFireworksTwo2, 20);
//circle fireworks buff
function circleFireworksForSecondLineFirwoks() {
  let angle = angleOffest + TWO_PI / 17 * counter;
  let circle4 = createCircle(400 + Math.cos(angle) * 50, 400 + Math.sin(angle) * 50, null, 205, null, 180, 20, 20);
  svg.appendChild(circle4);
  counter++;
}
setInterval(circleFireworksForSecondLineFirwoks, 10);
//circle2
function circleFireworksForSecondLineFirwoks2() {
  let angle = angleOffest + TWO_PI / 17 * counter;
  let circle3 = createCircle(400 + Math.cos(angle) * 65, 400 + Math.sin(angle) * 65, null, 180, null, 180, 10, 10);
  svg.appendChild(circle3);
  counter++;
}
setInterval(circleFireworksForSecondLineFirwoks2, 10);
//circle3
function circleFireworksForSecondLineFirwoks3() {
  let angle = angleOffest + TWO_PI / 17 * counter;
  let circle5 = createCircle(400 + Math.cos(angle) * 10, 400 + Math.sin(angle) * 10, null, 180, null, 180, 10, 10);
  svg.appendChild(circle5);
  counter++;
}
setInterval(circleFireworksForSecondLineFirwoks3, 10);














//third linefireork_middle left_biggrest
function lineFireworksThree() {
  let angle = angleOffest + TWO_PI / 14 * counter;
  let x2 = 320 + Math.cos(angle) * 300;
  let y2 = 200 + Math.sin(angle) * 300;
  let newLineFireworksThree = createLine(320, 200, x2, y2, 2, 250, 100, null)
  svg.appendChild(newLineFireworksThree);
}
//bloom
function movelineSmallFireworksThree() {
  counter++;
  lineFireworksThree();
}
setInterval(movelineSmallFireworksThree, 100);


//third fire wors buff_roundFireworks_middle left_biggrest
function circleFireworksForThirdLineFirwoks() {
  let angle = angleOffest + TWO_PI / 17 * counter;
  let newLine2 = createCircle(320 + Math.cos(angle) * 100, 200 + Math.sin(angle) * 100, null, 255, null, 200, 50, 50);
  svg.appendChild(newLine2);
  counter++;
}
setInterval(circleFireworksForThirdLineFirwoks, 10);


//bigger
function circleFireworksForThirdLineFirwoks2() {
  let angle = angleOffest + TWO_PI / 17 * counter;
  let newLine3 = createCircle(320 + Math.cos(angle) * 50, 200 + Math.sin(angle) * 50, null, 230, null, 240, 50, 50);
  svg.appendChild(newLine3);
  counter++;
}
setInterval(circleFireworksForThirdLineFirwoks2, 60);
//bigger_round+1
function circleFireworksForThirdLineFirwoks3() {
  let angle = angleOffest + TWO_PI / 21 * counter;
  let newLine4 = createCircle(320 + Math.cos(angle) * 200, 200 + Math.sin(angle) * 200, null, 200, null, 255, 30, 30);
  svg.appendChild(newLine4);
  counter++;
}
setInterval(circleFireworksForThirdLineFirwoks3, 10);
//inside_circle
function circleFireworksForThirdLineFirwoks4() {
  let angle = angleOffest + TWO_PI / 21 * counter;
  let newLine5 = createCircle(320 + Math.cos(angle) * 10, 200 + Math.sin(angle) * 10, null, 255, null, 255, 10, 10);
  svg.appendChild(newLine5);
  counter++;
}
setInterval(circleFireworksForThirdLineFirwoks4, 10);





//Buff_linefirewoks_third_middle left_top
function lineFireworksThreeBuffLine() {
  let angle = angleOffest + TWO_PI / 21 * counter;
  let x2 = 320 + Math.cos(angle) * 150;
  let y2 = 200 + Math.sin(angle) * 150;
  let newLineFireworksThreeBuffLine = createLine(320, 200, x2, y2, 2, 255, null, 100)
  svg.appendChild(newLineFireworksThreeBuffLine);
}
//bloom
function movelineSmallFireworksThreeBuffLine() {
  counter++;
  lineFireworksThreeBuffLine();
}
setInterval(movelineSmallFireworksThreeBuffLine, 30);










//4th firework left buttom
function lineFireworksForthBuffLine() {
  let angle = angleOffest + TWO_PI / 21 * counter;
  let x2 = 160 + Math.cos(angle) * 170;
  let y2 = 340 + Math.sin(angle) * 170;
  let newLineFireworksForthBuffLine = createLine(160, 340, x2, y2, 2, 150, null, 255)
  svg.appendChild(newLineFireworksForthBuffLine);
}
//bloom
function movelineSmallFireworksForthBuffLine() {
  counter++;
  lineFireworksForthBuffLine();
}
setInterval(movelineSmallFireworksForthBuffLine, 10);


function circleFireworksForForthLineFirwoks() {
  let angle = angleOffest + TWO_PI / 17 * counter;
  let newCircle = createCircle(160 + Math.cos(angle) * 130, 340 + Math.sin(angle) * 130, null, 40, null, 200, 80, 80);

  svg.appendChild(newCircle);
  counter++;
}
setInterval(circleFireworksForForthLineFirwoks, 30);

//inside
function circleFireworksForForthLineFirwoks2() {
  let angle = angleOffest + TWO_PI / 17 * counter;
  let newCircle2 = createCircle(160 + Math.cos(angle) * 40, 340 + Math.sin(angle) * 40, null, 100, null, 200, 30, 30);

  svg.appendChild(newCircle2);
  counter++;
}
setInterval(circleFireworksForForthLineFirwoks2, 20);

//circle_biggest
function circleFireworksForForthLineFirwoks3() {
  let angle = angleOffest + TWO_PI / 17 * counter;
  let newCircle3 = createCircle(160 + Math.cos(angle) * 60, 340 + Math.sin(angle) * 60, null, 100, 255, 200, 30, 30);

  svg.appendChild(newCircle3);
  counter++;
}
setInterval(circleFireworksForForthLineFirwoks3, 20);


//circle_biggest
function circleFireworksForForthLineFirwoks4() {
  let angle = angleOffest + TWO_PI / 17 * counter;
  let newCircle4 = createCircle(160 + Math.cos(angle) * 160, 340 + Math.sin(angle) * 160, null, 100, 255, 200, 20, 20);

  svg.appendChild(newCircle4);
  counter++;
}
setInterval(circleFireworksForForthLineFirwoks4, 20);