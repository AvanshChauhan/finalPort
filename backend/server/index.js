
const path = require("path");

require("dotenv").config({
  path: path.join(__dirname, ".env")
});

const express = require("express");
const http = require("http");
const cors = require("cors");

const { Server } = require("socket.io");

const {
  Client,
  GatewayIntentBits,
  Events
} = require("discord.js");

// Express setup
const app = express();
const server = http.createServer(app);
const portfolioOrigin = process.env.PORTFOLIO_ORIGIN || "http://localhost:5173";

app.use(cors({
  origin: portfolioOrigin
}));

// Socket.IO setup
const io = new Server(server, {
  cors: {
    origin: portfolioOrigin,
    methods: ["GET", "POST"]
  }
});

// Current Discord status
let currentStatus = "unknown";

// Send current status to newly connected visitors
io.on("connection", (socket) => {
  console.log("Portfolio visitor connected:", socket.id);

  socket.emit("discord-status", currentStatus);
});

// Discord bot setup
const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildPresences
  ]
});

client.once(Events.ClientReady, async () => {
  console.log("Discord bot connected:", client.user.tag);

  try {
    const guild = await client.guilds.fetch(
      process.env.DISCORD_GUILD_ID
    );

    console.log("Server detected:", guild.name);

    const presence = guild.presences.cache.get(
      process.env.DISCORD_USER_ID
    );

    if (presence) {
      currentStatus = presence.status;
    }

    io.emit("discord-status", currentStatus);

    console.log("Initial status:", currentStatus);
    console.log("Waiting for presence updates...");

  } catch (error) {
    console.error("Guild error:", error.message);
  }
});

// Listen for Discord presence changes
client.on(Events.PresenceUpdate, (oldPresence, newPresence) => {
  if (newPresence.userId !== process.env.DISCORD_USER_ID) {
    return;
  }

  currentStatus = newPresence.status;

  console.log("Discord status updated:", currentStatus);

  // Broadcast to all connected portfolio visitors
  io.emit("discord-status", currentStatus);
});

// Start backend
server.listen(3001, () => {
  console.log("Socket server running on port 3001");
});

// Connect Discord bot
client.login(process.env.DISCORD_BOT_TOKEN)
  .catch((error) => {
    console.error("Discord login failed:", error.message);
  });
