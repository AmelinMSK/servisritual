import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const { name, phone } = await request.json()
    if (!name || !phone) {
      return NextResponse.json({ error: 'Заполните все поля' }, { status: 400 })
    }
    const TOKEN = process.env.TELEGRAM_BOT_TOKEN
    const CHAT_ID = process.env.TELEGRAM_CHAT_ID
    if (!TOKEN || !CHAT_ID) {
      return NextResponse.json({ error: 'Ошибка конфигурации' }, { status: 500 })
    }
    const now = new Date().toLocaleString('ru-RU', { timeZone: 'Europe/Moscow' })
    const message = `🕯 Новая заявка\n\n👤 Имя: ${name}\n📞 Телефон: ${phone}\n📅 Время: ${now} (МСК)\n\n— Сервис Ритуал`
    const res = await fetch(`https://api.telegram.org/bot${TOKEN}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: CHAT_ID, text: message }),
    })
    if (!res.ok) throw new Error()
    return NextResponse.json({ success: true })
  } catch {
    return NextResponse.json({ error: 'Ошибка сервера' }, { status: 500 })
  }
}
