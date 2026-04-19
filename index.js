const { Client, GatewayIntentBits } = require('discord.js');

const client = new Client({
    intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages, GatewayIntentBits.MessageContent]
});

const levels = new Map();
const XP_PER_LEVEL = 100;

client.on('ready', () => console.log(`Level Bot ready as ${client.user.tag}`));

client.on('messageCreate', async (message) => {
    if (message.author.bot) return;
    
    const userId = message.author.id;
    const userData = levels.get(userId) || { xp: 0, level: 1, messages: 0 };
    
    userData.xp += Math.floor(Math.random() * 10) + 5;
    userData.messages++;
    
    if (userData.xp >= userData.level * XP_PER_LEVEL) {
        userData.level++;
        message.reply(`🎉 leveled up to level ${userData.level}!`);
    }
    
    levels.set(userId, userData);
});

client.on('messageCreate', async (message) => {
    if (!message.content.startsWith('!')) return;
    const args = message.content.slice(1).split(' ');
    const cmd = args.shift().toLowerCase();
    
    if (cmd === 'level') {
        const userData = levels.get(message.author.id) || { xp: 0, level: 1, messages: 0 };
        message.reply(`📊 Level: ${userData.level} | XP: ${userData.xp}/${userData.level * XP_PER_LEVEL}`);
    }
    
    if (cmd === 'rank') {
        const sorted = [...levels.entries()].sort((a, b) => b[1].level - a[1].level || b[1].xp - a[1].xp);
        const top = sorted.slice(0, 10).map((e, i) => `${i+1}. <@${e[0]}> - Level ${e[1].level}`).join('\n');
        message.reply(`🏆 **Top Levels:**\n${top}`);
    }
});

client.login('YOUR_TOKEN');
module.exports = client;