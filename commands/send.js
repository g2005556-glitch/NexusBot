const { SlashCommandBuilder, PermissionFlagsBits } = require("discord.js");

module.exports = {
    data: new SlashCommandBuilder()
        .setName("send")
        .setDescription("Invia un messaggio in un canale specifico")
        .addStringOption(option =>
            option.setName("messaggio")
                .setDescription("Il messaggio da inviare")
                .setRequired(true)
        )
        .addChannelOption(option =>
            option.setName("canale")
                .setDescription("Il canale dove inviare il messaggio")
                .setRequired(true)
        )
        .setDefaultMemberPermissions(PermissionFlagsBits.Administrator),

    async execute(interaction) {
        const msg = interaction.options.getString("messaggio");
        const channel = interaction.options.getChannel("canale");

        // Controllo che sia un canale testuale
        if (!channel.isTextBased()) {
            return interaction.reply({
                content: "❌ Questo non è un canale testuale.",
                flags: 64
            });
        }

        // Invia il messaggio nel canale scelto
        await channel.send(msg);

        // Risposta privata
        await interaction.reply({
            content: `✅ Messaggio inviato in ${channel}`,
            flags: 64
        });
    }
};
