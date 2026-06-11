var express = require('express');
var socket = require('socket.io');

var app = express();
var server = app.listen(3000);
var io = socket(server);

app.use(express.json());
app.use(express.static('public'));

let currentMessage = { text: "" };

app.get('/message', (req, res) => res.json(currentMessage));

app.post('/message', (req, res) => {
  currentMessage.text = req.body.text || "";
  io.sockets.emit('update', currentMessage);
  res.json({ ok: true });
});

console.log("LED server running");