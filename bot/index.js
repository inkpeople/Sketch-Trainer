import 'dotenv/config';
import TelegramBot from 'node-telegram-bot-api';
import express from 'express';
import cors from 'cors';
import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';

const { BOT_TOKEN, WEBAPP_URL, API_PUBLIC_URL, PORT = 3000, DATA_DIR = './data' } = process.env;
if (!BOT_TOKEN || !WEBAPP_URL || !API_PUBLIC_URL) {
  throw new Error('Set BOT_TOKEN, WEBAPP_URL and API_PUBLIC_URL in environment');
}

const webAppUrl = new URL(WEBAPP_URL);
if (webAppUrl.protocol !== 'https:') throw new Error('WEBAPP_URL must use HTTPS');
const apiUrl = new URL(API_PUBLIC_URL);
if (apiUrl.protocol !== 'https:' && apiUrl.hostname !== 'localhost') throw new Error('API_PUBLIC_URL must use HTTPS');
const bot = new TelegramBot(BOT_TOKEN, { polling: true });
const app = express();
app.use(cors({ origin: new URL(WEBAPP_URL).origin, methods: ['GET','POST'], allowedHeaders: ['Content-Type','X-Telegram-Init-Data'] }));
app.use(express.json({ limit: '32kb' }));
const dbFile = path.join(DATA_DIR, 'users.json');
let users = {};
await fs.mkdir(DATA_DIR, { recursive: true });
try { users = JSON.parse(await fs.readFile(dbFile, 'utf8')); } catch {}
let saveQueue = Promise.resolve();
function saveUsers() {
  saveQueue = saveQueue.catch(() => {}).then(() => fs.writeFile(dbFile, JSON.stringify(users, null, 2)));
  return saveQueue;
}
function verifyInitData(initData) {
  if (!initData) return null;
  const params = new URLSearchParams(initData);
  const hash = params.get('hash');
  if (!hash || hash.length !== 64) return null;
  params.delete('hash');
  const dataCheckString = [...params.entries()].sort(([a],[b]) => a.localeCompare(b)).map(([k,v]) => `${k}=${v}`).join('\n');
  const secret = crypto.createHmac('sha256', 'WebAppData').update(BOT_TOKEN).digest();
  const expected = crypto.createHmac('sha256', secret).update(dataCheckString).digest('hex');
  if (!crypto.timingSafeEqual(Buffer.from(hash), Buffer.from(expected))) return null;
  const authDate = Number(params.get('auth_date') || 0);
  if (!authDate || authDate > Date.now()/1000 + 60 || Date.now()/1000 - authDate > 86400) return null;
  try { return JSON.parse(params.get('user') || 'null'); } catch { return null; }
}
function auth(req,res,next) {
  const user = verifyInitData(req.get('X-Telegram-Init-Data'));
  if (!user?.id) return res.status(401).json({ error: 'Открой приложение через Telegram-бота.' });
  req.tgUser = user;
  next();
}
function dateKey(timeZone, date = new Date()) {
  const parts = new Intl.DateTimeFormat('en-CA', { timeZone, year:'numeric', month:'2-digit', day:'2-digit' }).formatToParts(date);
  const p = Object.fromEntries(parts.map(x => [x.type,x.value]));
  return `${p.year}-${p.month}-${p.day}`;
}
function previousDateKey(key) { const [y,m,d]=key.split('-').map(Number); return new Date(Date.UTC(y,m-1,d-1)).toISOString().slice(0,10); }
function weekday(timeZone) {
  const day = new Intl.DateTimeFormat('en-US', { timeZone, weekday:'short' }).format(new Date());
  return ({Mon:0,Tue:1,Wed:2,Thu:3,Fri:4,Sat:5,Sun:6})[day];
}
function localTime(timeZone) {
  return new Intl.DateTimeFormat('en-GB', { timeZone, hour:'2-digit', minute:'2-digit', hourCycle:'h23' }).format(new Date());
}
app.get('/health', (_req,res) => res.json({ ok:true }));
app.post('/api/init', auth, async (req,res) => {
  const id = String(req.tgUser.id);
  users[id] ||= { chatId:req.tgUser.id, times:['19:00'], days:[0,1,2,3,4], enabled:false, streak:0, lastPracticeDate:'', sent:{} };
  users[id].chatId = req.tgUser.id;
  users[id].username = req.tgUser.username || '';
  await saveUsers();
  res.json({ ok:true });
});
app.post('/api/activity', auth, async (req,res) => {
  const id=String(req.tgUser.id), user=users[id] ||= { chatId:req.tgUser.id, times:['19:00'], days:[0,1,2,3,4], enabled:false, streak:0, lastPracticeDate:'', sent:{} };
  user.chatId=req.tgUser.id;
  const today=dateKey(user.timeZone || 'UTC');
  if (user.lastPracticeDate !== today) {
    const yesterday=previousDateKey(today);
    user.streak=user.lastPracticeDate===yesterday?(user.streak||0)+1:1;
    user.lastPracticeDate=today;
  }
  await saveUsers();
  res.json({ok:true,streak:user.streak});
});
app.post('/api/settings', auth, async (req,res) => {
  const id=String(req.tgUser.id), user=users[id] ||= { chatId:req.tgUser.id, times:['19:00'], days:[0,1,2,3,4], enabled:false, streak:0, lastPracticeDate:'', sent:{} };
  user.chatId=req.tgUser.id;
  const { enabled, times, days, timeZone }=req.body || {};
  if (!Array.isArray(times)||!times.every(t=>/^([01]\d|2[0-3]):[0-5]\d$/.test(t))||!Array.isArray(days)||!days.every(d=>Number.isInteger(d)&&d>=0&&d<=6)||typeof timeZone!=='string') return res.status(400).json({error:'Проверь время, дни и часовой пояс.'});
  try { new Intl.DateTimeFormat('en-US',{timeZone}).format(new Date()); } catch { return res.status(400).json({error:'Неизвестный часовой пояс.'}); }
  user.enabled=!!enabled;user.times=[...new Set(times)].slice(0,8);user.days=[...new Set(days)];user.timeZone=timeZone;
  await saveUsers();
  res.json({ok:true});
});
app.listen(PORT, () => console.log(`Sketch Trainer API listening on ${PORT}`));

