const Discord = require('discord.js');
const config = require('../config.json');
const fs = require('fs');
const { Configs } = require('../DataBaseJson');
const { Botconfigg2 } = require('../Functions/Botconfig');


module.exports = {
    name: 'botconfig',
    async execute(interaction) {

    if (interaction.isButton()) {

      if (interaction.customId.startsWith("Enviar")) {
        const embed = new Discord.EmbedBuilder()
          .setColor("Random")
          .setTitle("Configuração do bot")
          .setDescription(`**${interaction.user.tag},** Configuração do bot enviada com sucesso!`)
          .setTimestamp()
          .setFooter({ text: interaction.user.username, iconURL: interaction.user.displayAvatarURL({ dinamyc: true }) })

        await interaction.reply({ embeds: [embed], ephemeral: true });

        const embed2 = new Discord.EmbedBuilder()
        .setColor(Configs.get(`${interaction.guild.id}.embeds.color`) || "Random")
        .setTitle(Configs.get(`${interaction.guild.id}.embeds.title`) || "Titulo não definido")
        .setDescription(Configs.get(`${interaction.guild.id}.embeds.description`) || "```Descrição não definida```")
        .setImage(Configs.get(`${interaction.guild.id}.embeds.image_url`))
        .setFooter({ text: interaction.guild.name, iconURL: interaction.guild.iconURL({ dinamyc: true }) })

        if(Configs.get(`${interaction.guild.id}.embeds.image_url`) == null) {
          embed.setImage("https://cdn.discordapp.com/attachments/1187840120846549024/1193683021988118608/image.png?ex=65ad9af2&is=659b25f2&hm=4cc29dbeaf1803279a1702aec4198e1853157ede6141f0f1844f0afbfb419fd8&")
        }

        const row = new Discord.ActionRowBuilder()
        .addComponents(
          new Discord.ButtonBuilder()
          .setCustomId('start_ticket')
          .setLabel(Configs.get(`${interaction.guild.id}.embeds.button_name`) || "Botão não definido")
          .setStyle(Discord.ButtonStyle.Secondary)
          .setEmoji(Configs.get(`${interaction.guild.id}.embeds.button_emoji`) || "🎫")
          .setDisabled(false)
        )

      await interaction.channel.send({ components: [row], embeds: [embed2], ephemeral: true });

      }
      if (interaction.customId.startsWith("Preview")) {

        const embed = new Discord.EmbedBuilder()
          .setColor(Configs.get(`${interaction.guild.id}.embeds.color`) || "Random")
          .setTitle(Configs.get(`${interaction.guild.id}.embeds.title`) || "Titulo não definido")
          .setDescription(Configs.get(`${interaction.guild.id}.embeds.description`) || "```Descrição não definida```")
          .setImage(Configs.get(`${interaction.guild.id}.embeds.image_url`))
          .setFooter({ text: interaction.guild.name, iconURL: interaction.guild.iconURL({ dinamyc: true }) })

          if(Configs.get(`${interaction.guild.id}.embeds.image_url`) == null) {
            embed.setImage("https://cdn.discordapp.com/attachments/1187840120846549024/1193683021988118608/image.png?ex=65ad9af2&is=659b25f2&hm=4cc29dbeaf1803279a1702aec4198e1853157ede6141f0f1844f0afbfb419fd8&")
          }
          const row = new Discord.ActionRowBuilder()
          .addComponents(
            new Discord.ButtonBuilder()
            .setCustomId('start_ticket')
            .setLabel(Configs.get(`${interaction.guild.id}.embeds.button_name`) || "Botão não definido")
            .setStyle(Discord.ButtonStyle.Secondary)
            .setEmoji(Configs.get(`${interaction.guild.id}.embeds.button_emoji`) || "🎫")
            .setDisabled(true)
          )

        await interaction.reply({ components: [row], embeds: [embed], ephemeral: true });
      }
      if (interaction.customId.startsWith("Color")) {
        const modal_bot_config_color = new Discord.ModalBuilder()
          .setCustomId('modal_bot_config_color')
          .setTitle(`Altere informações do bot abaixo.`)
        const color_bot = new Discord.TextInputBuilder()
          .setCustomId('color_bot')
          .setLabel('Digite a nova cor da embed.')
          .setPlaceholder('Escreva a cor aqui. Ex: #000000')
          .setStyle(Discord.TextInputStyle.Short)

        const firstActionRow = new Discord.ActionRowBuilder().addComponents(color_bot);
        modal_bot_config_color.addComponents(firstActionRow)
        await interaction.showModal(modal_bot_config_color);

      }
      if (interaction.customId.startsWith("alterar_username")) {
        const modal_bot_config_nome = new Discord.ModalBuilder()
          .setCustomId('modal_bot_config_nome')
          .setTitle(`Altere informações do bot abaixo.`)
        const nome_bot = new Discord.TextInputBuilder()
          .setCustomId('username_bot')
          .setLabel('Digite o nome do bot.')
          .setPlaceholder('Escreva o nome aqui.')
          .setStyle(Discord.TextInputStyle.Short)
  
        const firstActionRow = new Discord.ActionRowBuilder().addComponents(nome_bot);
        modal_bot_config_nome.addComponents(firstActionRow)
        await interaction.showModal(modal_bot_config_nome);
      }
    }

          if (interaction.isButton()) {
        if (interaction.customId.startsWith("alterar_cargo")) {
          const modal_bot_config_cargo = new Discord.ModalBuilder()
            .setCustomId('modal_bot_config_cargo')
            .setTitle(`Altere o Cargo de Staff`)
          const cargo_staff = new Discord.TextInputBuilder()
            .setCustomId('cargo_staff')
            .setLabel('Digite o id do cargo Staff')
            .setPlaceholder('Escreva o id aqui.')
            .setStyle(Discord.TextInputStyle.Short)
    
          const firstActionRow = new Discord.ActionRowBuilder().addComponents(cargo_staff);
          modal_bot_config_cargo.addComponents(firstActionRow)
          await interaction.showModal(modal_bot_config_cargo);
        
        }
      }
      if (interaction.isButton()) {
        if (interaction.customId.startsWith("alterar_categoria")) {
          const modal_bot_config_categoria = new Discord.ModalBuilder()
            .setCustomId('modal_bot_config_categoria')
            .setTitle(`Altere a categoria do ticket`)
          const categoria_ticket = new Discord.TextInputBuilder()
            .setCustomId('categoria_ticket')
            .setLabel('Digite o Categoria Tickets ticket')
            .setPlaceholder('Escreva o id aqui.')
            .setStyle(Discord.TextInputStyle.Short)
    
          const firstActionRow = new Discord.ActionRowBuilder().addComponents(categoria_ticket);
          modal_bot_config_categoria.addComponents(firstActionRow)
          await interaction.showModal(modal_bot_config_categoria);
        
        }
      }
    if (interaction.isButton()) {
        if (interaction.customId.startsWith("altera_logs")) {
          const modal_bot_config_logs = new Discord.ModalBuilder()
            .setCustomId('modal_bot_config_logs')
            .setTitle(`Altere o Canal de Logs`)
          const logs_bot = new Discord.TextInputBuilder()
            .setCustomId('logs_bot')
            .setLabel('Digite o id do canal das logs')
            .setPlaceholder('Escreva o id aqui.')
            .setStyle(Discord.TextInputStyle.Short)
    
          const firstActionRow = new Discord.ActionRowBuilder().addComponents(logs_bot);
          modal_bot_config_logs.addComponents(firstActionRow)
          await interaction.showModal(modal_bot_config_logs);
        
        }
      }
  
      if (interaction.isButton()) {
        if (interaction.customId.startsWith("Botaooo")) {
          const modal_bot_config_botao = new Discord.ModalBuilder()
            .setCustomId('modal_bot_config_botao')
            .setTitle(`Altere informações do bot abaixo.`)
          const botao_bot = new Discord.TextInputBuilder()
            .setCustomId('botao_bot')
            .setLabel('Digite o nome do botão.')
            .setPlaceholder('Escreva o nome aqui.')
            .setStyle(Discord.TextInputStyle.Short)
          const botao_bot_url = new Discord.TextInputBuilder()
            .setCustomId('botao_bot_url')
            .setLabel('Digite o emoji do botão.')
            .setPlaceholder('Escreva o emoji aqui.')
            .setStyle(Discord.TextInputStyle.Short)
    
          const firstActionRow = new Discord.ActionRowBuilder().addComponents(botao_bot);
          const firstActionRow2 = new Discord.ActionRowBuilder().addComponents(botao_bot_url);
          modal_bot_config_botao.addComponents(firstActionRow, firstActionRow2)
          await interaction.showModal(modal_bot_config_botao);
        }
      }
    if (interaction.isButton()) {
      if (interaction.customId.startsWith("imagem")) {
        const modal_bot_config_imagem = new Discord.ModalBuilder()
          .setCustomId('modal_bot_config_imagem')
          .setTitle(`Altere informações do bot abaixo.`)
        const imagem_bot = new Discord.TextInputBuilder()
          .setCustomId('imagem_bot')
          .setLabel('URL da imagem.')
          .setPlaceholder('URL aqui')
          .setStyle(Discord.TextInputStyle.Short)
  
        const firstActionRow = new Discord.ActionRowBuilder().addComponents(imagem_bot);
        modal_bot_config_imagem.addComponents(firstActionRow)
        await interaction.showModal(modal_bot_config_imagem);
      }
      
  
      if (interaction.customId.startsWith("Descricao")) {
        const modal_bot_config_descricao = new Discord.ModalBuilder()
          .setCustomId('modal_bot_config_descricao')
          .setTitle(`Altere informações do bot abaixo.`)
        const descricao_bot = new Discord.TextInputBuilder()
          .setCustomId('descricao_bot')
          .setLabel('Digite a descrição do bot.')
          .setPlaceholder('Escreva a descrição aqui.')
          .setStyle(Discord.TextInputStyle.Paragraph)
  
        const firstActionRow = new Discord.ActionRowBuilder().addComponents(descricao_bot);
        modal_bot_config_descricao.addComponents(firstActionRow)
        await interaction.showModal(modal_bot_config_descricao);
      }
      if (interaction.customId.startsWith("Titulo")) {
        const modal_bot_config_titulo = new Discord.ModalBuilder()
          .setCustomId('modal_bot_config_titulo')
          .setTitle(`Altere o titulo do ticket`)
        const titulo_ticket = new Discord.TextInputBuilder()
          .setCustomId('titulo_ticket')
          .setLabel('Digite o titulo do ticket')
          .setPlaceholder('Escreva o titulo aqui.')
          .setStyle(Discord.TextInputStyle.Short)
          .setMaxLength(100)
  
        const firstActionRow = new Discord.ActionRowBuilder().addComponents(titulo_ticket);
        modal_bot_config_titulo.addComponents(firstActionRow)
        await interaction.showModal(modal_bot_config_titulo);

      }
      if (interaction.customId.startsWith("horarios")) {
        await interaction.reply({ content: `<a:MyStore4:1187435695619449003> *Abaixo estão nossos horário , Iremos atender a todos Voces o Mais rapido possivel !*\n\n <:clock:1155657414683668581> Tickets que sao demorados a ser respondidos serao automaticamente cortados e apagados !`, ephemeral: true });
      }
      if (interaction.customId.startsWith("duvidas")) {
        await interaction.reply({ content: `<a:discordNG:1187435650673299569> **Aqui a Baixo Fica algumas Duvidas Frequentes na Fresh Store !**\n\n <a:discordNG:1187435650673299569> **Seus Metodos Fucionam ?**\n **Sim , todos metodos sao funcionais e a maioria sao Privados e feitos e Provados Funcionais por nos da Fresh Store , entao fique despreucupados que iremos te ajudar !*\n\n <a:discordNG:1187435650673299569> **Como Realizo compras aqui no servidor** ?\n **Basta voce Abrir um Ticket e ser bem direto para que podemos ajudar voces o mais Rapido aqui !**\n\n <a:discordNG:1187435650673299569> **Os bots tem suporte ?**\n ** Cobramos uma Quantia para suportes , conforme temos uma aba explicativa para que podermos te ajudar de uma forma boa , mais nossos bots da loja sao entregues funcionais , mais caso aconteça algum erro nao nos responsabilizamos entao cobramos para esse suporte , e tambem caso voce queira um suporte em algum bot seu ai tambem ajudamos ! **\n\n <a:discordNG:1187435650673299569>  **Caso Sua Duvida nao esteja aqui basta abrir um Ticket conforme que iremos te ajudar na duvida para realizaçoes de Compras !**`, ephemeral: true });

      }
      if (interaction.customId.startsWith("alterar_avatar")) {
        const modal_bot_config_avatar = new Discord.ModalBuilder()
          .setCustomId('modal_bot_config_avatar')
          .setTitle(`Altere informações do bot abaixo.`)
        const avatar_bot_modal = new Discord.TextInputBuilder()
          .setCustomId('bot_avatar')
          .setLabel('URL do avatar.')
          .setPlaceholder('URL aqui')
          .setStyle(Discord.TextInputStyle.Short)
        const SecondActionRow = new Discord.ActionRowBuilder().addComponents(avatar_bot_modal)
        modal_bot_config_avatar.addComponents(SecondActionRow)
        await interaction.showModal(modal_bot_config_avatar);
      }
    }
    //
    if (!interaction.isModalSubmit()) return;


    if (interaction.customId === 'modal_bot_config_titulo') {
      const titulo_ticket = interaction.fields.getTextInputValue('titulo_ticket');
  
      await interaction.reply({
        ephemeral: true,
        embeds: [
          new Discord.EmbedBuilder()
            .setColor("White")
            .setDescription(`**${interaction.user.tag},** Alterei o titulo do ticket para:`)
            .addFields(
              {
                name: `Titulo alterado para:`,
                value: `\`\`\`fix\n${titulo_ticket}\n\`\`\``,
              },
            )
            .setTimestamp()
            .setFooter({ text: interaction.user.username, iconURL: interaction.user.displayAvatarURL({ dinamyc: true }) })
        ]
      })
      Configs.set(`${interaction.guild.id}.embeds.title`, titulo_ticket)
    }
    if (interaction.customId === 'modal_bot_config_descricao') {
      const descricao_bot = interaction.fields.getTextInputValue('descricao_bot');
  
      await interaction.reply({
        ephemeral: true,
        embeds: [
          new Discord.EmbedBuilder()
            .setColor("White")
            .setDescription(`**${interaction.user.tag},** Alterei a descrição para:`)
            .addFields(
              {
                name: `Descrição alterada para:`,
                value: `\`\`\`fix\n${descricao_bot}\n\`\`\``,
              },
            )
            .setTimestamp()
            .setFooter({ text: interaction.user.username, iconURL: interaction.user.displayAvatarURL({ dinamyc: true }) })
        ]
      })
      Configs.set(`${interaction.guild.id}.embeds.description`, descricao_bot)

    }
    if (interaction.customId === 'modal_bot_config_imagem') {
      const imagem_bot = interaction.fields.getTextInputValue('imagem_bot');
  
      try {
        await interaction.reply({
          ephemeral: true,
          embeds: [
            new Discord.EmbedBuilder()
              .setColor("White")
              .setDescription(`**${interaction.user.tag},** Alterei o banner para:`)
              .setImage(imagem_bot)
              .setFooter({ text: interaction.user.username, iconURL: interaction.user.displayAvatarURL({ dinamyc: true }) })
          ]
        })
      } catch (error) {
        interaction.reply({ content: `**${interaction.user},** Ocorreu um erro ao alterar o banner, verifique se a url é válida.`, ephemeral: true })
      }

      Configs.set(`${interaction.guild.id}.embeds.image_url`, imagem_bot)

    }
    if (interaction.customId === 'modal_bot_config_botao') {
      const botao_bot = interaction.fields.getTextInputValue('botao_bot');
      const botao_bot_url = interaction.fields.getTextInputValue('botao_bot_url');
  
      try {
        await interaction.reply({
          ephemeral: true,
          embeds: [
            new Discord.EmbedBuilder()
              .setColor("White")
              .setDescription(`**${interaction.user.tag},** Alterei o meu botão para:`)
              .addFields(
                {
                  name: `Botão alterado para:`,
                  value: `\`\`\`fix\n${botao_bot}\n\`\`\``,
                },
                {
                  name: `Emoji do botão alterado para:`,
                  value: `\`\`\`fix\n${botao_bot_url}\n\`\`\``,
                },
              )
              .setTimestamp()
              .setFooter({ text: interaction.user.username, iconURL: interaction.user.displayAvatarURL({ dinamyc: true }) })
          ],
          components: [
            new Discord.ActionRowBuilder().addComponents(
              new Discord.ButtonBuilder()
                .setCustomId('alterar_botao')
                .setLabel(botao_bot)
                .setStyle(Discord.ButtonStyle.Primary)
                .setEmoji(botao_bot_url)
                .setDisabled(true)
            )
          ]
        })
      } catch (error) {
        interaction.reply({ content: `**${interaction.user},** Ocorreu um erro ao alterar o botão, verifique se o emoji é válido.`, ephemeral: true })
      }
  

      Configs.set(`${interaction.guild.id}.embeds.button_name`, botao_bot)

    }
    if (interaction.customId === 'modal_bot_config_nome') {
      const nome_bot = interaction.fields.getTextInputValue('username_bot');
  
      await interaction.reply({
        ephemeral: true,
        embeds: [
          new Discord.EmbedBuilder()
            .setColor("White")
            .setDescription(`**${interaction.user.tag},** Alterei o meu nome para:`)
            .addFields(
              {
                name: `\\<a:discordNG:1187435650673299569> Nome alterado para:`,
                value: `\`\`\`fix\n${nome_bot}\n\`\`\``,
              },
            )
            .setTimestamp()
            .setFooter({ text: interaction.user.username, iconURL: interaction.user.displayAvatarURL({ dinamyc: true }) })
        ]
      })
      interaction.client.user.setUsername(nome_bot)
    }
    //
    if (!interaction.isModalSubmit()) return;

    if (interaction.customId === 'modal_bot_config_color') {
      const color_bot = interaction.fields.getTextInputValue('color_bot');
  
      const colorRegex = /^#([0-9A-Fa-f]{6}|[0-9A-Fa-f]{3})$/;

        if (colorRegex.test(color_bot)) {
          await interaction.reply({
            ephemeral: true,
            embeds: [
              new Discord.EmbedBuilder()
                .setColor(color_bot)
                .setDescription(`**${interaction.user.tag},** Alterei a cor da embed para:`)
                .addFields(
                  {
                    name: `Cor alterada para:`,
                    value: `\`\`\`fix\n${color_bot}\n\`\`\``,
                  },
                )
                .setTimestamp()
                .setFooter({ text: interaction.user.username, iconURL: interaction.user.displayAvatarURL({ dinamyc: true }) })
            ]
          })
          Configs.set(`${interaction.guild.id}.embeds.color`, color_bot)
        } else {
            interaction.reply({ content: `**${interaction.user},** Ocorreu um erro ao alterar a cor da embed, verifique se a cor é válida.`, ephemeral: true })
        }
      
    }
    if (interaction.customId === 'modal_bot_config_avatar') {

      const avatar_bot = interaction.fields.getTextInputValue('bot_avatar');
  
      interaction.reply({
        ephemeral: true,
        embeds: [
          new Discord.EmbedBuilder()
            .setColor("White")
            .setDescription(`**${interaction.user.tag},** Alterei o meu avatar para:`)
            .setImage(avatar_bot)
            .setFooter({ text: interaction.user.username, iconURL: interaction.user.displayAvatarURL({ dinamyc: true }) })
        ]
      })
      interaction.client.user.setAvatar(avatar_bot)
    }
    if (!interaction.isModalSubmit()) return;
    if (interaction.customId === 'modal_bot_config_cargo') {
      const cargo_staff = interaction.fields.getTextInputValue('cargo_staff');
  
      await Configs.set(`${interaction.guild.id}.ticket.support_role`, cargo_staff)

      Botconfigg2(interaction)
    
    }
    if (!interaction.isModalSubmit()) return;
    if (interaction.customId === 'modal_bot_config_categoria') {
      const cargo_staff = interaction.fields.getTextInputValue('categoria_ticket');



      await Configs.set(`${interaction.guild.id}.ticket.category_id`, cargo_staff)

      Botconfigg2(interaction)
          
        
    
    }
      
    
    if (!interaction.isModalSubmit()) return;
    if (interaction.customId === 'modal_bot_config_logs') {
      const cargo_staff = interaction.fields.getTextInputValue('logs_bot');

    
   await Configs.set(`${interaction.guild.id}.ticket.channel_logs`, cargo_staff)
     
   Botconfigg2(interaction)
    
    
    }
}}