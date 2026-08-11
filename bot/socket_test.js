const { Server } = require("socket.io");
const { io: Client } = require("socket.io-client");

const PORT = 4000;
const io = new Server(PORT);
console.log(`[SERVER] Local WebSocket server running on port ${PORT}`);

let matchCount = 1;
let activeTimeout = null;

// Local Mock Server Logic
io.on("connection", (socket) => {
  console.log(`[SERVER] Client connected: ${socket.id}`);

  socket.on("send_message", (data) => {
    console.log(`[SERVER] Received message from client: "${data.text}"`);
    
    // Dynamic delay calculation (4 to 7 seconds)
    const delayMs = Math.floor(Math.random() * (7000 - 4000 + 1)) + 4000;
    console.log(`[SERVER] Triggering auto-skip timer: ${(delayMs/1000).toFixed(1)}s`);

    if (activeTimeout) clearTimeout(activeTimeout);

    activeTimeout = setTimeout(() => {
      console.log(`[SERVER] Timer elapsed. Sending 'skip_match' event to client.`);
      socket.emit("skip_match", { nextMatchId: `SESSION_00${++matchCount}` });
    }, delayMs);
  });
});

// Local Client Logic
const client = Client(`http://localhost:${PORT}`);

client.on("connect", () => {
  console.log(`[CLIENT] Connected to local server as ${client.id}`);
  console.log(`[CLIENT] Sending test chat message...`);
  client.emit("send_message", { text: "Hello! Testing WebSocket auto-skip flow." });
});

client.on("skip_match", (data) => {
  console.log(`[CLIENT] Received 'skip_match'! Transitioning to ${data.nextMatchId}...`);
  
  if (matchCount <= 4) {
    console.log(`[CLIENT] Sending message for ${data.nextMatchId}...`);
    client.emit("send_message", { text: `Hello from ${data.nextMatchId}` });
  } else {
    console.log(`[TEST COMPLETE] Socket.io event loop completed 4 full sessions successfully.`);
    client.disconnect();
    io.close();
    process.exit(0);
  }
});
