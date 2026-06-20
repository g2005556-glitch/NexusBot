const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('staff-panel')
        .setDescription('Mostra i ruoli sopra un certo ruolo base')
        .addUserOption(option =>
            option
                .setName('staffer')
                .setDescription('Staffer da mostrare (opzionale)')
                .setRequired(false)
        ),

    async execute(interaction) {

        // ID del ruolo base (quello sotto cui NON mostrare nulla)
        const baseRoleId = "1432099090552062013"; // <-- METTI QUI IL RUOLO STAFF BASE

        const baseRole = interaction.guild.roles.cache.get(baseRoleId);
        if (!baseRole) {
            return interaction.reply({ content: "❌ Ruolo base non trovato.", ephemeral: true });
        }

        const staffer = interaction.options.getUser('staffer');

        // Filtra i ruoli sopra il ruolo base
        const rolesAbove = interaction.guild.roles.cache
            .filter(role => role.position > baseRole.position)
            .sort((a, b) => b.position - a.position);

        const roleList = rolesAbove.map(r => `• <@&${r.id}> (${r.id})`).join('\n');

        const embed = new EmbedBuilder()
            .setColor('#2b6aff')
            .setTitle(staffer ? `🛠️ Pannello Staff — ${staffer.username}` : '🛠️ Pannello Staff')
            .setDescription(
                roleList.length > 0
                    ? `**Ruoli sopra <@&${baseRoleId}>:**\n\n${roleList}`
                    : 'Nessun ruolo sopra quello base.'
            )
            .setFooter({ text: 'Nexus Staff Panel' })
            .setTimestamp();

        await interaction.reply({ embeds: [embed], ephemeral: false });
    }
};
