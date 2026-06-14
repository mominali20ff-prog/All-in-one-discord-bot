/**
 * Discord Bot — Railway entry point
 * Token is read from the DISCORD_TOKEN environment variable.
 */

const { Client, Intents } = require("discord.js");
const chalk = require("chalk");

const token = process.env.DISCORD_TOKEN;

if (!token) {
  console.error(chalk.red("[ERROR] DISCORD_TOKEN environment variable is not set. Exiting."));
  process.exit(1);
}

const client = new Client({
  intents: [
    Intents.FLAGS.GUILDS,
    Intents.FLAGS.GUILD_MESSAGES,
  ],
});

client.once("ready", () => {
  console.log(chalk.greenBright(`[READY] Logged in as ${client.user.tag}`));
  console.log(chalk.cyan(`[INFO]  Serving ${client.guilds.cache.size} guild(s)`));
});

client.on("messageCreate", (message) => {
  // Ignore bots and DMs
  if (message.author.bot) return;
  if (!message.guild) return;

  if (message.content === "!ping") {
    const latency = Date.now() - message.createdTimestamp;
    message.reply(
      `🏓 Pong! Latency: **${latency}ms** | API: **${client.ws.ping}ms**`
    ).catch((err) => {
      console.error(chalk.red("[ERROR] Failed to send ping reply:"), err);
    });
  }
});

process.on("unhandledRejection", (err) => {
  console.error(chalk.red("[UNHANDLED REJECTION]"), err);
});

process.on("uncaughtException", (err) => {
  console.error(chalk.red("[UNCAUGHT EXCEPTION]"), err);
  process.exit(1);
});

client.login(token).catch((err) => {
  console.error(chalk.red("[ERROR] Failed to log in:"), err);
  process.exit(1);
});
