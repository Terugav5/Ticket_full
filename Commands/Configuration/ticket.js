const Discord = require("discord.js");
const config = require('../../config.json');

module.exports = {
    name: "ticket",
    description: "Utilize para enviar uma embed para abrir um ticket",
    type: Discord.ApplicationCommandType.ChatInput,

    run: async (client, interaction) => {
        if (!interaction.member.permissions.has(Discord.PermissionFlagsBits.Administrator)) return interaction.reply({
            content: `**❌ | ${interaction.user}, Você precisa da permissão \`ADMNISTRATOR\` para usar este comando!**`,
            ephemeral: true,
        })


        const embed = new Discord.EmbedBuilder()
        .setColor(`000000`)
        .setAuthor({ name: `Configurar Funções`, iconURL: interaction.guild.iconURL({ dynamic: true }) })
        .setDescription(`**Clique nos botões abaixo para configurar o ticket**`)

        const row = new Discord.ActionRowBuilder()
            .addComponents(
                new Discord.ButtonBuilder()
                    .setCustomId("Titulo")
                    .setLabel("Titulo")
                    .setStyle(Discord.ButtonStyle.Primary),
                new Discord.ButtonBuilder()
                    .setCustomId("Descricao")
                    .setLabel("Descrição")
                    .setStyle(Discord.ButtonStyle.Primary),
                new Discord.ButtonBuilder()
                    .setCustomId("imagem")
                    .setLabel("Imagem")
                    .setStyle(Discord.ButtonStyle.Primary),
                new Discord.ButtonBuilder()
                    .setCustomId("Botaooo")
                    .setLabel("Botão")
                    .setStyle(Discord.ButtonStyle.Primary),
                    new Discord.ButtonBuilder()
                    .setCustomId("Color")
                    .setLabel("Cor")
                    .setStyle(Discord.ButtonStyle.Primary)
                
            )
            const row2 = new Discord.ActionRowBuilder()
            .addComponents(
                new Discord.ButtonBuilder()
                    .setCustomId("Preview")
                    .setLabel("Pré Visualizar Definições")
                    .setStyle(Discord.ButtonStyle.Secondary),
                    new Discord.ButtonBuilder()
                    .setCustomId("Enviar")
                    .setLabel("Enviar")
                    .setStyle(Discord.ButtonStyle.Success)
            )

            interaction.reply({ embeds: [embed], components: [row,row2], ephemeral: true })

        return
        await interaction.channel.send({
            embeds: [
                new Discord.EmbedBuilder()
                    .setColor('#313235')
                    .setAuthor({ name: interaction.guild.name, iconURL: interaction.guild.iconURL({ dynamic: true }) })
                    .addFields(
                        { name: '<:anuncio:1187436189054140547> | Fresh Store', value: ` **Opa tudo bem? , entao na Fresh Store , temos o seguinte forma de ticket , voce clicara no botao abaixo e deixara seu motivo e descriçao do ticket para que seja mais facil , iremos o atender o mais rapido possivel para que nos agilize e agilize a voces ,confiram os termos e anuncios da Fresh Store !**` },
                        {name: '<:Atendente:1187436706824212500> | Suporte !', value:' **No nosso suporte aqui na Fresh Store , ia voces o mais rapido possivel conforme ajudaremos a voces na compra , duvida ou suporte aqui na Fresh Store , abra seu ticket aqui a baixo !**'},
                        {name: `<a:h_ponto:1187418968751869962> | Termos`, value:` *Antes de abrir o ticket , leia nosso termos\n ${client.channels.cache.get('1187802786818166904')}*`}
                    )
                    .setImage("https://cdn.discordapp.com/attachments/1187802754467516448/1193090207566794772/Fresh_Banner.png?ex=65ab72d8&is=6598fdd8&hm=2409bb57cb71751f4873bb3510f1add3444e8d641718d2ed03a4f36ce8c7d34e&")
                    .setFooter({ text: `Fresh Store ` })
            ],
            components: [new Discord.ActionRowBuilder()
                .addComponents(
                    new Discord.ButtonBuilder()
                    .setCustomId("start_ticket")
                    .setLabel("Abrir Ticket")
                    .setStyle(1),
                    new Discord.ButtonBuilder()
                        .setCustomId("horarios")
                        .setLabel("Ver Horarios")
                        .setStyle(3),
                    new Discord.ButtonBuilder()
                        .setCustomId("duvidas")
                        .setLabel("Duvidas Frequentes")
                        .setStyle(4)

                    )
            ]
        });


        interaction.reply({
            embeds: [
                new Discord.EmbedBuilder()
                    .setColor(config.embeds_color.embed_success)
                    .setDescription(`<a:MyStore4:1187435695619449003> | Embed enviada com sucesso!`)
            ],
            ephemeral: true
        });
 }
};