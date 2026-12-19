import { App } from "@slack/bolt";
import { config } from "dotenv";

config();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
});

 (async () => {
    app.event("member_joined_channel", async ({ event, say }) => {
        if (event.channel === process.env.TEST_CHANNEL_ID) {
            await say(`well, well, well, <@${event.user}> you must be the user I hear so much about`)
        }
    });

    app.command('/gurtinfo', async ({ command, ack, respond }) => {
        app.logger.info('Gurtling felt that')
        await ack();
        if (command.channel_id === process.env.TEST_CHANNEL_ID) {
            app.logger.info('Gurtling really felt that')
            await respond("did you know I say burger to any message saying burger alongside welcoming people?")
        }
    });
    app.message("burger", async ({ message, say}) => {
        if (message.channel === process.env.TEST_CHANNEL_ID) {
            await say("burger")
            
    }
    });

    await app.start(process.env.PORT || 3000);

    app.logger.info('Gurtling is running :)')
 })();