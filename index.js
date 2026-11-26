import dotenv from 'dotenv'
dotenv.config()

import { Client, Events, GatewayIntentBits, Guild } from 'discord.js';

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.GuildMembers,
        GatewayIntentBits.DirectMessages,
        GatewayIntentBits.MessageContent,
        GatewayIntentBits.GuildMessageReactions,
        GatewayIntentBits.DirectMessageReactions
    ],
});

client.once('ready', async () => {
    console.log(`Logged in as ${client.user.tag}`);

    // Remove all global slash commands
    await client.application.commands.set([]);

    // Remove server-specific slash commands
    for (const guild of client.guilds.cache.values()) {
        await client.application.commands.set([], guild.id);
    }

    console.log('All slash commands removed!');
});

client.login(process.env.DISCORD_TOKEN);

client.on(Events.MessageCreate, async (message) => {
    console.log(message)
    if (message.inGuild()) {
        message.react("🔥")
    }
});

// client.on(Events.MessageReactionAdd, async (message, user) => {
//     //console.log(message)
//     if (message.emoji.name === "🔥" && message.count != 1 && message.message.inGuild()) {
//         message.message.reactions.removeAll()
//         message.message.react("🔥")
//         user.send("Only I get to fire react, buddy")
//     }
// })