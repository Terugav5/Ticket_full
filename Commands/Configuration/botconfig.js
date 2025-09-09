const Discord = require('discord.js')
const {Botconfigg} = require('../../Functions/Botconfig')
const config = require('../../config.json')
const { Configs } = require('../../DataBaseJson')


module.exports = {
    name: 'botconfig', 
    description: 'Configure o bot',
    type: Discord.ApplicationCommandType.ChatInput,

    run: async (client, interaction) => {

        if (!interaction.member.permissions.has(Discord.PermissionFlagsBits.Administrator)) return interaction.reply({
            content: `**❌ | ${interaction.user}, Você precisa da permissão \`ADMNISTRATOR\` para usar este comando!**`,
            ephemeral: true,
        })  

        Botconfigg(interaction)
      
    }
}