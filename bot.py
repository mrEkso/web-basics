from telegram import Update, KeyboardButton, ReplyKeyboardMarkup
from telegram.constants import ChatAction
from telegram.ext import ApplicationBuilder, CommandHandler, MessageHandler, filters
import groq

# Ініціалізація клієнта Groq API
groq_client = groq.Client(***REMOVED_API_KEY***)


# Обробник команди /start
async def start(update: Update, context):
    keyboard = [
        [KeyboardButton("Student"), KeyboardButton("IT-technologies")],
        [KeyboardButton("Contacts"), KeyboardButton("ChatGPT")],
    ]

    reply_markup = ReplyKeyboardMarkup(keyboard, resize_keyboard=True)
    await update.message.reply_text("Вас вітає чат-бот! Виберіть відповідну команду", reply_markup=reply_markup)


# Обробник повідомлень
async def handle_message(update: Update, context):
    text = update.message.text.lower()
    if text == "student":
        await update.message.reply_text("Прізвище: Окаянченко\nГрупа: ІА-13")
    elif text == "it-technologies":
        await update.message.reply_text("IT-технології: Front-end, Back-end, WEB-технології")
    elif text == "contacts":
        await update.message.reply_text("Контакти: тел. 050-55-55-55, e-mail: david@gmail.com")
    elif text == "chatgpt":
        await update.message.reply_text("Введіть ваше запитання для ChatGPT:")
        context.user_data['chatgpt_mode'] = True  # Увімкнення режиму для ChatGPT
    else:
        if context.user_data.get('chatgpt_mode', False):
            # Відправка запиту до ChatGPT через Groq API
            await chatgpt_reply(update, context)
            context.user_data['chatgpt_mode'] = False
        else:
            await update.message.reply_text(f"Невідома команда: {text}")


async def chatgpt_reply(update, context):
    await context.bot.send_chat_action(chat_id=update.effective_chat.id, action=ChatAction.TYPING)
    text = update.message.text
    chat_completion = groq_client.chat.completions.create(messages=[{
        "role": "user",
        "content": text, }],
        model="llama3-8b-8192", )
    await update.message.reply_text(chat_completion.choices[0].message.content)


# Основна функція для запуску бота
if __name__ == "__main__":
    application = ApplicationBuilder().token("7533807268:AAFSIJ1tcupSxUNz0KNtZiCUVeQGGfvg-O4").build()

    # Команда /start
    application.add_handler(CommandHandler("start", start))

    # Обробка будь-яких повідомлень
    application.add_handler(MessageHandler(filters.TEXT & ~filters.COMMAND, handle_message))

    # Запуск бота
    application.run_polling()
