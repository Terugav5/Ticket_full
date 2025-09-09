const Discord = require('discord.js');
const config = require('../config.json');
const moment = require('moment-timezone');
const sourcebin = require('sourcebin');
const { Configs } = require('../DataBaseJson');
let ticketAssumedBy = new Map();


module.exports = {
    name: 'startTicket',
    async execute(interaction) {

        if (interaction.isButton() && interaction.customId === "alterar_chavepix") {
            const modal_bot_config_chavepix = new Discord.ModalBuilder()
                .setCustomId('modal_bot_config_chavepix')
                .setTitle(`Altere a chave pix`)
            const chave_pix = new Discord.TextInputBuilder()
                .setCustomId('chave_pix')
                .setLabel('Digite a chave pix')
                .setPlaceholder('Escreva a chave aqui.')
                .setStyle(Discord.TextInputStyle.Short)

            const firstActionRow = new Discord.ActionRowBuilder().addComponents(chave_pix);
            modal_bot_config_chavepix.addComponents(firstActionRow)
            await interaction.showModal(modal_bot_config_chavepix);

        }

        if (interaction.isButton() && interaction.customId === "alterar_qrcodepix") {
            const modal_bot_config_qrcodepix = new Discord.ModalBuilder() 
                .setCustomId('modal_bot_config_qrcodepix')
                .setTitle(`Altere o QR Code pix`)
            const qrcode_pix = new Discord.TextInputBuilder()
                .setCustomId('qrcode_pix')
                .setLabel('Digite o QR Code pix')
                .setPlaceholder('Escreva o QR Code aqui.')
                .setStyle(Discord.TextInputStyle.Short)

            const firstActionRow = new Discord.ActionRowBuilder().addComponents(qrcode_pix);
            modal_bot_config_qrcodepix.addComponents(firstActionRow)
            await interaction.showModal(modal_bot_config_qrcodepix);

        }
        if (interaction.isButton() && interaction.customId === "start_ticket") {
            const channel = interaction.guild.channels.cache.find(c => c.name === `🎫-${interaction.user.username.toLowerCase().replace(/ /g, '-')}`);

            if (channel) return interaction.reply({
                embeds: [
                    new Discord.EmbedBuilder()
                        .setColor(config.embeds_color.embed_error)
                        .setDescription(`<:Ping:1182368942543622164> | Você já possui um ticket aberto em ${channel}.`)
                ], ephemeral: true
            })

            const modal = new Discord.ModalBuilder()
                .setCustomId('modal_ticket')
                .setTitle(`Abrir novo ticket`)

            const title = new Discord.TextInputBuilder()
                .setCustomId('title')
                .setLabel('Qual é o motivo do ticket?')
                .setRequired(true)
                .setMaxLength(150)
                .setStyle(1)
                .setPlaceholder('Dúvida');

            const description = new Discord.TextInputBuilder()
                .setCustomId('description')
                .setLabel('Qual é o a descrição?')
                .setRequired(false)
                .setMaxLength(255)
                .setStyle(2)
                .setPlaceholder('Queria saber mais informações sobre...');

            modal.addComponents(
                new Discord.ActionRowBuilder().addComponents(title),
                new Discord.ActionRowBuilder().addComponents(description),
            );

            return interaction.showModal(modal);
        }

        if (interaction.isModalSubmit() && interaction.customId === "modal_bot_config_chavepix") {
            const chave_pix = interaction.fields.getTextInputValue('chave_pix');

            try {
                await Configs.set(`${interaction.guild.id}.ticket.chave_pix`, chave_pix)
                await interaction.reply({
                    ephemeral: true,
                    embeds: [
                        new Discord.EmbedBuilder()
                            .setColor("White")
                            .setDescription(`**${interaction.user.tag},** Alterei a minha chave pix para:`)
                            .addFields(
                                {
                                    name: `Chave pix alterada para:`,
                                    value: `\`\`\`fix\n${chave_pix}\n\`\`\``,
                                },
                            )
                            .setTimestamp()
                            .setFooter({ text: interaction.user.username, iconURL: interaction.user.displayAvatarURL({ dinamyc: true }) })
                    ]
                })
            } catch (error) {
                return interaction.reply({ content: `**❌ | ${interaction.user}, Não foi possível alterar a chave pix!**`, ephemeral: true })
            }
        }
        if (interaction.isModalSubmit() && interaction.customId === "modal_bot_config_qrcodepix") {
            const qrcode_pix = interaction.fields.getTextInputValue('qrcode_pix');


            try {
                
                await Configs.set(`${interaction.guild.id}.ticket.qrcode_pix`, qrcode_pix)
                await interaction.reply({
                    ephemeral: true,
                    embeds: [
                        new Discord.EmbedBuilder()
                            .setColor("White")
                            .setDescription(`**${interaction.user.tag},** Alterei o meu QR Code Pix para:`)
                            .setImage(qrcode_pix)
                            .setFooter({ text: interaction.user.username, iconURL: interaction.user.displayAvatarURL({ dinamyc: true }) })
                    ]
                })
            } catch (error) {
                return interaction.reply({ content: `**❌ | ${interaction.user}, Não foi possível alterar o QR Code Pix!**`, ephemeral: true })
      
            }
        }

        if (interaction.isModalSubmit() && interaction.customId === "modal_ticket") {

            await interaction.reply({content: `🔁 Estamos gerando o seu Ticket...`, ephemeral: true})


            const title = interaction.fields.getTextInputValue('title')
            const description = interaction.fields.getTextInputValue('description') || 'Nenhum.'

          
            try {
                const channel = await interaction.guild.channels.create({
                    name: `🎫-${interaction.user.username}`,
                    type: 0,
                    parent: Configs.get(`${interaction.guild.id}.ticket.category_id`),
                    permissionOverwrites: [
                        {
                            id: interaction.guild.id,
                            deny: ["ViewChannel"]
                        },
                        {
                            id: interaction.user.id,
                            allow: ["ViewChannel", "SendMessages", "AttachFiles", "AddReactions"]
                        },
                        {
                            id: Configs.get(`${interaction.guild.id}.ticket.support_role`),
                            allow: ["ViewChannel", "SendMessages", "AttachFiles", "AddReactions"]
                        }
                    ],
                });
                
   
            db.set(`${interaction.guild.id}.ticket_${channel.id}`, { owner_id: interaction.user.id, title, description})

            interaction.editReply({
                embeds: [
                    new Discord.EmbedBuilder()
                        .setColor(config.embeds_color.embed_success)
                        .setDescription(`<a:h_ponto:1187435653009510510> | Olá ${interaction.user}, Seu ticket criado com sucesso em ${channel}.`),
                ],
                content: ``,
                components: [
                    new Discord.ActionRowBuilder()
                        .addComponents(
                            new Discord.ButtonBuilder()
                                .setEmoji('🔗')
                                .setLabel('Acessar ticket')
                                .setStyle(5)
                                .setURL(`${channel.url}`)
                        )
                ],
                ephemeral: true
            })

            channel.send({
                content: `||${interaction.user} - ${interaction.guild.roles.cache.get(Configs.get(`${interaction.guild.id}.ticket.support_role`))}||`,
                embeds: [
                    new Discord.EmbedBuilder()
                        .setColor(config.embeds_color.embed_invisible)
                        .setAuthor({ name: interaction.guild.name, iconURL: interaction.guild.iconURL({ dynamic: true }) })
                        .setThumbnail(`${interaction.user.displayAvatarURL({ dynamic: true, format: "png", size: 4096 })}`)
                        .setDescription(`> **<:aviso:1187435638501417072> | Usuario: <@${interaction.user.id}>** \n> \n> **<a:MyStore4:1187435695619449003> | Horario: __${moment().utc().tz('America/Sao_Paulo').format('DD/MM/Y - HH:mm:ss')}__** \n> \n> <a:h_ponto:1187435653009510510 **| Informação:** Ola , nos da  Store iremos atender voces o mais rapido possivel entao peço a todos a compreensao e que seja atencioso para fazer de nos a compra , entao peço a todos voces que sejam completos e ja nos dizem qual produto gostaria ! \n> \n> <:seta:1187435664548057138> **| Motivo do ticket:** \n> \`\`\`${title}\`\`\` \n> \n> <a:MyStore4:1187435695619449003>**| Descrição do ticket** \n> \`\`\`${description}\`\`\``)
                ],
                components: [new Discord.ActionRowBuilder()
                    .addComponents(
                        new Discord.ButtonBuilder()
                            .setCustomId("close_ticket")
                            .setEmoji("<a:1124475598698451034:1151669471841366047>")
                            .setLabel("Fechar")
                            .setStyle(4),
                        new Discord.ButtonBuilder()
                            .setCustomId("painel_member")
                            .setEmoji("<:membrosombra:1114985435085668432>")
                            .setLabel("Membro")
                            .setStyle(2),
                        new Discord.ButtonBuilder()
                            .setCustomId("painel_staff")
                            .setEmoji("<:trabemoji:1115300722947391538>")
                            .setLabel("Staff")
                            .setStyle(2),                      
                        new Discord.ButtonBuilder()
                            .setCustomId("assumir_ticket")
                            .setLabel("Assumir Ticket")
                            .setStyle(2)
                            .setEmoji("<a:black7_vs:1182506277293805629>"),
                        new Discord.ButtonBuilder()
                            .setCustomId("painel_sale")
                            .setEmoji("<:MoneyLost7:1151669572139761747>")
                            .setLabel("Pagamento")
                            .setStyle(3),
                    )
                ]
            })
        } catch (error) {
            return interaction.editReply({ content: `**❌ | ${interaction.user}, Não foi possível criar o ticket!**\n🔨 O sistema de ticket ainda não foi configurado`, ephemeral: true });
        }
        }
        
        if (interaction.isButton() && interaction.customId === "close_ticket") {
            const ticket = await db.get(`${interaction.guild.id}.ticket_${interaction.channel.id}`);

            const user = await interaction.guild.members.cache.get(ticket.owner_id)

            if (interaction.user.id !== user.id && !interaction.member.roles.cache.get(Configs.get(`${interaction.guild.id}.ticket.support_role`))) return interaction.reply({
                embeds: [
                    new Discord.EmbedBuilder()
                        .setColor(config.embeds_color.embed_error)
                        .setDescription(`<:Atendente:1187436706824212500> | Você não tem permissão de utilizar esta opção!`)
                ],
                ephemeral: true
            })

            interaction.channel.edit({
                name: `closed-${interaction.user.username}`,
                permissionOverwrites: [
                    {
                        id: interaction.guild.id,
                        deny: ["ViewChannel"],
                    },
                    {
                        id: user.id,
                        deny: ["ViewChannel", "SendMessages", "AttachFiles", "AddReactions"],
                    },
                    {
                        id: Configs.get(`${interaction.guild.id}.ticket.support_role`),
                        allow: ["ViewChannel", "SendMessages", "AttachFiles", "AddReactions"]
                    }
                ]
            })

            user.send({
                embeds: [
                    new Discord.EmbedBuilder()
                        .setColor(config.embeds_color.embed_invisible)
                        .setDescription(`> <:Atendente:1187436706824212500> Olá ${interaction.user}, seu ticket ${interaction.channel} foi fechado, caso tenha alguma dúvida entre em contato com a administração!`)
                        .addFields(
                            { name: '<:Atendente:1187436706824212500> Fechado por', value: `\`\`\`${interaction.user.tag}\`\`\`` },
                            { name: '<:Atendente:1187436706824212500> Data de fechamento', value: `\`\`\`${moment().utc().tz('America/Sao_Paulo').format('DD/MM/Y - HH:mm:ss')}\`\`\`` }
                        )
                ]
            })

            interaction.update({
                embeds: [
                    new Discord.EmbedBuilder()
                        .setColor(config.embeds_color.embed_invisible)
                        .setDescription(`<:Atendente:1187436706824212500> O ticket foi fechado por ${interaction.user}.`)
                ],
                components: [
                    new Discord.ActionRowBuilder()
                        .addComponents(
                            new Discord.ButtonBuilder()
                            .setCustomId("open_ticket")
                       //     .setEmoji("<:emojiticket:1114989994751303824>")
                            .setLabel("Reabrir Ticket")
                            .setStyle(3),
                            new Discord.ButtonBuilder()
                                .setCustomId("delete_ticket")
                           //     .setEmoji("<a:Errado:1187436308742811808>")
                                .setLabel("Deletar")
                                .setStyle(4),
                            new Discord.ButtonBuilder()
                                .setCustomId("painel_member")
                           //     .setEmoji("<:Atendente1:1140796397701050438>")
                                .setLabel("Membro")
                                .setStyle(2)
                                .setDisabled(true),
                            new Discord.ButtonBuilder()
                                .setCustomId("painel_staff")
                            //    .setEmoji("<a:emoji2711:1155657416529166386>")
                                .setLabel("Staff")
                                .setStyle(2)
                                .setDisabled(true),
                            new Discord.ButtonBuilder()
                                .setCustomId("assumir_ticket")
                                .setLabel("Assumir Ticket")
                                .setStyle(2)
                                .setDisabled(true)
                            //    .setEmoji("<a:black7_vs:1182506277293805629>"),                 
                        ),
                        new Discord.ActionRowBuilder()
                        .addComponents(
                            new Discord.ButtonBuilder()
                            .setCustomId("painel_sale")
                        //    .setEmoji("<:1124475593497514074:1155657395079499826>")
                            .setLabel("Pagamento")
                            .setStyle(3)
                            .setDisabled(true)
                        )
                ]
            })
        }

        else if (interaction.isButton() && interaction.customId === "open_ticket") {
            const ticket = await db.get(`${interaction.guild.id}.ticket_${interaction.channel.id}`);

            const user = await interaction.guild.members.cache.get(ticket.owner_id)

            if (interaction.user.id !== user.id && !interaction.member.roles.cache.get(Configs.get(`${interaction.guild.id}.ticket.support_role`))) return interaction.reply({
                embeds: [
                    new Discord.EmbedBuilder()
                        .setColor(config.embeds_color.embed_error)
                        .setDescription(`<a:Errado:1187436308742811808> | Você não tem permissão de utilizar esta opção!`)
                ],
                ephemeral: true
            })

            interaction.channel.edit({
                name: `🎫-${interaction.user.username}`,
                permissionOverwrites: [
                    {
                        id: interaction.guild.id,
                        deny: ["ViewChannel"],
                    },
                    {
                        id: user.id,
                        allow: ["ViewChannel", "SendMessages", "AttachFiles", "AddReactions"],
                    },
                    {
                        id: Configs.get(`${interaction.guild.id}.ticket.support_role`),
                        allow: ["ViewChannel", "SendMessages", "AttachFiles", "AddReactions"]
                    }
                ]
            })

            user.send({
                embeds: [
                    new Discord.EmbedBuilder()
                        .setColor(config.embeds_color.embed_invisible)
                        .setDescription(`> <:anuncio:1187436189054140547> Olá ${interaction.user}, seu ticket ${interaction.channel} foi aberto, caso tenha alguma dúvida entre em contato com a administração!`)
                        .addFields(
                            { name: '<:anuncio:1187436189054140547> aberto por', value: `\`\`\`${interaction.user.tag}\`\`\`` },
                            { name: '<a:Errado:1187436308742811808> Data de fechamento', value: `\`\`\`${moment().utc().tz('America/Sao_Paulo').format('DD/MM/Y - HH:mm:ss')}\`\`\`` }
                        )
                ]
            })

            interaction.update({
                embeds: [
                    new Discord.EmbedBuilder()
                        .setColor(config.embeds_color.embed_invisible)
                        .setDescription(`> <:aviso:1187435638501417072> **| Usuario: <@${user}>** \n> \n> **<a:relogio:1187435721401831545> | Horario: ${moment().utc().tz('America/Sao_Paulo').format('DD/MM/Y - HH:mm:ss')}** \n> \n> <:blue_seta21:1187436195928616960>** | Informação:** Ola , Esse ticket foi reaberto , caso ainda queria o produto ou resolver alguma duvida so deixar a abaixo !  \n> \n> <a:Correto:1187436224164675727>**| Ticket Aberto Por: <@${interaction.user.id}>**`)
                ],
                components: [new Discord.ActionRowBuilder()
                    .addComponents(
                        new Discord.ButtonBuilder()
                            .setCustomId("close_ticket")
                            .setEmoji("<a:1124475598698451034:1151669471841366047>")
                            .setLabel("Fechar")
                            .setStyle(4),
                        new Discord.ButtonBuilder()
                            .setCustomId("painel_member")
                            .setEmoji("<:membrosombra:1114985435085668432>")
                            .setLabel("Membro")
                            .setStyle(2),
                        new Discord.ButtonBuilder()
                            .setCustomId("painel_staff")
                            .setEmoji("<:trabemoji:1115300722947391538>")
                            .setLabel("Staff")
                            .setStyle(2),
                            new Discord.ButtonBuilder()
                            .setCustomId("assumir_ticket")
                            .setLabel("Assumir Ticket")
                            .setStyle(2)
                            .setEmoji("<a:black7_vs:1182506277293805629>"),
                        new Discord.ButtonBuilder()
                            .setCustomId("painel_sale")
                            .setEmoji("<:1124475593497514074:1155657395079499826>")
                            .setLabel("Pagamento")
                            .setStyle(3)
                    )
                ]
            })
        } 
        
        
        
        
        
        else if (interaction.isButton() && interaction.customId === "painel_member") {
            const ticket = await db.get(`${interaction.guild.id}.ticket_${interaction.channel.id}`)

            const user = await interaction.guild.members.cache.get(ticket.owner_id)

            if (interaction.user.id !== user.id) return interaction.reply({
                embeds: [
                    new Discord.EmbedBuilder()
                        .setColor(config.embeds_color.embed_error)
                        .setDescription(`<:ConfigSupp:1182368741892309032> | Você não tem permissão para abrir está função, somente o dono do ticket.`)
                ],
                ephemeral: true
            })

            interaction.reply({
                embeds: [
                    new Discord.EmbedBuilder()
                        .setColor(config.embeds_color.embed_invisible)
                        .setDescription(`<:ConfigSupp:1182368741892309032> | Painel Membro aberto com sucesso, escolha uma das opções abaixo:`)
                ],
                components: [
                    new Discord.ActionRowBuilder()
                        .addComponents(
                            new Discord.StringSelectMenuBuilder()
                                .setCustomId('options_member')
                                .setPlaceholder('Escolha uma opção!')
                                .addOptions(
                                    { label: 'Criar call', value: `create_call`, emoji:'<:celular1:1140783017762230404>' },
                                    { label: 'Deletar call', value: `delete_call`, emoji:'<:lixeiravermelha:1122639300924801144>' },
                                    { label: 'Adicionar usuário', value: `add_user`, emoji:'<:mais:1114987707152732172>' },
                                    { label: 'Remover usuário', value: `remove_user`, emoji:'<:menos:1114987708541059092>' },
                                    { label: 'Salvar logs', value: `transcript`, emoji:'<:backup:1140779136542064710>' },
                                    { label: 'Notificar Staff', value: `notify_staff`, emoji:'<a:1124475573511651398:1151669467345072169>' }
                                )
                        )
                ],
                ephemeral: true
            })
        } 
        
        
        else if (interaction.isStringSelectMenu() && interaction.customId === "options_member") {
            const ticket = await db.get(`${interaction.guild.id}.ticket_${interaction.channel.id}`);
            const user = await interaction.guild.members.cache.get(ticket.owner_id)

            const option = interaction.values[0];

            if (option === "create_call") {
                const channel_find = await interaction.guild.channels.cache.find(c => c.name === `📞-${interaction.user.username.toLowerCase().replace(/ /g, '-')}`)

                if (channel_find) return interaction.update({
                    embeds: [
                        new Discord.EmbedBuilder()
                            .setColor(config.embeds_color.embed_error)
                            .setDescription(`❌ | Você já possui uma call aberta em ${channel_find}`)
                    ],
                    components: [
                        new Discord.ActionRowBuilder()
                            .addComponents(
                                new Discord.ButtonBuilder()
                                    .setStyle(5)
                                    .setLabel('Entrar na call')
                                    .setURL(channel_find.url)
                            )
                    ],
                    ephemeral: true
                })

                const channel = await interaction.guild.channels.create({
                    name: `📞-${interaction.user.username.toLowerCase().replace(/ /g, '-')}`,
                    type: 2,
                    parent: Configs.get(`${interaction.guild.id}.ticket.category_id`),
                    permissionOverwrites: [
                        {
                            id: interaction.guild.id,
                            deny: ["ViewChannel"],
                        },
                        {
                            id: interaction.user.id,
                            allow: ["Connect", "ViewChannel"],
                        },
                        {
                            id: Configs.get(`${interaction.guild.id}.ticket.support_role`),
                            allow: ["Connect", "ViewChannel"],
                        },
                    ]
                })

                interaction.update({
                    embeds: [
                        new Discord.EmbedBuilder()
                            .setColor(config.embeds_color.embed_success)
                            .setDescription(`<a:emoji2711:1151669542112739348> | Call criada com sucesso em ${channel}`)
                    ],
                    components: [
                        new Discord.ActionRowBuilder()
                            .addComponents(
                                new Discord.ButtonBuilder()
                                    .setStyle(5)
                                    .setLabel('Entrar na call')
                                    .setURL(channel.url)
                            )
                    ],
                    ephemeral: true,
                })
            } else if (option === "delete_call") {
                const channel_find = await interaction.guild.channels.cache.find(c => c.name === `📞-${interaction.user.username.toLowerCase().replace(/ /g, '-')}`)

                if (!channel_find) return interaction.update({
                    embeds: [
                        new Discord.EmbedBuilder()
                            .setColor(config.embeds_color.embed_error)
                            .setDescription(`<:ConfigSupp:1182368741892309032> | Você não nenhuma possui uma call aberta!`)
                    ],
                    components: [],
                    ephemeral: true
                })

                await channel_find.delete();

                interaction.update({
                    embeds: [
                        new Discord.EmbedBuilder()
                            .setColor(config.embeds_color.embed_success)
                            .setDescription(`<:ConfigSupp:1182368741892309032> | Call deletada com sucesso!`)
                    ],
                    components: [],
                    ephemeral: true
                })
            } else if (option === "add_user") {
                interaction.update({
                    embeds: [
                        new Discord.EmbedBuilder()
                            .setColor(config.embeds_color.embed_invisible)
                            .setDescription(`👤 | Marce ou envie o ID do usuário que você deseja adicionar!`)
                    ],
                    components: [],
                    ephemeral: true
                })

                const filter = i => i.member.id === interaction.user.id;
                const collector = interaction.channel.createMessageCollector({ filter });

                collector.on('collect', async (collect) => {
                    const user_content = await collect.content;
                    collect.delete()

                    const user_collected = interaction.guild.members.cache.get(user_content);

                    if (!user_collected) return interaction.editReply({
                        embeds: [
                            new Discord.EmbedBuilder()
                                .setColor(config.embeds_color.embed_error)
                                .setDescription(`<a:Errado:1187436308742811808> | Não foi possível encontrar o usuário \`${user_content}\`, tente novamente!`)
                        ],
                        components: [],
                        ephemeral: true
                    })

                    if (interaction.channel.permissionsFor(user_collected.id).has("ViewChannel")) return interaction.editReply({
                        embeds: [
                            new Discord.EmbedBuilder()
                                .setColor(config.embeds_color.embed_error)
                                .setDescription(`<a:Errado:1187436308742811808> | O usuário ${user_collected}(\`${user_collected.id}\`) já possui acesso ao ticket!`)
                        ],
                        components: [],
                        ephemeral: true
                    })

                    await interaction.channel.edit({
                        permissionOverwrites: [
                            {
                                id: interaction.guild.id,
                                deny: ["ViewChannel"],
                            },
                            {
                                id: user.id,
                                allow: ["ViewChannel", "SendMessages", "AttachFiles", "AddReactions", "ReadMessageHistory"],
                            },
                            {
                                id: user_collected.id,
                                allow: ["ViewChannel", "SendMessages", "AttachFiles", "AddReactions", "ReadMessageHistory"],
                            },
                            {
                                id: Configs.get(`${interaction.guild.id}.ticket.support_role`),
                                allow: ["ViewChannel", "SendMessages", "AttachFiles", "AddReactions", "ReadMessageHistory"],
                            },
                        ]
                    })

                    interaction.editReply({
                        embeds: [
                            new Discord.EmbedBuilder()
                                .setColor(config.embeds_color.embed_success)
                                .setDescription(`<a:MyStore4:1187435695619449003> | O usuário ${user_collected}(\`${user_collected.id}\`) foi adicionado com sucesso!`)
                        ],
                        components: [],
                        ephemeral: true
                    })

                    collector.stop()
                });
            }else if (option === "notify_staff") {
                const supportRoleId = (Configs.get(`${interaction.guild.id}.ticket.support_role`));
                const supportRole = interaction.guild.roles.cache.get(supportRoleId);
                const embed1 = new Discord.EmbedBuilder()
                .setDescription(`O Usuario <@${interaction.user.id}> está esperando no ticket: ${interaction.channel}`)
                .setColor(config.embeds_color.embed_success);
                const components = new Discord.ActionRowBuilder()
                        .addComponents(
                            new Discord.ButtonBuilder()
                                .setStyle(5)
                                .setLabel('Ticket')
                                .setURL(interaction.channel.url)
                        )
              
                if (!supportRole) {
                  return interaction.reply('Função de suporte não encontrada. Verifique a configuração.');
                }
              
                // Envia a mensagem para cada usuário com o cargo de suporte
                interaction.guild.members.cache
                  .filter((member) => member.roles.cache.has(supportRoleId))
                  .each(async (member) => {
                    try {
                      const user = await member.user.createDM();
                      await user.send({ embeds:[embed1], components:[components] });
                    } catch (error) {
                      console.error(`Erro ao enviar a mensagem privada para ${member.user.tag}: ${error}`);
                    }
                  });
              
                await interaction.reply({
                  content: ` <a:MyStore4:1187435695619449003> |** <@${interaction.user.id}> Os administradores foram notificado com sucesso**`,
                  ephemeral: true, // A resposta será visível somente para o usuário que executou o comando
                });
            }  else if (option === "remove_user") {
                interaction.update({
                    embeds: [
                        new Discord.EmbedBuilder()
                            .setColor(config.embeds_color.embed_invisible)
                            .setDescription(`👤 | Marce ou envie o ID do usuário que você deseja remover!`)
                    ],
                    components: [],
                    ephemeral: true
                })

                const filter = i => i.member.id === interaction.user.id;
                const collector = interaction.channel.createMessageCollector({ filter });

                collector.on('collect', async (collect) => {
                    const user_content = await collect.content;
                    collect.delete()

                    const user_collected = interaction.guild.members.cache.get(user_content);

                    if (!user_collected) return interaction.editReply({
                        embeds: [
                            new Discord.EmbedBuilder()
                                .setColor(config.embeds_color.embed_error)
                                .setDescription(`<a:MyStore4:1187435695619449003> | Não foi possível encontrar o usuário \`${user_content}\`, tente novamente!`)
                        ],
                        components: [],
                        ephemeral: true
                    })

                    if (!interaction.channel.permissionsFor(user_collected.id).has("ViewChannel")) return interaction.editReply({
                        embeds: [
                            new Discord.EmbedBuilder()
                                .setColor(config.embeds_color.embed_error)
                                .setDescription(`<a:MyStore4:1187435695619449003> | O usuário ${user_collected}(\`${user_collected.id}\`) não possui acesso ao ticket!`)
                        ],
                        components: [],
                        ephemeral: true
                    })

                    await interaction.channel.edit({
                        permissionOverwrites: [
                            {
                                id: interaction.guild.id,
                                deny: ["ViewChannel"],
                            },
                            {
                                id: user_collected.id,
                                denny: ["ViewChannel"],
                            },
                            {
                                id: user.id,
                                allow: ["ViewChannel", "SendMessages", "AttachFiles", "AddReactions", "ReadMessageHistory"],
                            },
                            {
                                id: Configs.get(`${interaction.guild.id}.ticket.support_role`),
                                allow: ["ViewChannel", "SendMessages", "AttachFiles", "AddReactions", "ReadMessageHistory"],
                            },
                        ]
                    })

                    interaction.editReply({
                        embeds: [
                            new Discord.EmbedBuilder()
                                .setColor(config.embeds_color.embed_success)
                                .setDescription(`<a:emoji2711:1151669542112739348> | O usuário ${user_collected}(\`${user_collected.id}\`) foi removido com sucesso!`)
                        ],
                        components: [],
                        ephemeral: true
                    })

                    collector.stop()
                });
            } else if (option === "transcript") {
                await interaction.update({
                    embeds: [
                        new Discord.EmbedBuilder()
                            .setColor(config.embeds_color.embed_invisible)
                            .setDescription(`<:Correto1:1140796433553948692> Salvando logs do ticket ${interaction.channel}, aguarde um pouco...`)
                    ],
                    components: [],
                    ephemeral: true
                })

                let output = interaction.channel.messages.cache.filter(m => m.author.bot !== true).map(m =>
                    `${new Date(m.createdTimestamp).toLocaleString('pt-BR')}-${m.author.username}#${m.author.discriminator}: ${m.attachments.size > 0 ? m.attachments.first().proxyURL : m.content}`
                ).reverse().join('\n');

                if (output.length < 1) output = "Nenhuma Mensagem Enviada"

                try {
                    response = await sourcebin.create({
                        title: `Histórico do ticket: ${interaction.channel.name}`,
                        description: `Copyright ©`,
                        files: [
                            {
                                content: output,
                                language: 'text',
                            },
                        ],
                    });
                } catch (e) {
                    return interaction.editReply({
                        embeds: [
                            new Discord.EmbedBuilder()
                                .setColor(config.embeds_color.embed_error)
                                .setDescription(`<a:Errado:1187436308742811808> | Ocorreu um erro ao salvar as logs do ticket ${interaction.channel}, tente novamente!`)
                        ],
                        components: [],
                        ephemeral: true
                    })
                }

                await interaction.user.send({
                    embeds: [
                        new Discord.EmbedBuilder()
                            .setColor(config.embeds_color.embed_invisible)
                            .setTitle(`<:Atendente:1187436706824212500> Historico de mensagens do ticket`)
                            .setThumbnail(interaction.guild.iconURL({ dynamic: true }))
                            .addFields(
                                {
                                    name: '<:Atendente:1187436706824212500> Canal:',
                                    value: `\`\`\`${interaction.channel.name}\`\`\``,
                                    inline: false
                                },
                                {
                                    name: '<:Atendente:1187436706824212500>  Protocolo:',
                                    value: `\`\`\`${interaction.channel.id}\`\`\``,
                                    inline: true
                                },
                                {
                                    name: '<:Atendente:1187436706824212500>  Data de emissão',
                                    value: `\`\`\`${moment().utc().tz('America/Sao_Paulo').format('DD/MM/Y - HH:mm:ss')}\`\`\``
                                },
                            )
                    ],
                    components: [
                        new Discord.ActionRowBuilder()
                            .addComponents(
                                new Discord.ButtonBuilder()
                                    .setStyle(5)
                                    .setEmoji('<:Atendente:1187436706824212500>')
                                    .setLabel('Ir para logs')
                                    .setURL(response.url)
                            )
                    ]
                })

                interaction.editReply({
                    embeds: [
                        new Discord.EmbedBuilder()
                            .setColor(config.embeds_color.embed_invisible)
                            .setDescription(`<a:emoji2711:1151669542112739348> | As logs do ticket ${interaction.channel} foram enviadas em seu privado!`)
                    ],
                    components: [],
                    ephemeral: true
                })
            }
        } else if (interaction.isButton() && interaction.customId === "painel_staff") {
            if (!interaction.member.roles.cache.get(Configs.get(`${interaction.guild.id}.ticket.support_role`))) return interaction.reply({
                embeds: [
                    new Discord.EmbedBuilder()
                        .setColor(config.embeds_color.embed_error)
                        .setDescription(`<:Atendente:1187436706824212500> | Você não tem permissão para abrir está função, somente a administração.`)
                ],
                ephemeral: true
            })

            interaction.reply({
                embeds: [
                    new Discord.EmbedBuilder()
                        .setColor(config.embeds_color.embed_invisible)
                        .setDescription(`<a:MyStore4:1187435695619449003> | Staff aberto com sucesso, escolha uma das opções abaixo:`)
                ],
                components: [
                    new Discord.ActionRowBuilder()
                        .addComponents(
                            new Discord.StringSelectMenuBuilder()
                                .setCustomId('options_staff')
                                .setPlaceholder('Escolha uma opção!')
                                .addOptions(
                                    { label: 'Salvar logs', value: `transcript`, emoji:'<:emjPastHurley:1124475544357052498>', },
                                    { label: 'Deletar ticket', value: `delete_ticket`, emoji:'<:lixooo:1115290020207673344>' },
                                    { label: 'notificar usuario', value: `notify_user`, emoji:'<a:1124475573511651398:1151669467345072169>' },
                                )
                        )
                ],
                ephemeral: true
            })
        } else if (interaction.isStringSelectMenu() && interaction.customId === "options_staff") {
            const ticket = await db.get(`${interaction.guild.id}.ticket_${interaction.channel.id}`);
            const user = await interaction.guild.members.cache.get(ticket.owner_id)

            const option = interaction.values[0];

            if (option === "notify_user") {
                await user.send({
                    embeds: [
                        new Discord.EmbedBuilder()
                            .setColor(config.embeds_color.embed_invisible)
                            .setDescription(`** <a:MyStore4:1187435695619449003> Seu Ticket Foi Respondido estamos esperando sua resposta ! **${interaction.channel} , Clique ao atalho abaixo !`)
                    ],
                    components: [
                        new Discord.ActionRowBuilder()
                            .addComponents(
                                new Discord.ButtonBuilder()
                                    .setStyle(5)
                                    .setLabel('Ir para ticket')
                                    .setURL(interaction.channel.url)
                            )
                    ]
                })

                interaction.update({
                    embeds: [
                        new Discord.EmbedBuilder()
                            .setColor(config.embeds_color.embed_success)
                            .setDescription(`<a:MyStore4:1187435695619449003> | O usuário ${user} foi notificado com sucesso!`)
                    ],
                    components: [],
                    ephemeral: true
                })
            } else if (option === "transcript") {
                await interaction.update({
                    embeds: [
                        new Discord.EmbedBuilder()
                            .setColor(config.embeds_color.embed_invisible)
                            .setDescription(`<a:Check:1187436204560494702> Salvando logs do ticket ${interaction.channel}, aguarde um pouco...`)
                    ],
                    components: [],
                    ephemeral: true
                })

                let output = interaction.channel.messages.cache.filter(m => m.author.bot !== true).map(m =>
                    `${new Date(m.createdTimestamp).toLocaleString('pt-BR')}-${m.author.username}#${m.author.discriminator}: ${m.attachments.size > 0 ? m.attachments.first().proxyURL : m.content}`
                ).reverse().join('\n');

                if (output.length < 1) output = "Nenhuma conversa aqui :)"

                try {
                    response = await sourcebin.create({
                        title: `Histórico do ticket: ${interaction.channel.name}`,
                        description: `Copyright ©`,
                        files: [
                            {
                                content: output,
                                language: 'text',
                            },
                        ],
                    });
                } catch (e) {
                    return interaction.editReply({
                        embeds: [
                            new Discord.EmbedBuilder()
                                .setColor(config.embeds_color.embed_error)
                                .setDescription(`<a:Errado:1187436308742811808> | Ocorreu um erro ao salvar as logs do ticket ${interaction.channel}, tente novamente!`)
                        ],
                        components: [],
                        ephemeral: true
                    })
                }

                await interaction.user.send({
                    embeds: [
                        new Discord.EmbedBuilder()
                            .setColor(config.embeds_color.embed_invisible)
                            .setTitle(`<:Atendente:1187436706824212500> |  Historico de mensagens do ticket`)
                            .setThumbnail(interaction.guild.iconURL({ dynamic: true }))
                            .addFields(
                                {
                                    name: '<:Atendente:1187436706824212500> | > Canal:',
                                    value: `\`\`\`${interaction.channel.name}\`\`\``,
                                    inline: false
                                },
                                {
                                    name: '<:Atendente:1187436706824212500> |  Protocolo:',
                                    value: `\`\`\`${interaction.channel.id}\`\`\``,
                                    inline: true
                                },
                                {
                                    name: '<:Atendente:1187436706824212500> |  Data de emissão',
                                    value: `\`\`\`${moment().utc().tz('America/Sao_Paulo').format('DD/MM/Y - HH:mm:ss')}\`\`\``
                                },
                            )
                    ],
                    components: [
                        new Discord.ActionRowBuilder()
                            .addComponents(
                                new Discord.ButtonBuilder()
                                    .setStyle(5)
                                    .setEmoji('<:Atendente:1187436706824212500> | ')
                                    .setLabel('Ir para logs')
                                    .setURL(response.url)
                            )
                    ]
                })

                interaction.editReply({
                    embeds: [
                        new Discord.EmbedBuilder()
                            .setColor(config.embeds_color.embed_invisible)
                            .setDescription(`<:Atendente:1187436706824212500> |  | As logs do ticket ${interaction.channel} foram enviadas em seu privado!`)
                    ],
                    components: [],
                    ephemeral: true
                })
            } else if (option === "delete_ticket") {
                await interaction.update({
                    embeds: [
                        new Discord.EmbedBuilder()
                            .setColor(config.embeds_color.embed_invisible)
                            .setDescription(`<a:MyStore4:1187435695619449003> | Apagando ticket em 5 segundos...`)
                    ],
                    components: [],
                    ephemeral: true
                })

                for (let i = 4; i >= 1; i--) {
                    await new Promise(resolve => setTimeout(resolve, 1000));

                    interaction.editReply({
                        embeds: [
                            new Discord.EmbedBuilder()
                                .setColor(config.embeds_color.embed_invisible)
                                .setDescription(`<a:MyStore4:1187435695619449003> | Apagando ticket em ${i} segundos...`)
                        ],
                        components: [],
                        ephemeral: true
                    });
                }

                let output = interaction.channel.messages.cache.filter(m => m.author.bot !== true).map(m =>
                    `${new Date(m.createdTimestamp).toLocaleString('pt-BR')}-${m.author.username}#${m.author.discriminator}: ${m.attachments.size > 0 ? m.attachments.first().proxyURL : m.content}`
                ).reverse().join('\n');

                if (output.length < 1) output = "Nenhuma conversa aqui :)"

                try {
                    response = await sourcebin.create({
                        title: `Histórico do ticket: ${interaction.channel.name}`,
                        description: `Copyright ©`,
                        files: [
                            {
                                content: output,
                                language: 'text',
                            },
                        ],
                    });
                } catch (e) {
                    return interaction.editReply({
                        embeds: [
                            new Discord.EmbedBuilder()
                                .setColor(config.embeds_color.embed_error)
                                .setDescription(`<:emojilixo:1187436306037493835> | Ocorreu um erro ao salvar as logs do ticket ${interaction.channel}, tente novamente!`)
                        ],
                        components: [],
                        ephemeral: true
                    })
                }

                await interaction.user.send({
                    embeds: [
                        new Discord.EmbedBuilder()
                            .setColor(config.embeds_color.embed_invisible)
                            .setDescription(`Seu ticket foi deletado por ${interaction.user}, para mais informações entre em contato com a administração!`),
                        new Discord.EmbedBuilder()
                            .setColor(config.embeds_color.embed_invisible)
                            .setTitle(`<:Atendente:1187436706824212500> |  Historico de mensagens do ticket`)
                            .setThumbnail(interaction.guild.iconURL({ dynamic: true }))
                            .addFields(
                                {
                                    name: '<:Atendente:1187436706824212500> |  Canal:',
                                    value: `\`\`\`${interaction.channel.name}\`\`\``,
                                    inline: false
                                },
                                {
                                    name: '<:Atendente:1187436706824212500> |  Protocolo:',
                                    value: `\`\`\`${interaction.channel.id}\`\`\``,
                                    inline: true
                                },
                                {
                                    name: '<:Atendente:1187436706824212500> |  Data de emissão',
                                    value: `\`\`\`${moment().utc().tz('America/Sao_Paulo').format('DD/MM/Y - HH:mm:ss')}\`\`\``
                                },
                            )
                    ],
                    components: [
                        new Discord.ActionRowBuilder()
                            .addComponents(
                                new Discord.ButtonBuilder()
                                    .setStyle(5)
                                    .setEmoji('<:Atendente:1187436706824212500> | ')
                                    .setLabel('Ir para logs')
                                    .setURL(response.url)
                            )
                    ]
                })

                const channel_send = interaction.guild.channels.cache.get(Configs.get(`${interaction.guild.id}.ticket.channel_logs`))
                await channel_send.send({
                    embeds: [
                        new Discord.EmbedBuilder()
                            .setColor(config.embeds_color.embed_invisible)
                            .setTitle(`<:Atendente:1187436706824212500> |  Historico de mensagens do ticket ${interaction.channel.name.replace('closed-', '')}`)
                            .setThumbnail(interaction.guild.iconURL({ dynamic: true }))
                            .addFields(
                                {
                                    name: '<:Atendente:1187436706824212500> |  Canal:',
                                    value: `\`\`\`${interaction.channel.name}\`\`\``,
                                    inline: false
                                },
                                {
                                    name: '<:Atendente:1187436706824212500> |  Protocolo:',
                                    value: `\`\`\`${interaction.channel.id}\`\`\``,
                                    inline: true
                                },
                                {
                                    name: '<:Atendente:1187436706824212500> |  Data de emissão',
                                    value: `\`\`\`${moment().utc().tz('America/Sao_Paulo').format('DD/MM/Y - HH:mm:ss')}\`\`\``
                                },
                            )
                    ],
                    components: [
                        new Discord.ActionRowBuilder()
                            .addComponents(
                                new Discord.ButtonBuilder()
                                    .setStyle(5)
                                    .setEmoji('<:Atendente:1187436706824212500> | ')
                                    .setLabel('Ir para logs')
                                    .setURL(response.url)
                            )
                    ]
                })
                interaction.channel.delete();
            }
        } if (interaction.isButton() && interaction.customId === "assumir_ticket") {
            const ticket = await db.get(`${interaction.guild.id}.ticket_${interaction.channel.id}`);
            const user = await interaction.guild.members.cache.get(ticket.owner_id);
            const title = (ticket.title)
            const description = (ticket.description)
            const staffRoleName = (Configs.get(`${interaction.guild.id}.ticket.support_role`));
            const member = interaction.member;
            const isStaff = member.roles.cache.some(role => role.id === staffRoleName);
            const staffassumido = interaction.user.id
            ticketAssumedBy.set(interaction.channel.id, interaction.user.id);

    if (isStaff){
        await user.send({
        embeds: [
            new Discord.EmbedBuilder()
                .setColor(config.embeds_color.embed_invisible)
                .setDescription(`<a:MyStore4:1187435695619449003> O Adiministrador <@${interaction.user.id}> assumiu o ticket ${interaction.channel}`)
        ],
        components: [
            new Discord.ActionRowBuilder()
                .addComponents(
                    new Discord.ButtonBuilder()
                        .setEmoji('🔗')
                        .setLabel('Acessar ticket')
                        .setStyle(5)
                        .setURL(`${interaction.channel.url}`)
                )
        ]
    })
    
    interaction.channel.send({
        embeds:[
        new Discord.EmbedBuilder()
            .setDescription(`<a:MyStore4:1187435695619449003> O Adiministrador <@${interaction.user.id}> Assumiu esse ticket! ${user}`)
            .setColor(config.embeds_color.embed_invisible)
        ]
    })


    interaction.update({
        embeds: [
            new Discord.EmbedBuilder()
                .setColor(config.embeds_color.embed_invisible)
                .setAuthor({ name: interaction.guild.name, iconURL: interaction.guild.iconURL({ dynamic: true }) })
                .setThumbnail(`${interaction.user.displayAvatarURL({ dynamic: true, format: "png", size: 4096 })}`)
                .setDescription(`> **<:aviso:1187435638501417072> | Usuario: <@${interaction.user.id}>** \n> \n> **<a:MyStore4:1187435695619449003> | Horario: ${moment().utc().tz('America/Sao_Paulo').format('DD/MM/Y - HH:mm:ss')}** \n> \n> <a:MyStore4:1187435695619449003>**| Informação:** Ola este é o seu ticket, aguarde alguns instantes que algum adiministrador ira atender você, caso queira, solicite o botão chamar adm \n> \n> <a:black7_vs:1182506277293805629> **| Motivo do ticket:** \n> \`\`\`${title}\`\`\` \n> \n> <:Ping:1182368942543622164> **| Descrição do ticket** \n> \`\`\`${description}\`\`\`\n> \n> **<:Atendente:1187436706824212500> | Administrador que esta responsavel pelo ticket:** <@${interaction.user.id}>`)
        ],
        components: [
            new Discord.ActionRowBuilder()
                .addComponents(
                    new Discord.ButtonBuilder()
                        .setCustomId("close_ticket")
                        .setEmoji("<a:1124475598698451034:1151669471841366047>")
                        .setLabel("Fechar")
                        .setStyle(4),
                    new Discord.ButtonBuilder()
                        .setCustomId("painel_member")
                        .setEmoji("<:membrosombra:1114985435085668432>")
                        .setLabel("Membro")
                        .setStyle(2),
                    new Discord.ButtonBuilder()
                        .setCustomId("painel_staff")
                        .setEmoji("<:trabemoji:1115300722947391538>")
                        .setLabel("Staff")
                        .setStyle(2),
                    new Discord.ButtonBuilder()
                    .setCustomId("cham_stafi")
                    .setLabel("Chamar Adm")
                    .setStyle(2)
                    .setEmoji("<:ConfigSupp:1182368741892309032>"),
                    new Discord.ButtonBuilder()
                        .setCustomId("painel_sale")
                        .setEmoji("<a:MyStore4:1187435695619449003>")
                        .setLabel("Pagamento")
                        .setStyle(3)

                )
        ],
        ephemeral: false
    });  
    }

} if (interaction.isButton() && interaction.customId === "cham_stafi"){
    const ticketOwnerId = ticketAssumedBy.get(interaction.channel.id);
    const staffass = await interaction.guild.members.fetch(ticketOwnerId);

    await staffass.send({
        embeds: [
            new Discord.EmbedBuilder()
                .setColor(config.embeds_color.embed_invisible)
                .setDescription(`<a:MyStore4:1187435695619449003> O usuario <@${interaction.user.id}> está te chamando no ticket: ${interaction.channel}`)
        ],
        components: [
            new Discord.ActionRowBuilder()
                .addComponents(
                    new Discord.ButtonBuilder()
                        .setEmoji('🔗')
                        .setLabel('ir para o ticket')
                        .setStyle(5)
                        .setURL(`${interaction.channel.url}`)
                )
        ]
    })}
    else if (interaction.isButton() && interaction.customId === "painel_sale") {
            interaction.reply({
                embeds: [
                    new Discord.EmbedBuilder()
                        .setColor(config.embeds_color.embed_invisible)
                        .setDescription(`<a:MyStore4:1187435695619449003> | Painel Pagamento aberto com sucesso, escolha uma das opções abaixo:`)
                ],
                components: [
                    new Discord.ActionRowBuilder()
                        .addComponents(
                            new Discord.StringSelectMenuBuilder()
                                .setCustomId('options_sales')
                                .setPlaceholder('Escolha uma opção!')
                                .addOptions(
                                    { label: 'PIX', value: `pix`, emoji:'<:emojipixxxx:1114988439868289035>' },
                                    { label: 'QR CODE', value: `qrcode`, emoji:'<:qrcode:1119775633417969745>' },
                                )
                        )
                ],
                ephemeral: true
            })
        } else if (interaction.isStringSelectMenu() && interaction.customId === "options_sales") {
            const option = interaction.values[0];

            if (option === "pix") {
                interaction.update({
                    embeds: [
                        new Discord.EmbedBuilder()
                            .setColor(config.embeds_color.embed_invisible)
                            .setDescription(`Abra a camera de seu celular e aponte para o qrcode.`)
                            .addFields(
                                { name: '<a:h_ponto:1187435653009510510> Chave pix', value: `\`\`\`${Configs.get(`${interaction.guild.id}.ticket.chave_pix`) !== null ? Configs.get(`${interaction.guild.id}.ticket.chave_pix`) : "Ainda não configurada"}\`\`\`` }
                            )
                            .setImage(Configs.get(`${interaction.guild.id}.ticket.qrcode_pix`))
                    ],
                    components: [],
                    ephemeral: true
                })
            } else if (option === "qrcode") {
                interaction.update({
                    embeds: [
                        new Discord.EmbedBuilder()
                            .setColor(config.embeds_color.embed_invisible)
                            .setDescription(`Abra a camera de seu celular e aponte para o qrcode.`)
                            .addFields(
                                { name: '<a:h_ponto:1187435653009510510> Chave pix', value: `\`\`\`${Configs.get(`${interaction.guild.id}.ticket.chave_pix`) !== null ? Configs.get(`${interaction.guild.id}.ticket.chave_pix`) : "Ainda não configurada"}\`\`\`` }
                            )
                            .setImage(Configs.get(`${interaction.guild.id}.ticket.qrcode_pix`))
                    ],
                    components: [],
                    ephemeral: true
                })
            }
        } else if (interaction.isButton() && interaction.customId === "delete_ticket") {
            const ticket = await db.get(`${interaction.guild.id}.ticket_${interaction.channel.id}`);

            const user = await interaction.guild.members.cache.get(ticket.owner_id)


            await interaction.update({
                embeds: [
                    new Discord.EmbedBuilder()
                        .setColor(config.embeds_color.embed_invisible)
                        .setDescription(`<a:MyStore4:1187435695619449003> | Apagando ticket em 5 segundos...`)
                ],
                components: [],
            })

            for (let i = 4; i >= 1; i--) {
                await new Promise(resolve => setTimeout(resolve, 1000));

                interaction.editReply({
                    embeds: [
                        new Discord.EmbedBuilder()
                            .setColor(config.embeds_color.embed_invisible)
                            .setDescription(`<a:MyStore4:1187435695619449003> | Apagando ticket em ${i} segundos...`)
                    ],
                    components: [],
                });
            }

            let output = interaction.channel.messages.cache.filter(m => m.author.bot !== true).map(m =>
                `${new Date(m.createdTimestamp).toLocaleString('pt-BR')}-${m.author.username}#${m.author.discriminator}: ${m.attachments.size > 0 ? m.attachments.first().proxyURL : m.content}`
            ).reverse().join('\n');

            if (output.length < 1) output = "Nenhuma conversa aqui :)"

            try {
                response = await sourcebin.create({
                    title: `Histórico do ticket: ${interaction.channel.name}`,
                    description: `Copyright ©`,
                    files: [
                        {
                            content: output,
                            language: 'text',
                        },
                    ],
                });
            } catch (e) {
                return interaction.editReply({
                    embeds: [
                        new Discord.EmbedBuilder()
                            .setColor(config.embeds_color.embed_error)
                            .setDescription(`<:emojilixo:1187436306037493835> | Ocorreu um erro ao salvar as logs do ticket ${interaction.channel}, tente novamente!`)
                    ],
                    components: [],
                    ephemeral: true
                })
            }

            await user.send({
                embeds: [
                    new Discord.EmbedBuilder()
                        .setColor(config.embeds_color.embed_invisible)
                        .setDescription(`Seu ticket foi deletado por ${interaction.user}, para mais informações entre em contato com a administração!`),
                    new Discord.EmbedBuilder()
                        .setColor(config.embeds_color.embed_invisible)
                        .setTitle(`<:Atendente:1187436706824212500> |  Historico de mensagens do ticket`)
                        .setThumbnail(interaction.guild.iconURL({ dynamic: true }))
                        .addFields(
                            {
                                name: '<:Atendente:1187436706824212500> |  Canal:',
                                value: `\`\`\`${interaction.channel.name}\`\`\``,
                                inline: false
                            },
                            {
                                name: '<:Atendente:1187436706824212500> |  Protocolo:',
                                value: `\`\`\`${interaction.channel.id}\`\`\``,
                                inline: true
                            },
                            {
                                name: '<:Atendente:1187436706824212500> |  Data de emissão',
                                value: `\`\`\`${moment().utc().tz('America/Sao_Paulo').format('DD/MM/Y - HH:mm:ss')}\`\`\``
                            },
                        )
                ],
                components: [
                    new Discord.ActionRowBuilder()
                        .addComponents(
                            new Discord.ButtonBuilder()
                                .setStyle(5)
                                .setEmoji('<:Atendente:1187436706824212500> | ')
                                .setLabel('Ir para logs')
                                .setURL(response.url)
                        )
                ]
            })

            try {
                const channel_send = interaction.guild.channels.cache.get(Configs.get(`${interaction.guild.id}.ticket.channel_logs`))

                await channel_send.send({
                    embeds: [
                        new Discord.EmbedBuilder()
                            .setColor(config.embeds_color.embed_invisible)
                            .setTitle(`<:Atendente:1187436706824212500> |  Historico de mensagens do ticket ${interaction.channel.name.replace('closed-', '')}`)
                            .setThumbnail(interaction.guild.iconURL({ dynamic: true }))
                            .addFields(
                                {
                                    name: '<:Atendente:1187436706824212500> |  Canal:',
                                    value: `\`\`\`${interaction.channel.name}\`\`\``,
                                    inline: false
                                },
                                {
                                    name: '<:Atendente:1187436706824212500> |  Protocolo:',
                                    value: `\`\`\`${interaction.channel.id}\`\`\``,
                                    inline: true
                                },
                                {
                                    name: '<:Atendente:1187436706824212500> |  Data de emissão',
                                    value: `\`\`\`${moment().utc().tz('America/Sao_Paulo').format('DD/MM/Y - HH:mm:ss')}\`\`\``
                                },
                            )
                    ],
                    components: [
                        new Discord.ActionRowBuilder()
                            .addComponents(
                                new Discord.ButtonBuilder()
                                    .setStyle(5)
                                    .setEmoji('<:Atendente:1187436706824212500> | ')
                                    .setLabel('Ir para logs')
                                    .setURL(response.url)
                            )
                    ]
                })
            } catch (error) {
            }

            try {
                interaction.channel.delete();
            } catch (error) {
                
            }
        }
    }
}