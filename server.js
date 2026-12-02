const http = require('http');
const { WebSocketServer } = require('ws');

const PORT = process.env.PORT || 3000;
const MAX_PLAYERS = 2;
const MAX_MSGS_PER_SEC = 90;
const MAX_PRESENCE_KEYS = 40;

const rooms = new Map();
let nextId = 1;

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end('BLOCK FIRE server ok · salas: ' + rooms.size);
});

const wss = new WebSocketServer({ server, maxPayload: 8 * 1024, perMessageDeflate: false });

const send = (ws, o) => { if (ws.re
