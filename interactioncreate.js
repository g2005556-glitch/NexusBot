client.on("interactionCreate", interaction => {
    if (interaction.isButton()) {
        console.log("CLICK:", interaction.customId);
    }
});
client.on("interactionCreate", async interaction => { 
// -------------------------
// BOTTONI TICKET (VERSIONE DEFINITIVA)
// -------------------------
if (interaction.isButton()) {

    if (
        interaction.customId === "ticket_partnership" ||
        interaction.customId === "ticket_supporto" ||
        interaction.customId === "ticket_headadmin"
    ) {

        let categoria = "";
        if (interaction.customId === "ticket_partnership") categoria = "partnership";
        if (interaction.customId === "ticket_supporto") categoria = "supporto";
        if (interaction.customId === "ticket_headadmin") categoria = "headadmin";

        await interaction.reply({
            content: "⏳ Sto creando il tuo ticket...",
            flags: 64 // sostituisce ephemeral
        });

        try {
            const staffRoleId = "1514386962495180981"; // <-- IL TUO RUOLO STAFF

            const channel = await interaction.guild.channels.create({
                name: `${categoria}-${interaction.user.username}`,
                type: 0,
                permissionOverwrites: [
                    {
                        id: interaction.guild.id,
                        deny: ["ViewChannel"]
                    },
                    {
                        id: interaction.user.id,
                        allow: ["ViewChannel", "SendMessages"]
                    },
                    {
                        id: staffRoleId,
                        allow: ["ViewChannel", "SendMessages"]
                    }
                ]
            });

            await channel.send({
                content: `🎟️ Ticket aperto da ${interaction.user}\nCategoria: **${categoria}**\n\n<@&${staffRoleId}>`
            });

            await interaction.editReply({
                content: `🎟️ Ticket creato con successo: <#${channel.id}>`
            });

        } catch (err) {
            console.log("🔥 ERRORE DURANTE LA CREAZIONE DEL TICKET:");
            console.log(err);
            await interaction.editReply({
                content: "❌ Errore durante la creazione del ticket."
            });
        }

        return;
    }
}
