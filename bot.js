require('dotenv').config();
const { App } = require('@slack/bolt');

const app = new App({
  token: process.env.SLACK_BOT_TOKEN,
  signingSecret: process.env.SLACK_SIGNING_SECRET,
  port: process.env.PORT || 3000,
});

app.message(async ({ message }) => {
  console.log(`э│и ${message.user}: ${message.text}`);
});

app.message(/hello/i, async ({ message, say }) => {
});

(async () => {
  await app.start(process.env.PORT);
  console.log('тЪбя╕П Bot is running on port', process.env.PORT);
})();
