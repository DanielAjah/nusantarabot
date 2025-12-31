const { Client, GatewayIntentBits, Partials, EmbedBuilder } = require("discord.js");
const express = require("express");
require("dotenv").config();

// KEEP ALIVE SERVER
const app = express();
app.get("/", (req, res) => res.send("Bot is running"));
app.listen(3000, () => console.log("Keepalive server active"));

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.GuildMessageReactions,
    GatewayIntentBits.GuildMembers // <—— WAJIB
  ],
  partials: [Partials.Message, Partials.Reaction, Partials.Channel]
});

const PREFIX = "?";

client.on("ready", () => {
  console.log(`Login sebagai ${client.user.tag}`);
});


// ================= PURGE =================
client.on("messageCreate", async message => {
  if (!message.content.startsWith(PREFIX) || message.author.bot) return;

  const args = message.content.split(" ");
  const cmd = args[0].slice(PREFIX.length).toLowerCase();

  if (cmd === "purge") {
    const jumlah = parseInt(args[1]);

    if (!jumlah || jumlah < 1 || jumlah > 100)
      return message.reply("Masukkan jumlah antara 1 - 100");

    if (!message.member.permissions.has("ManageMessages"))
      return message.reply("Kamu tidak punya izin");

    await message.channel.bulkDelete(jumlah, true);
    message.channel.send(`Menghapus ${jumlah} pesan`).then(msg => {
      setTimeout(() => msg.delete(), 3000);
    });
  }
});


// ================= SLASH HANDLER =================
client.on("interactionCreate", async interaction => {
  if (!interaction.isCommand()) return;

  // ===== /reactionrole (sudah ada sebelumnya) =====
  if (interaction.commandName === "reactionrole") {
    const title = interaction.options.getString("title");
    const text = interaction.options.getString("message");

    const embed = new EmbedBuilder()
      .setTitle(title)
      .setDescription(text)
      .setColor("Blue");

    const msg = await interaction.reply({
      embeds: [embed],
      fetchReply: true
    });

    await msg.react("👍");
    await msg.react("❤️");
  }

  // ===== /say =====
  if (interaction.commandName === "say") {
    const text = interaction.options.getString("text");
    await interaction.reply({ content: "Pesan dikirim!", ephemeral: true });
    interaction.channel.send(text);
  }

  // ===== /help =====
  if (interaction.commandName === "help") {
    const helpEmbed = new EmbedBuilder()
      .setTitle("📌 Bot Command List")
      .setColor("Green")
      .setDescription(`
**/help** — menampilkan bantuan  
**/say** — bot mengirim pesan (admin only)  
**/reactionrole** — sistem reaction role  
?purge — hapus pesan (masih prefix)  
Welcome message — aktif otomatis
      `);

    interaction.reply({ embeds: [helpEmbed] });
  }
});

client.on("guildMemberAdd", async member => {
  const channelId = "1455508420668162256";
  const channel = member.guild.channels.cache.get(channelId);

  if (!channel) return console.log("Channel welcome tidak ditemukan");

  channel.send(`Welcome ${member}`);
});

client.on("messageCreate", message => {
  if (message.author.bot) return;
  if (message.content === "?ping") {
    message.reply("Bot Online! ✅");
  }
});

client.login(process.env.TOKEN);