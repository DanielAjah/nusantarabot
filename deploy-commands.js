const { REST, Routes, SlashCommandBuilder, PermissionFlagsBits } = require("discord.js");
require("dotenv").config();

const commands = [
  new SlashCommandBuilder()
    .setName("reactionrole")
    .setDescription("Buat reaction role")
    .addStringOption(o =>
      o.setName("title").setDescription("Judul").setRequired(true)
    )
    .addStringOption(o =>
      o.setName("message").setDescription("Isi pesan").setRequired(true)
    ),

  new SlashCommandBuilder()
    .setName("say")
    .setDescription("Bot akan mengirim pesan")
    .addStringOption(o =>
      o.setName("text").setDescription("Isi pesan").setRequired(true)
    )
    .setDefaultMemberPermissions(PermissionFlagsBits.Administrator),

  new SlashCommandBuilder()
    .setName("help")
    .setDescription("Menampilkan daftar command bot")
].map(c => c.toJSON());
