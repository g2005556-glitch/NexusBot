const { SlashCommandBuilder, EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle } = require("discord.js");

module.exports = {
    data: new SlashCommandBuilder()
        .setName("setupverify")
        .setDescription("Crea il pannello di verifica"),

    async execute(interaction) {

        const embed = new EmbedBuilder()
            .setColor("#ff0000") // Rosso stile Nexus
            .setTitle("🔐 Benvenuto su Nexus!")
            .setDescription("Verificati qua sotto per entrare nel server.")
            .setFooter({ text: "Sistema Verifica Nexus" })
            .setTimestamp();

        const row = new ActionRowBuilder().addComponents(
            new ButtonBuilder()
                .setCustomId("verify_button")
                .setLabel("❇️ Verificati")
                .setStyle(ButtonStyle.Success)
        );

        await interaction.reply({
            content: "Pannello di verifica creato!",
            flags: 64
        });

        await interaction.channel.send({
            embeds: [embed],
            components: [row]
        });
    }
};
