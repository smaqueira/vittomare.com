'use client'
import { useState } from 'react'
import Link from 'next/link'
import { SITE } from '@/lib/site'

export default function PedirPage() {
  const [form, setForm] = useState({ nombre: '', telefono: '', email: '', pedido: '', direccion: '', horario: '' })
  const [enviando, setEnviando] = useState(false)
  const [enviado, setEnviado] = useState(false)
  const [error, setError] = useState('')

  function set(key: string, value: string) {
    setForm(f => ({ ...f, [key]: value }))
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    setEnviando(true)
    setError('')
    try {
      const res = await fetch('/api/pedido', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (res.ok) setEnviado(true)
      else setError('Hubo un error. Intentá de nuevo o escribinos por WhatsApp.')
    } catch {
      setError('Hubo un error. Intentá de nuevo o escribinos por WhatsApp.')
    }
    setEnviando(false)
  }

  if (enviado) {
    return (
      <div style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 20px' }}>
        <div style={{ textAlign: 'center', maxWidth: 480 }}>
          <div style={{ fontSize: '3rem', marginBottom: 16 }}>✅</div>
          <h1 style={{ fontSize: '1.8rem', fontWeight: 800, color: '#0D1326', marginBottom: 12 }}>¡Pedido recibido!</h1>
          <p style={{ color: '#64748b', lineHeight: 1.7, marginBottom: 24 }}>
            Gracias <strong>{form.nombre}</strong>! Recibimos tu pedido y te confirmamos en breve por WhatsApp o email.
          </p>
          <a
            href={`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(`Hola! Acabo de hacer un pedido en la web: ${form.pedido}`)}`}
            target="_blank"
            rel="noreferrer"
            style={{
              display: 'inline-block', background: '#25D366', color: 'white',
              padding: '12px 24px', borderRadius: 12, fontWeight: 700,
              textDecoration: 'none', marginBottom: 12,
            }}
          >
            💬 Confirmar por WhatsApp
          </a>
          <br />
          <Link href="/productos" style={{ color: '#0D1326', fontSize: '0.9rem' }}>
            ← Ver más productos
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div style={{ maxWidth: 560, margin: '0 auto', padding: '60px 20px' }}>
      <div style={{ marginBottom: 32 }}>
        <Link href="/productos" style={{ color: '#64748b', fontSize: '0.85rem', textDecoration: 'none' }}>
          ← Volver al catálogo
        </Link>
        <h1 style={{ fontSize: '2rem', fontWeight: 800, color: '#0D1326', marginTop: 16, marginBottom: 8 }}>
          Hacer un pedido
        </h1>
        <p style={{ color: '#64748b', lineHeight: 1.6 }}>
          Completá el formulario y te confirmamos por WhatsApp. Entrega en el día para CABA y GBA.
        </p>
      </div>

      <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div>
          <label style={{ display: 'block', fontWeight: 600, fontSize: '0.85rem', color: '#0D1326', marginBottom: 6 }}>
            Nombre *
          </label>
          <input
            type="text"
            required
            value={form.nombre}
            onChange={e => set('nombre', e.target.value)}
            placeholder="Tu nombre o el del negocio"
            style={inputStyle}
          />
        </div>

        <div>
          <label style={{ display: 'block', fontWeight: 600, fontSize: '0.85rem', color: '#0D1326', marginBottom: 6 }}>
            Teléfono / WhatsApp
          </label>
          <input
            type="tel"
            value={form.telefono}
            onChange={e => set('telefono', e.target.value)}
            placeholder="+54 9 11 xxxx-xxxx"
            style={inputStyle}
          />
        </div>

        <div>
          <label style={{ display: 'block', fontWeight: 600, fontSize: '0.85rem', color: '#0D1326', marginBottom: 6 }}>
            Email
          </label>
          <input
            type="email"
            value={form.email}
            onChange={e => set('email', e.target.value)}
            placeholder="tu@email.com"
            style={inputStyle}
          />
        </div>

        <div>
          <label style={{ display: 'block', fontWeight: 600, fontSize: '0.85rem', color: '#0D1326', marginBottom: 6 }}>
            ¿Qué querés pedir? *
          </label>
          <textarea
            required
            value={form.pedido}
            onChange={e => set('pedido', e.target.value)}
            placeholder="Ej: 1kg de langostinos, 500g de salmon ahumado..."
            rows={3}
            style={{ ...inputStyle, resize: 'vertical', fontFamily: 'inherit' }}
          />
        </div>

        <div>
          <label style={{ display: 'block', fontWeight: 600, fontSize: '0.85rem', color: '#0D1326', marginBottom: 6 }}>
            Dirección de entrega
          </label>
          <input
            type="text"
            value={form.direccion}
            onChange={e => set('direccion', e.target.value)}
            placeholder="Calle, número, piso, barrio"
            style={inputStyle}
          />
        </div>

        <div>
          <label style={{ display: 'block', fontWeight: 600, fontSize: '0.85rem', color: '#0D1326', marginBottom: 6 }}>
            Horario preferido
          </label>
          <select value={form.horario} onChange={e => set('horario', e.target.value)} style={inputStyle}>
            <option value="">Cualquier horario</option>
            <option value="mañana">Mañana (9 - 13hs)</option>
            <option value="tarde">Tarde (13 - 18hs)</option>
          </select>
        </div>

        {error && (
          <div style={{ color: '#ef4444', fontSize: '0.85rem', padding: '10px 14px', background: '#fef2f2', borderRadius: 8 }}>
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={enviando}
          style={{
            background: enviando ? '#94a3b8' : '#0D1326', color: 'white',
            padding: '14px', borderRadius: 12, border: 'none',
            fontWeight: 700, fontSize: '1rem', cursor: enviando ? 'not-allowed' : 'pointer',
            marginTop: 8,
          }}
        >
          {enviando ? 'Enviando...' : 'Enviar pedido 🐟'}
        </button>

        <p style={{ fontSize: '0.75rem', color: '#94a3b8', textAlign: 'center', lineHeight: 1.6 }}>
          O escribinos directo por{' '}
          <a href={`https://wa.me/${SITE.whatsapp}`} target="_blank" rel="noreferrer" style={{ color: '#25D366', fontWeight: 600 }}>
            WhatsApp
          </a>
        </p>
      </form>
    </div>
  )
}

const inputStyle: React.CSSProperties = {
  width: '100%', padding: '11px 14px', borderRadius: 10,
  border: '1px solid #e2e8f0', fontSize: '0.9rem',
  outline: 'none', boxSizing: 'border-box', color: '#0D1326',
  background: 'white',
}
