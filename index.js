import dotenv from 'dotenv'
dotenv.config()
const db = new QuickDB()
import words from 'profane-words'

import { Client, Events, GatewayIntentBits, Guild } from 'discord.js';
import { QuickDB } from 'quick.db';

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

client.once('clientReady', async () => {
    console.log(`Logged in as ${client.user.tag}`);

    // Remove all global slash commands
    await client.application.commands.set([]);

    // Remove server-specific slash commands
    for (const guild of client.guilds.cache.values()) {
        await client.application.commands.set([], guild.id);
    }

    console.log('All slash commands removed!');
});

const args = process.argv
const dev = args.includes('--dev')

client.login(dev ? process.env.DISCORD_TEST_TOKEN : process.env.DISCORD_TOKEN);
var cd = 0

var eightBall = [
    "yes",
    "totally",
    "absolutely",
    "defenitely",
    "100% chance",
    "99% chance",
    "i agree",
    "it must be",
    "for sure",
    "certainly",
    "probably",
    "most likely",
    "70% chance",
    "i suppose",
    "good chance",
    "decently likely",
    "a good chance",
    "perhaps",
    "maybe",
    "50% chance",
    "perchance",
    "who knows",
    "idk",
    "i don't know",
    "sometimes",
    "could be",
    "beats me",
    "unlikely",
    "probably not",
    "i wouldn't bet on it",
    "doubtful",
    "30% chance",
    "don't think so",
    "no",
    "defenitely not",
    "hell no",
    "god no",
    "absolutely not",
    "0% chance",
    "it can't be",
    "nuh uh"
]
// var waitingForMath = false
// var mathRecipient

//await db.deleteAll()

// const guild = await client.guilds.cache.get("1212783836052586556") // TODO: Get perms
// let channels = await guild.channels.fetch()
// channels = channels.map((c) => c.type === "GUILD_TEXT")
// channels = [...channels.values()]

async function getWordCount(user) {
    return await db.get(user + ".wordCount")
}

async function setWordCount(user, value) {
    if (!dev) await db.set(user, {wordCount: value})
}

client.on(Events.MessageCreate, async (message) => {
    try {

        //console.log(cd)
        if (message.inGuild() && !message.author.bot) {
            var reactRNG = Math.random()
            if (reactRNG <= 1/5000) {
                await message.react("🛫")
            } else if (reactRNG >= 0.95 && cd >= 50) {
                await message.react("🧊").catch()
                cd = 0
            } else {
                await message.react("🔥").catch()
                cd += 1
            }

            // console.log(waitingForMath && mathRecipient == message.author.id)
            // if (waitingForMath && mathRecipient == message.author.id) {
            //     console.log(message.content.includes(answer.toString().match(/\b\w+\b/g)))
            //     if (message.content.includes(answer.toString().match(/\b\w+\b/g))) {
            //         waitingForMath = false
            //         await message.reply("good job")
            //     } else {
            //         waitingForMath = false
            //         await message.reply("for shame...")
            //     }
            // } else {
            //     if (Math.random() >= 0.1 && !waitingForMath) {
            //         mathRecipient = message.author.id
            //         waitingForMath = true
            //         var num1 = Math.floor(Math.random() * 14)
            //         var num2 = Math.floor(Math.random() * 14)
            //         var answer = num1 * num2
            //         await message.reply("Quick! What is " + num1 + " * " + num2 + "?")
            //         setTimeout(() => {if (waitingForMath) {message.reply("took too long, for shame..."); waitingForMath = false}}, 10000)
            //     }   
            // }

            // duke mention if text contains coup character
            var msg = message.content.toLowerCase()
            var splitText = msg.split(/\W+/);

            if (msg.replaceAll(" ", "").replaceAll("i", "l").replaceAll("3", "e").replaceAll("1", "l").includes("llke")) await message.delete()

            if (msg.replaceAll(" ", "").includes("duke") || msg.includes("duking")) await message.reply("duke mention 🗣️")
            if (msg.replaceAll(" ", "").includes("captain")) await message.reply("captain mention 🗣️")
            if (msg.replaceAll(" ", "").includes("ambassador") || msg.includes("amby")) await message.reply("ambassador mention 🗣️")
            if (msg.replaceAll(" ", "").includes("assassin")) await message.reply("assassin mention 🗣️")
            if (msg.replaceAll(" ", "").includes("contessa")) await message.reply("contessa mention 🗣️ (bro what)")

            if (true) {
                var count = 0
                var wordList = []
                var swearMessage = msg

                // for (const word of words) {
                //     if (splitText.filter(t => t === word.replaceAll(" ", "")).length != 0) wordList.push(splitText.filter(t => t === word.replaceAll(" ", "")))
                //         count += splitText.filter(t => t === word.replaceAll(" ", "")).length
                // }

                for (const word of words) {
                    if (swearMessage.split(word).length - 1 != 0) {
                        count += swearMessage.split(word).length - 1
                        for (let i = 1; i < swearMessage.split(word).length; i++) {
                            wordList.push(word)
                        }
                        swearMessage = swearMessage.replaceAll(word, "")
                    }
                }

                //count = wordList.length
                
                if (count != 0) {
                    var totalWords = await getWordCount(message.author.id) || 0
                    console.log(totalWords)
                    await setWordCount(message.author.id, totalWords + count)
                    console.log(message.author.username + " just swore " + count + " time(s)! " + wordList)
                    await message.reply("+" + count + " swear(s), you are now at " + (totalWords + count))
                }


            }
            
            if (message.mentions.has(client.user) && message.content.includes("?")) {
                message.reply(eightBall.at(Math.floor(Math.random(0, eightBall.length - 1) * eightBall.length)))
            }
        }

        
    } catch (error) {
        if (error.code === 90001) {
            await message.delete().catch(error => {console.log("Cannot delete")}) 
        }
        console.log(error)
    }
});


client.on(Events.MessageReactionAdd, async (message, user) => {
    try {
        //console.log(message)
        if (message.emoji.name === "🔥" && message.count >= 5 && message.message.inGuild()) {
            // await message.message.reactions.removeAll()
            // await message.message.react("🔥").catch()
            // await user.send("Only I get to fire react, buddy").catch(err => {if (err.code === 50007) {console.log("Cannot DM this user")}})
            await message.message.delete()
        }
    } catch {

    }
})