const miniAppUrl = `${WEBAPP_URL}${WEBAPP_URL.includes('?')?'&':'?'}api=${encodeURIComponent(API_PUBLIC_URL)}`;
const openAppKeyboard = { inline_keyboard: [[{ text: 'Открыть Sketch Trainer', web_app: { url: miniAppUrl } }]] };

async function showWelcome(chatId) {
  await bot.setChatMenuButton({ chat_id: chatId, menu_button: { type: 'web_app', text: 'Открыть тренажёр', web_app: { url: miniAppUrl } } }).catch(error => console.warn('Menu button setup:', error.message));
  await bot.sendMessage(chatId,
    '🎨 Добро пожаловать в Sketch Trainer!\\n\\nРисуй по учебным этапам, запускай таймер, сохраняй свои работы и следи за серией практики.\\n\\nВключи напоминания в приложении — бот напишет, если сегодня ещё не было завершённой тренировки.',
    { reply_markup: openAppKeyboard }
  );
}

bot.onText(/^\\/start(?:\\s|$)/, async msg => showWelcome(msg.chat.id));
bot.onText(/^\\/app(?:\\s|$)/, async msg => {
  await bot.sendMessage(msg.chat.id, 'Открывай тренажёр кнопкой ниже 👇', { reply_markup: openAppKeyboard });
});
bot.onText(/^\\/help(?:\\s|$)/, async msg => {
  await bot.sendMessage(msg.chat.id, 'Команды Sketch Trainer:\\n/start — открыть приветствие и тренажёр\\n/app — открыть тренажёр\\n/help — помощь\\n\\nНастройки дней и нескольких времён напоминаний находятся внутри приложения.');
});

bot.setMyCommands([
  { command: 'start', description: 'Запустить Sketch Trainer' },
  { command: 'app', description: 'Открыть тренажёр' },
  { command: 'help', description: 'Помощь' }
]).catch(error => console.error('Cannot set bot commands:', error.message));
bot.on('polling_error', error => console.error('Telegram polling error:',error.message));

async function sendDueReminders() {
  const now=new Date();
  for (const [id,user] of Object.entries(users)) {
    if (!user.enabled || !user.chatId || !user.times?.length) continue;
    try {
      const today=dateKey(user.timeZone || 'UTC',now);
      if (user.lastPracticeDate===today) continue;
      if (!user.days?.includes(weekday(user.timeZone || 'UTC'))) continue;
      const time=localTime(user.timeZone || 'UTC');
      if (!user.times.includes(time)) continue;
      const key=today+'_'+time;
      if (user.sent?.[key]) continue;
      await bot.sendMessage(user.chatId,'✏️ Сегодня ты ещё не заходил в Sketch Trainer. Зайди и выполни хотя бы одну практику, чтобы сохранить серию из '+(user.streak||0)+' '+((user.streak||0)===1?'дня':'дней')+'.');
      user.sent ||= {};user.sent[key]=true;
      const keys=Object.keys(user.sent);
      for(const old of keys.slice(0,-14)) delete user.sent[old];
    } catch(error) { console.error('Reminder failed for',id,error.message); }
  }
  await saveUsers();
}
setInterval(sendDueReminders,15000);
console.log('Sketch Trainer bot and reminder scheduler are running');
