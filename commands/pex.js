const { SlashCommandBuilder, PermissionFlagsBits, EmbedBuilder } = require("discord.js");

module.exports = {
    data: new SlashCommandBuilder()
        .setName("pex")
        .setDescription("Promuovi o cambia ruolo a un utente con motivazione")
        .addUserOption(option =>
            option.setName("utente")
                .setDescription("L'utente da modificare")
                .setRequired(true)
        )
        .addRoleOption(option =>
            option.setName("ruolo_prima")
                .setDescription("Il ruolo precedente dell'utente")
                .setRequired(true)
        )
        .addRoleOption(option =>
            option.setName("ruolo_nuovo")
                .setDescription("Il ruolo da assegnare")
                .setRequired(true)
        )
        .addStringOption(option =>
            option.setName("motivazione")
                .setDescription("Motivazione del cambio ruolo")
                .setRequired(true)
        )
        .setDefaultMemberPermissions(PermissionFlagsBits.ManageRoles),

    async execute(interaction) {
        const user = interaction.options.getUser("utente");
        const member = await interaction.guild.members.fetch(user.id);

        const ruoloPrima = interaction.options.getRole("ruolo_prima");
        const ruoloNuovo = interaction.options.getRole("ruolo_nuovo");
        const motivo = interaction.options.getString("motivazione");

        // Controllo permessi
        if (!member.manageable) {
            return interaction.reply({
                content: "❌ Non posso modificare i ruoli di questo utente.",
                flags: 64
            });
        }

        // Rimuove il ruolo precedente
        if (member.roles.cache.has(ruoloPrima.id)) {
            await member.roles.remove(ruoloPrima.id).catch(() => {});
        }

        // Aggiunge il nuovo ruolo
        await member.roles.add(ruoloNuovo.id).catch(() => {});

        // Embed
        const embed = new EmbedBuilder()
            .setTitle("📈 **Pex**")
            .setColor("#2ecc71")
            .setDescription(
                `**${user}** da **${ruoloPrima}** → **${ruoloNuovo}**\n\n` +
                `**Motivo:**\n${motivo}`
            )
            .setFooter({ text: `ID Utente: ${user.id}` })
            .setTimestamp();

        await interaction.reply({
            embeds: [embed],
            flags: 64
        });
    }
};
