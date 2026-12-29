BARBER JORA — чистый комплект для Cloudflare Pages

СТРУКТУРА:
index.html
functions/api/booking.js

ВАЖНО:
1. Это заявка, а не система автоматического бронирования. Владелец должен подтвердить время.
2. Для работы Telegram в Cloudflare Pages добавьте секреты:
   TELEGRAM_BOT_TOKEN — токен от @BotFather
   TELEGRAM_CHAT_ID — числовой ID чата, куда бот отправляет заявки
3. Не помещайте токен в GitHub, HTML, скриншоты или переписку.
4. Откройте своего Telegram-бота и нажмите Start. Бот должен иметь возможность написать вам.
5. Секреты добавляются в настройках Cloudflare Pages для Production (и Preview, если тестируете Preview).
6. После изменения секретов выполните новое Production deployment.
7. Перед реальным использованием замените название, услуги и контакты, подготовьте политику обработки персональных данных и проверьте требования законодательства.

ДЕПЛОЙ:
Подключите GitHub-репозиторий к Cloudflare Pages (не создавайте Worker вручную).
Build command: оставить пустым
Build output directory: /
Root directory: /
Production branch: main

Если Cloudflare просит Framework preset — выберите None.
