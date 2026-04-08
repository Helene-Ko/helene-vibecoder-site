import { NextResponse } from 'next/server'

async function sendTelegram(text) {
  const token = process.env.TELEGRAM_BOT_TOKEN
  const chatId = process.env.TELEGRAM_CHAT_ID
  if (!token || !chatId) {
    console.log('[Telegram demo] send-message:', text)
    return { ok: false, demo: true }
  }
  const url = `https://api.telegram.org/bot${token}/sendMessage`
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ chat_id: chatId, text }),
  })
  const data = await res.json()
  if (!data.ok) {
    console.warn('[Telegram]', data)
    return { ok: false, error: data }
  }
  return { ok: true }
}

export async function POST(request) {
  try {
    const body = await request.json()
    const { type, name, contact, message } = body
    const text = [
      `<b>${type || 'lead'}</b>`,
      name && `Имя: ${name}`,
      contact && `Контакт: ${contact}`,
      message && `Сообщение:\n${message}`,
    ]
      .filter(Boolean)
      .join('\n')

    const result = await sendTelegram(text)
    if (result.demo) {
      return NextResponse.json({ ok: true, demo: true, message: 'Logged to server console (no bot token)' })
    }
    if (!result.ok) {
      return NextResponse.json({ error: 'Telegram error' }, { status: 502 })
    }
    return NextResponse.json({ ok: true })
  } catch (e) {
    console.error(e)
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 })
  }
}
