import { NextRequest, NextResponse } from 'next/server'

const ISS_URL = 'https://app.vittomare.com'

export async function POST(req: NextRequest) {
  const body = await req.json()
  const { nombre, telefono, email, pedido, direccion, horario } = body

  if (!nombre || !pedido) {
    return NextResponse.json({ error: 'Nombre y pedido son requeridos' }, { status: 400 })
  }

  // Enviar al ISS para guardar en DB y notificar por Telegram
  try {
    await fetch(`${ISS_URL}/api/webhooks/web-order`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nombre, telefono, email, pedido, direccion, horario }),
    })
  } catch {
    // Si el ISS no responde igual confirmamos al cliente
  }

  return NextResponse.json({ ok: true })
}
