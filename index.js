const fs = require("fs");
const path = require("path");
const { Client, Collection, GatewayIntentBits } = require("discord.js");
require("dotenv").config();

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
        GatewayIntentBits.GuildMembers
    ]
});

client.commands = new Collection();

// CARICA COMANDI
const commandsPath = path.join(__dirname, "commands");
const commandFiles = fs.readdirSync(commandsPath);

for (const file of commandFiles) {
    const command = require(`./commands/${file}`);
    client.commands.set(command.data.name, command);
}

// READY
client.once("ready", () => {
    console.log(`🔥 Bot online come ${client.user.tag}`);
});

// INTERACTION HANDLER
client.on("interactionCreate", async interaction => {

    // SLASH COMMANDS
    if (interaction.isChatInputCommand()) {
        const command = client.commands.get(interaction.commandName);
        if (!command) return;
        try {
            await command.execute(interaction);
        } catch (err) {
            console.error(err);
            await interaction.reply({ content: "Errore durante l'esecuzione del comando.", ephemeral: true });
        }
    }

    // BOTTONI TICKET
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
                ephemeral: true
            });

            try {
                const staffRoleId = "1333873091427827774";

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
});

client.login(process.env.TOKEN);