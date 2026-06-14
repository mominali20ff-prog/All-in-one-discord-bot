'use strict';

const { Client, Intents } = require('discord.js');
const { greenBright, red, cyan } = require('chalk');

// Load token from environment variable (Railway) or fall back to config file
const token = process.env.DISCORD_TOKEN || (() => {
  try {
    return require('./config/config.json').token;
  } catch {
    return null;
  }
})();

if (!token) {
  console.error(red('[ERROR] No bot token found. Set the DISCORD_TOKEN environment variable.'));
  process.exit(1);
}

const client = new Client({
  intents: [
    Intents.FLAGS.GUILDS,
    Intents.FLAGS.GUILD_MESSAGES,
  ],
});

// ── Event: ready ────────────────────────────────────────────────────────────
client.once('ready', () => {
  console.log(greenBright(`[READY] Logged in as ${client.user.tag}`));
  console.log(cyan(`[INFO]  Serving ${client.guilds.cache.size} guild(s)`));
});

// ── Event: messageCreate ─────────────────────────────────────────────────────
client.on('messageCreate', (message) => {
  // Ignore messages from bots
  if (message.author.bot) return;

  // !ping command
  if (message.content.startsWith('!ping')) {
    const latency = Date.now() - message.createdTimestamp;
    message.reply(`🏓 Pong! Latency: **${latency}ms** | API: **${Math.round(client.ws.ping)}ms**`)
      .catch((err) => console.error(red('[ERROR] Failed to send ping reply:'), err));
  }
});

// ── Error handling ───────────────────────────────────────────────────────────
client.on('error', (err) => {
  console.error(red('[ERROR] WebSocket error:'), err);
});

client.on('warn', (info) => {
  console.warn(cyan('[WARN] '), info);
});

process.on('unhandledRejection', (err) => {
  console.error(red('[ERROR] Unhandled promise rejection:'), err);
});

// ── Login ────────────────────────────────────────────────────────────────────
client.login(token).catch((err) => {
  console.error(red('[ERROR] Failed to log in:'), err.message);
  process.exit(1);
});
