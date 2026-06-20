const {
    SlashCommandBuilder,
    EmbedBuilder,
    ActionRowBuilder,
    ButtonBuilder,
    ButtonStyle,
    PermissionFlagsBits
} = require("discord.js");

module.exports = {
    data: new SlashCommandBuilder()
        .setName("setupticket")
        .setDescription("Crea il pannello ticket")
        .setDefaultMemberPermissions(PermissionFlagsBits.Administrator),

    async execute(interaction) {

        const embed = new EmbedBuilder()
            .setColor("#2b6aff")
            .setTitle("🎫 Sistema Ticket")
            .setDescription("Seleziona la categoria del ticket.")
            .setFooter({ text: "Nexus Ticket System" })
            .setTimestamp();

        const row = new ActionRowBuilder().addComponents(
            new ButtonBuilder()
                .setCustomId("ticket_partnership")
                .setLabel("Partnership")
                .setStyle(ButtonStyle.Primary)
                .setEmoji("🤝"),

            new ButtonBuilder()
                .setCustomId("ticket_supporto")
                .setLabel("Supporto")
                .setStyle(ButtonStyle.Success)
                .setEmoji("🛠️"),

            new ButtonBuilder()
                .setCustomId("ticket_headadmin")
                .setLabel("Head Admin")
                .setStyle(ButtonStyle.Danger)
                .setEmoji("👑")
        );

        await interaction.reply({
            content: "🎫 Pannello ticket creato!",
            ephemeral: true
        });

        await interaction.channel.send({
            embeds: [embed],
            components: [row]
        });
    }
};
