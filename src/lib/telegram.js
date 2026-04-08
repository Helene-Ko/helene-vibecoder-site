/**
 * Client-side helper: calls Next API routes (server holds TELEGRAM_BOT_TOKEN).
 */
export async function sendTelegramViaApi(path, body) {
  const res = await fetch(path, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
  const data = await res.json().catch(() => ({}))
  if (!res.ok) {
    console.warn('[Telegram API]', data?.error || res.statusText)
  }
  return { ok: res.ok, data }
}
