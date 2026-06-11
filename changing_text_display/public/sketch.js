let nameInput;

function setup() {
  createCanvas(720, 400);
  background(255);

  socket = io();

  nameInput = createInput();
  nameInput.position(35, 125);

  submitBtn = createButton('Send to grid');
  submitBtn.position(35, 155);
  submitBtn.mousePressed(sendMessage);
}

function sendMessage() {
  const msg = nameInput.value();
  if (!msg) return;
  fetch('/message', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text: msg })
  }).then(() => nameInput.value(''));
}

function draw() {
  describe(
    'A form with "Welcome to my test site" for a header, a text input with the label "What would you like to share with the class?"'
  );

  textSize(25);
  text('Welcome to my test site!', 25, 50);

  textSize(20);
  text(`What would you like to share with the class?`, 25, 100);
}