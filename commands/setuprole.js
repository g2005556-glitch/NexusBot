const { SlashCommandBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle, EmbedBuilder } = require("discord.js");

module.exports = {
    data: new SlashCommandBuilder()
        .setName("setuprole")
        .setDescription("Crea il messaggio per scegliere il colore"),

    async execute(interaction) {
        const colors = [
            { name: "Red", hex: "#ff0000" },
            { name: "Orange", hex: "#ff7f00" },
            { name: "Yellow", hex: "#ffff00" },
            { name: "Green", hex: "#00ff00" },
            { name: "Cyan", hex: "#00ffff" },
            { name: "Blue", hex: "#0000ff" },
            { name: "Purple", hex: "#8b00ff" },
            { name: "Pink", hex: "#ff00ff" }
        ];

        // CREA I RUOLI SE NON ESISTONO
        for (const c of colors) {
            let role = interaction.guild.roles.cache.find(r => r.name === c.name);
            if (!role) {
                await interaction.guild.roles.create({
                    name: c.name,
                    color: c.hex,
                    reason: "Ruoli colore generati da /setuprole"
                });
            }
        }

        const embed = new EmbedBuilder()
            .setTitle("🎨 Che colore vuoi?")
            .setDescription("Scegli un colore cliccando un bottone")
            .setColor("White");

        // DIVIDI I BOTTONI IN DUE RIGHE
        const row1 = new ActionRowBuilder();
        const row2 = new ActionRowBuilder();

        colors.slice(0, 5).forEach(c => {
            row1.addComponents(
                new ButtonBuilder()
                    .setCustomId(`color_${c.name}`)
                    .setLabel(c.name)
                    .setStyle(ButtonStyle.Primary)
            );
        });

        colors.slice(5).forEach(c => {
            row2.addComponents(
                new ButtonBuilder()
                    .setCustomId(`color_${c.name}`)
                    .setLabel(c.name)
                    .setStyle(ButtonStyle.Primary)
            );
        });

        await interaction.reply({
            embeds: [embed],
            components: [row1, row2]
        });
    }
};