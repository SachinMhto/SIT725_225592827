const socket = io();

const usernameInput = document.getElementById("username");
const messageInput = document.getElementById("messageInput");
const sendBtn = document.getElementById("sendBtn");
const chatBox = document.getElementById("chatBox");
const typingStatus = document.getElementById("typingStatus");

function addMessage(text, type = "message", time = "") {
  const messageElement = document.createElement("div");
  messageElement.className = type;
  messageElement.textContent = text;

  if (time) {
    const timeElement = document.createElement("span");
    timeElement.className = "time";
    timeElement.textContent = time;
    messageElement.appendChild(timeElement);
  }

  chatBox.appendChild(messageElement);
  chatBox.scrollTop = chatBox.scrollHeight;
}

socket.on("welcomeMessage", (message) => {
  addMessage(message, "system-message");
});

socket.on("userJoined", (message) => {
  addMessage(message, "system-message");
});

socket.on("userLeft", (message) => {
  addMessage(message, "system-message");
});

socket.on("studentMessage", (data) => {
  addMessage(`${data.username}: ${data.message}`, "message", data.time);
});

socket.on("typing", (message) => {
  typingStatus.textContent = message;

  setTimeout(() => {
    typingStatus.textContent = "";
  }, 1200);
});

function sendMessage() {
  const username = usernameInput.value.trim() || "Anonymous Student";
  const message = messageInput.value.trim();

  if (message !== "") {
    socket.emit("studentMessage", {
      username,
      message
    });

    messageInput.value = "";
  }
}

sendBtn.addEventListener("click", sendMessage);

messageInput.addEventListener("input", () => {
  const username = usernameInput.value.trim() || "Anonymous Student";
  socket.emit("typing", username);
});

messageInput.addEventListener("keypress", (event) => {
  if (event.key === "Enter") {
    sendMessage();
  }
});
