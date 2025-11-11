import TelegramBot from "node-telegram-bot-api";

let bot: TelegramBot | null = null;

export function initTelegramBot() {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  
  if (!token) {
    console.warn("TELEGRAM_BOT_TOKEN not set, Telegram features will be disabled");
    return null;
  }

  try {
    bot = new TelegramBot(token, { polling: false });
    console.log("Telegram bot initialized successfully");
    return bot;
  } catch (error) {
    console.error("Failed to initialize Telegram bot:", error);
    return null;
  }
}

export async function sendTelegramMessage(chatId: string, message: string) {
  if (!bot) {
    console.warn("Telegram bot not initialized");
    return false;
  }

  try {
    await bot.sendMessage(chatId, message, { parse_mode: "HTML" });
    return true;
  } catch (error) {
    console.error("Failed to send Telegram message:", error);
    return false;
  }
}

export async function sendWelcomeMessage(chatId: string, userName: string) {
  const message = `
🌸 <b>Добро пожаловать в FlowerShop, ${userName}!</b>

Ваш Telegram успешно привязан к аккаунту.

Вы будете получать уведомления о:
• Новых заказах
• Изменении статуса заказа
• Специальных предложениях

Приятных покупок! 🌷
  `.trim();

  return await sendTelegramMessage(chatId, message);
}

export async function sendOrderNotification(
  chatId: string,
  orderId: string,
  totalAmount: string,
  itemsCount: number
) {
  const message = `
🎉 <b>Новый заказ оформлен!</b>

Номер заказа: <code>${orderId}</code>
Сумма: <b>${parseFloat(totalAmount).toFixed(0)} ₽</b>
Количество товаров: ${itemsCount}

Спасибо за ваш заказ! Мы свяжемся с вами в ближайшее время для подтверждения доставки. 🌹
  `.trim();

  return await sendTelegramMessage(chatId, message);
}

export function getTelegramBot() {
  return bot;
}
