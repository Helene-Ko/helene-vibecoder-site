import { NextResponse } from 'next/server'

export async function POST(request) {
  try {
    const body = await request.json()
    const key = process.env.GOOGLE_CALENDAR_API_KEY

    if (!key) {
      console.log('[Calendar demo] book:', body)
      return NextResponse.json({
        ok: true,
        demo: true,
        message: 'Set GOOGLE_CALENDAR_API_KEY to create events via Google Calendar API',
        payload: body,
      })
    }

    // Placeholder: real implementation would use OAuth2 + calendar.events.insert
    console.log('[Calendar] Would create event with API key configured', body.start, body.end)
    return NextResponse.json({ ok: true, scheduled: true })
  } catch (e) {
    console.error(e)
    return NextResponse.json({ error: 'Bad request' }, { status: 400 })
  }
}
