const { Client, GatewayIntentBits, EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle } = require('discord.js');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

const MEMBER_ROLE_ID = '1463273999453651168'; // Replace later
const OAUTH_URL = 'https://discord.com/oauth2/authorize?client_id=1463268604643381361&permissions=268435456&response_type=code&redirect_uri=https%3A%2F%2Feliteverify.lovable.app&integration_type=0&scope=identify+guilds.join+bot'; // Replace later

client.on('ready', () => {
  console.log(`Bot online: ${client.user.tag}`);
});

client.on('messageCreate', async message => {
  if (message.content === '!setupverify' && message.member.permissions.has('ADMINISTRATOR')) {
    const embed = new EmbedBuilder()
      .setTitle('Verification Required')
      .setDescription('Click below to verify and unlock channels.')
      .setColor('#00ff9d');

    const row = new ActionRowBuilder()
      .addComponents(
        new ButtonBuilder()
          .setLabel('Verify')
          .setStyle(ButtonStyle.Success)
          .setURL(OAUTH_URL)
      );

    await message.channel.send({ embeds: [embed], components: [row] });
    await message.delete();
  }
});

client.login('MTQ2MzI2ODYwNDY0MzM4MTM2MQ.GS1tFm.wWxK60ZtSIMw1eo2NVUM0GkbdWCZ_U5tAZCJB4');
