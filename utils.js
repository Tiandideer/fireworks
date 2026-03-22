// A function to create a colour string from 3 inputs
function makeSimpleRGB(inputRed, inputGreen, inputBlue) {
  return `rgb(${inputRed}, ${inputGreen}, ${inputBlue})`;
}

// A function to create a random rounded value
function randomRoundedValue(maxValue) {
  return Math.round(Math.random() * maxValue);
}

// A function to create a random colour
function makeRGB(redInputValue, greenInputValue, blueInputValue) {
  // Let's check if there are values assigned to the input and
  // if not we will give them defaults. The default values will be random ints between 0 and 255
  let redOuputValue = redInputValue ?? randomRoundedValue(255);
  let greenOutputValue = greenInputValue ?? randomRoundedValue(255);
  let blueOutputValue = blueInputValue ?? randomRoundedValue(255);
  // Now let's make a string out of the output values
  return `rgb(${redOuputValue}, ${greenOutputValue}, ${blueOutputValue})`;
}

// A function to create a rectangle with some default values
function createRect(inputXPos, inputYPos, inputWidth, inputHeight, inputR, inputG, inputB, maxWidth = 600, maxHeight = 800) {
  let outputXPos = inputXPos ?? randomRoundedValue(maxWidth);
  let outputYPos = inputYPos ?? randomRoundedValue(maxHeight);
  let outputWidth = inputWidth ?? randomRoundedValue(maxWidth);
  let outputHeight = inputHeight ?? randomRoundedValue(maxHeight);
  let outputColour = makeRGB(inputR, inputG, inputB);

  let newRectangle = document.createElementNS("http://www.w3.org/2000/svg", "rect");
  newRectangle.setAttribute("x", outputXPos);
  newRectangle.setAttribute("y", outputYPos);
  newRectangle.setAttribute("width", outputWidth);
  newRectangle.setAttribute("height", outputHeight);
  newRectangle.setAttribute("fill", outputColour);

  return newRectangle;
}

// A function to create a circle with some default values
function createCircle(inputXPos, inputYPos, inputRadius, inputR, inputG, inputB, maxWidth = 600, maxHeight = 800) {
  let outputXPos = inputXPos ?? randomRoundedValue(maxWidth);
  let outputYPos = inputYPos ?? randomRoundedValue(maxHeight);
  let outputRadius = inputRadius ?? randomRoundedValue(maxHeight / 2);
  let outputColour = makeRGB(inputR, inputG, inputB);

  let newCircle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
  newCircle.setAttribute("cx", outputXPos);
  newCircle.setAttribute("cy", outputYPos);
  newCircle.setAttribute("r", outputRadius);
  newCircle.setAttribute("fill", outputColour);

  return newCircle;
}

// A function to create an ellipse with some default values
function createEllipse(inputXPos, inputYPos, inputXRadius, inputYRadius, inputR, inputG, inputB, maxWidth = 600, maxHeight = 800) {
  let outputXPos = inputXPos ?? randomRoundedValue(maxWidth);
  let outputYPos = inputYPos ?? randomRoundedValue(maxHeight);
  let outputXRadius = inputXRadius ?? randomRoundedValue(maxWidth / 2);
  let outputYRadius = inputYRadius ?? randomRoundedValue(maxHeight / 2);
  let outputColour = makeRGB(inputR, inputG, inputB);

  let newEllipse = document.createElementNS("http://www.w3.org/2000/svg", "ellipse");
  newEllipse.setAttribute("cx", outputXPos);
  newEllipse.setAttribute("cy", outputYPos);
  newEllipse.setAttribute("rx", outputXRadius);
  newEllipse.setAttribute("ry", outputYRadius);
  newEllipse.setAttribute("fill", outputColour);

  return newEllipse;
}

// A function to create a line with some default values  
function createLine(inputX1Pos, inputY1Pos, inputX2Pos, inputY2Pos, inputStrokeWidth, inputR, inputG, inputB, maxWidth = 600, maxHeight = 800) {
  let outputX1Pos = inputX1Pos ?? randomRoundedValue(maxWidth);
  let outputY1Pos = inputY1Pos ?? randomRoundedValue(maxHeight);
  let outputX2Pos = inputX2Pos ?? randomRoundedValue(maxWidth);
  let outputY2Pos = inputY2Pos ?? randomRoundedValue(maxHeight);
  let outputStrokeWidth = inputStrokeWidth ?? randomRoundedValue(5);
  let outputColour = makeRGB(inputR, inputG, inputB);

  let newLine = document.createElementNS("http://www.w3.org/2000/svg", "line");
  newLine.setAttribute("x1", outputX1Pos);
  newLine.setAttribute("y1", outputY1Pos);
  newLine.setAttribute("x2", outputX2Pos);
  newLine.setAttribute("y2", outputY2Pos);
  newLine.setAttribute("stroke-width", outputStrokeWidth);
  newLine.setAttribute("stroke", outputColour);

  return newLine;
}

// A function to create a rounded rectangle with some default values
function createRoundedRect(inputXPos, inputYPos, inputWidth, inputHeight, inputRoundedness, inputR, inputG, inputB, maxWidth = 600, maxHeight = 800) {
  let outputXPos = inputXPos ?? randomRoundedValue(maxWidth);
  let outputYPos = inputYPos ?? randomRoundedValue(maxHeight);
  let outputWidth = inputWidth ?? randomRoundedValue(maxWidth);
  let outputHeight = inputHeight ?? randomRoundedValue(maxHeight);
  let outputRoundedness = inputRoundedness ?? randomRoundedValue(20);
  let outputColour = makeRGB(inputR, inputG, inputB);

  let newRoundedRect = document.createElementNS("http://www.w3.org/2000/svg", "rect");
  newRoundedRect.setAttribute("x", outputXPos);
  newRoundedRect.setAttribute("y", outputYPos);
  newRoundedRect.setAttribute("width", outputWidth);
  newRoundedRect.setAttribute("height", outputHeight);
  newRoundedRect.setAttribute("rx", outputRoundedness);
  newRoundedRect.setAttribute("ry", outputRoundedness);
  newRoundedRect.setAttribute("fill", outputColour);

  return newRoundedRect;
}