import { NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

export async function POST(request) {
  try {
    const body = await request.json()
    const { projectId, score, comment, contact } = body
    const line = `NPS | project: ${projectId} | score: ${score}/10 | ${contact || ''}\n${comment || ''}`

    const token = process.env.TELEGRAM_BOT_TOKEN
    const chatId = process.env.TELEGRAM_CHAT_ID
    if (token && chatId) {
      await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chat_id: chatId, text: line }),
      })
    } else {
      console.log('[NPS demo]', line)
    }

    const url = process.env.NEXT_PUBLIC_SUPABASE_URL
    const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
    if (url && key) {
      const supa = createClient(url, key)
      const { error } = await supa.from('nps_responses').insert({
        project_id: projectId,
        score,
        comment,
        contact,
      })
      if (error) console.warn('[NPS Supabase]', error.message)
    }

    if (score >= 9 && token && chatId) {
      await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: chatId,
          text: `Высокая оценка (${score}). Попросить публичный отзыв у ${contact || 'клиента'}.`,
        }),
      })
    }

    return NextResponse.json({ ok: true, demo: !token })
  } catch (e) {
    console.error(e)
    return NextResponse.json({ error: 'Bad request' }, { status: 400 })
  }
}
