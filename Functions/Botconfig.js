const Discord = require('discord.js')
const config = require('../config.json')
const { Configs } = require('../DataBaseJson')




async function Botconfigg(interaction) {
    const categoryID = Configs.get(`${interaction.guild.id}.ticket.category_id`) || "Não configurado";
    const supportRoleID = Configs.get(`${interaction.guild.id}.ticket.support_role`) || "Não configurado";
    const channelLogsID = Configs.get(`${interaction.guild.id}.ticket.channel_logs`) || "Não configurado";
    
    const description = `**Bot User: ${interaction.client.user}**\n` +
                        `**Id da categoria: ${categoryID}**\n` +
                        `**Cargo Suporte: ${supportRoleID}**\n` +
                        `**Canal das Logs: ${channelLogsID}**`;

        interaction.reply({
            components: [
                new Discord.ActionRowBuilder()
                    .addComponents(
                        new Discord.ButtonBuilder()
                            .setCustomId("alterar_username")
                            .setLabel("Alterar Username")
                            .setStyle(Discord.ButtonStyle.Primary),
                        new Discord.ButtonBuilder()
                            .setCustomId("alterar_avatar")
                            .setLabel("Alterar Avatar")
                            .setStyle(Discord.ButtonStyle.Primary),
                            new Discord.ButtonBuilder()
                            .setCustomId("alterar_categoria")
                            .setLabel("Alterar Categoria")
                            .setStyle(Discord.ButtonStyle.Primary),
                            new Discord.ButtonBuilder()
                            .setCustomId("alterar_cargo")
                            .setLabel("Alterar Cargo")
                            .setStyle(Discord.ButtonStyle.Primary),
                            new Discord.ButtonBuilder()
                            .setCustomId("altera_logs")
                            .setLabel("Alterar Logs")
                            .setStyle(Discord.ButtonStyle.Primary),
                    ),
                    new Discord.ActionRowBuilder()
                    .addComponents(
                        new Discord.ButtonBuilder()
                            .setCustomId("alterar_chavepix")
                            .setLabel("Alterar Chave Pix")
                            .setStyle(Discord.ButtonStyle.Success),
                        new Discord.ButtonBuilder()
                            .setCustomId("alterar_qrcodepix")
                            .setLabel("Alterar QR Code Pix")
                            .setStyle(Discord.ButtonStyle.Success),)
            ],
            embeds: [
                new Discord.EmbedBuilder()
                    .setTitle(`Configuração do bot`) 
                    .setDescription(description)
                    .setColor("Default") 
            ],
        })
    }

    async function Botconfigg2(interaction) {

        const categoryID = Configs.get(`${interaction.guild.id}.ticket.category_id`) || "Não configurado";
        const supportRoleID = Configs.get(`${interaction.guild.id}.ticket.support_role`) || "Não configurado";
        const channelLogsID = Configs.get(`${interaction.guild.id}.ticket.channel_logs`) || "Não configurado";
        
        const description = `**Bot User: ${interaction.client.user}**\n` +
                            `**Id da categoria: ${categoryID}**\n` +
                            `**Cargo Suporte: ${supportRoleID}**\n` +
                            `**Canal das Logs: ${channelLogsID}**`;




        interaction.update({
            components: [
                new Discord.ActionRowBuilder()
                    .addComponents(
                        new Discord.ButtonBuilder()
                            .setCustomId("alterar_username")
                            .setLabel("Alterar Username")
                            .setStyle(Discord.ButtonStyle.Primary),
                        new Discord.ButtonBuilder()
                            .setCustomId("alterar_avatar")
                            .setLabel("Alterar Avatar")
                            .setStyle(Discord.ButtonStyle.Primary),
                            new Discord.ButtonBuilder()
                            .setCustomId("alterar_categoria")
                            .setLabel("Alterar Categoria")
                            .setStyle(Discord.ButtonStyle.Primary),
                            new Discord.ButtonBuilder()
                            .setCustomId("alterar_cargo")
                            .setLabel("Alterar Cargo")
                            .setStyle(Discord.ButtonStyle.Primary),
                            new Discord.ButtonBuilder()
                            .setCustomId("altera_logs")
                            .setLabel("Alterar Logs")
                            .setStyle(Discord.ButtonStyle.Primary),
                            
                    
                    ),
                    new Discord.ActionRowBuilder()
                            .addComponents(
                                new Discord.ButtonBuilder()
                                    .setCustomId("alterar_chavepix")
                                    .setLabel("Alterar Chave Pix")
                                    .setStyle(Discord.ButtonStyle.Success),
                                new Discord.ButtonBuilder()
                                    .setCustomId("alterar_qrcodepix")
                                    .setLabel("Alterar QR Code Pix")
                                    .setStyle(Discord.ButtonStyle.Success),)
            ],
            embeds: [
                new Discord.EmbedBuilder()
                    .setTitle(`Configuração do bot`) 
                    .setDescription(description)
                    .setColor("Default") 
            ],
        })
    }
module.exports ={ 
    Botconfigg,
    Botconfigg2

}