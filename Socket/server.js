const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const path = require("path");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

const PORT = process.env.PORT || 3000;

// Serve static files from public folder
app.use(express.static(path.join(__dirname, "public")));

// Main route
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// Socket.IO real-time events
io.on("connection", (socket) => {
  console.log("A user connected:", socket.id);

  socket.emit("welcomeMessage", "You are connected to the real-time student support chat.");
  socket.broadcast.emit("userJoined", "A new student has joined the chat.");

  socket.on("studentMessage", (data) => {
    const messageData = {
      username: data.username || "Anonymous Student",
      message: data.message,
      time: new Date().toLocaleTimeString()
    };

    io.emit("studentMessage", messageData);
  });

  socket.on("typing", (username) => {
    socket.broadcast.emit("typing", `${username || "Anonymous Student"} is typing...`);
  });

  socket.on("disconnect", () => {
    console.log("A user disconnected:", socket.id);
    io.emit("userLeft", "A student has left the chat.");
  });
});

server.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
