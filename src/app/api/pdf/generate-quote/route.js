import { NextResponse } from 'next/server'
import { jsPDF } from 'jspdf'

export async function POST(request) {
  try {
    const body = await request.json()
    const { client, lines, total } = body

    const doc = new jsPDF()
    doc.setFontSize(16)
    doc.text('Коммерческое предложение', 14, 20)
    doc.setFontSize(10)
    doc.text(`Клиент: ${client || '—'}`, 14, 32)
    let y = 44
    if (Array.isArray(lines)) {
      lines.forEach((row) => {
        const label = row.label || row.name || 'Позиция'
        const amount = typeof row.amount === 'number' ? row.amount : 0
        doc.text(`${label}: ${amount.toLocaleString('ru-RU')} ₽`, 14, y)
        y += 8
      })
    }
    doc.setFontSize(12)
    doc.text(`Итого: ${(total || 0).toLocaleString('ru-RU')} ₽`, 14, y + 6)

    const pdfBuffer = Buffer.from(doc.output('arraybuffer'))

    return new NextResponse(pdfBuffer, {
      status: 200,
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': 'attachment; filename="quote.pdf"',
      },
    })
  } catch (e) {
    console.error(e)
    return NextResponse.json({ error: 'PDF failed', demo: true }, { status: 500 })
  }
}
