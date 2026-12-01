
const path = require("path");

const dotenv = require("dotenv");

// Support the conventional backend/.env location plus existing root/server files.
[
  path.resolve(__dirname, "../.env"),
  path.resolve(__dirname, "../../.env"),
  path.resolve(__dirname, ".env")
].forEach((envPath) => dotenv.config({ path: envPath }));

const express = require("express");
const http = require("http");
const cors = require("cors");
const { Server } = require("socket.io");

const {
  Client,
  GatewayIntentBits,
  Events,
  ActivityType
} = require("discord.js");

// Express setup
const app = express();
const server = http.createServer(app);

const portfolioOrigin = process.env.PORTFOLIO_ORIGIN
  ? process.env.PORTFOLIO_ORIGIN.split(",").map((origin) => origin.trim()).filter(Boolean)
  : true;
const port = Number(process.env.PORT || 3001);
const discordConfig = {
  token: process.env.DISCORD_BOT_TOKEN,
  guildId: process.env.DISCORD_GUILD_ID,
  userId: process.env.DISCORD_USER_ID
};

app.use(cors({
  origin: portfolioOrigin
}));

app.use(express.json());

// Socket.IO setup
const io = new Server(server, {
  cors: {
    origin: portfolioOrigin,
    methods: ["GET", "POST"]
  }
});

// Current Discord data
let currentStatus = "unknown";
let currentTrack = null;

// Socket connection
io.on("connection", (socket) => {
  console.log("Portfolio visitor connected:", socket.id);

  socket.emit("discord-status", currentStatus);
  socket.emit("currently-listening", currentTrack);
});

// Discord bot setup
const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildPresences
  ]
});

// Extract Spotify activity
const getSpotifyActivity = (presence) => {
  if (!presence) return null;

  const spotify = presence.activities.find(
    (activity) =>
      activity.name === "Spotify" &&
      activity.type === ActivityType.Listening
  );

  if (!spotify) return null;

  return {
    song: spotify.details || "Unknown track",
    artist: spotify.state || "Unknown artist",
    album: spotify.assets?.largeText || "",
    albumArt: spotify.assets?.largeImage
      ? `https://i.scdn.co/image/${spotify.assets.largeImage.replace(
          "spotify:",
          ""
        )}`
      : null,
    startedAt: spotify.timestamps?.start || null,
    endsAt: spotify.timestamps?.end || null,
    trackId: spotify.syncId || null,
    updatedAt: Date.now()
  };
};

// Discord ready
client.once(Events.ClientReady, async () => {
  console.log("Discord bot connected:", client.user.tag);

  try {
    const guild = await client.guilds.fetch(
      process.env.DISCORD_GUILD_ID
    );

    console.log("Server detected:", guild.name);

    const member = await guild.members.fetch(discordConfig.userId);
    const presence = member.presence || guild.presences.cache.get(discordConfig.userId);

    if (presence) {
      currentStatus = presence.status;
      currentTrack = getSpotifyActivity(presence);
    }

    io.emit("discord-status", currentStatus);
    io.emit("currently-listening", currentTrack);

    console.log("Initial status:", currentStatus);
    console.log("Initial track:", currentTrack);
  } catch (error) {
    console.error("Guild error:", error.message);
  }
});

// Presence updates
client.on(Events.PresenceUpdate, (oldPresence, newPresence) => {
  if (newPresence.userId !== discordConfig.userId) {
    return;
  }

  // Update Discord status
  currentStatus = newPresence.status;

  io.emit("discord-status", currentStatus);

  console.log("Discord status:", currentStatus);

  // Update Spotify activity
  currentTrack = getSpotifyActivity(newPresence);

  io.emit("currently-listening", currentTrack);

  console.log("Currently listening:", currentTrack);
});

// Backend health
app.get("/", (req, res) => {
  res.json({
    status: "running",
    discord: client.isReady(),
    discordConfigPresent: Boolean(
      discordConfig.token && discordConfig.guildId && discordConfig.userId
    ),
    currentStatus,
    currentTrack
  });
});

// Start server
server.listen(port, () => {
  console.log(`Socket server running on port ${port}`);
});

// Login
if (!discordConfig.token || !discordConfig.guildId || !discordConfig.userId) {
  console.error(
    "Discord service is not configured. Set DISCORD_BOT_TOKEN, DISCORD_GUILD_ID, and DISCORD_USER_ID in backend/.env."
  );
} else {
  client.login(discordConfig.token).catch((error) => {
    console.error("Discord login failed:", error.message);
  });
}
