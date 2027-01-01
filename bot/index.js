import 'dotenv/config';
import TelegramBot from 'node-telegram-bot-api';

const { BOT_TOKEN, WEBAPP_URL } = process.env;
if (!BOT_TOKEN || !WEBAPP_URL) {
  throw new Error('Set BOT_TOKEN and WEBAPP_URL in environment');
}

const bot = new TelegramBot(BOT_TOKEN, { polling: true });

bot.onText(/\/start/, async (msg) => {
  const chatId = msg.chat.id;
  await bot.sendMessage(
    chatId,
    '🎨 Добро пожаловать в Sketch Trainer! Открывай тренировку и развивай рисунок шаг за шагом.',
    {
      reply_markup: {
        keyboard: [[{ text: 'Открыть Sketch Trainer', web_app: { url: WEBAPP_URL } }]],
        resize_keyboard: true
      }
    }
  );
});

bot.on('polling_error', (error) => console.error('Telegram polling error:', error.message));
console.log('Sketch Trainer bot is running');
