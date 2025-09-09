const Discord = require("discord.js");
const { GatewayIntentBits } = require('discord.js');
const { ActivityType } = require("discord.js");
const config = require("./config.json");
const { QuickDB } = require('quick.db');
const { Configs } = require("./DataBaseJson");
global.db = new QuickDB();

const client = new Discord.Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
        GatewayIntentBits.GuildMembers
    ]
});

global.embed_color = config.client.embed;

module.exports = client

client.on('interactionCreate', (interaction) => {

    if (interaction.type === Discord.InteractionType.ApplicationCommand) {

        const cmd = client.slashCommands.get(interaction.commandName);

        if (!cmd) return interaction.reply({ content: `Erro, este comando não existe`, ephemeral: true });

        interaction["member"] = interaction.guild.members.cache.get(interaction.user.id);

        cmd.run(client, interaction)

    }
});

client.on("ready", () => {
    console.clear()


    
    console.log(`${client.user.tag} Foi iniciado \n - Atualmente ${client.guilds.cache.size} servidores!\n - Tendo acesso a ${client.channels.cache.size} canais!\n - Contendo ${client.guilds.cache.reduce((a, b) => a + b.memberCount, 0)} usuarios!`)
});

/*============================= | STATUS RICH PRESENCE | =========================================*/

client.on("ready", () => {
    const messages = [
        `🔥 Fresh Store`,
        `💎 Fresh Store`,
        `💵 Fresh Store`,
        `👑 Fresh Store`,
        `🚀 Fresh Store`,
        `✨ Fresh Store`,
        `☂️ Fresh Store`,
        `🎈 Fresh Store`,
        `🎁 Fresh Store`
    ]

    var position = 0;

    setInterval(() => client.user.setPresence({
        activities: [{
            name: `${messages[position++ % messages.length]}`,
            type: ActivityType.Playing,
            url: ''
        }]
    }), 1000 * 10);

    client.user.setStatus("offline");
});


/*============================= | Import handler | =========================================*/

client.slashCommands = new Discord.Collection()

require('./handler')(client)

client.login(config.client.token)

/*============================= | SYSTEM TICKET | =========================================*/

client.on("interactionCreate", require('./events/startTicket').execute);
client.on("interactionCreate", require('./events/botconfig').execute);

/*============================= | Anti OFF | =========================================*/

// process.on('unhandRejection', (reason, promise) => {
//     console.log(`🚫 Erro Detectado:\n\n` + reason, promise)
// });
// process.on('uncaughtException', (error, origin) => {
//     console.log(`🚫 Erro Detectado:\n\n` + error, origin)
// });
// process.on('uncaughtExceptionMonitor', (error, origin) => {
//     console.log(`🚫 Erro Detectado:\n\n` + error, origin)
// });


