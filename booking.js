function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8" }
  });
}

export async function onRequestPost({ request, env }) {
  if (!env.TELEGRAM_BOT_TOKEN || !env.TELEGRAM_CHAT_ID) {
    return json({ ok: false, error: "Telegram is not configured" }, 500);
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return json({ ok: false, error: "Invalid JSON" }, 400);
  }

  const name = String(body.name || "").trim().slice(0, 60);
  const phone = String(body.phone || "").trim().slice(0, 30);
  const service = String(body.service || "").trim().slice(0, 100);
  const date = String(body.date || "").trim().slice(0, 20);
  const time = String(body.time || "").trim().slice(0, 10);
  const comment = String(body.comment || "").trim().slice(0, 500);

  if (!name || !phone || !service || !date || !time) {
    return json({ ok: false, error: "Missing required fields" }, 400);
  }

  const safe = (value) => value.replace(/[<>&]/g, "");
  const message = [
    "✂️ Новая заявка BARBER JORA",
    `Имя: ${safe(name)}`,
    `Телефон: ${safe(phone)}`,
    `Услуга: ${safe(service)}`,
    `Дата: ${safe(date)}`,
    `Время: ${safe(time)}`,
    comment ? `Комментарий: ${safe(comment)}` : ""
  ].filter(Boolean).join("\n");

  try {
    const telegramResponse = await fetch(
      `https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/sendMessage`,
      {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          chat_id: env.TELEGRAM_CHAT_ID,
          text: message
        })
      }
    );

    const telegramResult = await telegramResponse.json();
    if (!telegramResponse.ok || !telegramResult.ok) {
      return json({ ok: false, error: "Telegram rejected the message" }, 502);
    }
    return json({ ok: true });
  } catch {
    return json({ ok: false, error: "Telegram connection failed" }, 502);
  }
}
