'use client'   // tiene estado y un formulario interactivo -> Client Component

import { useState, useEffect } from 'react'
import { Resena } from '@/types'

// Recibe por props a que producto pertenecen las reseñas.
// Consume NUESTRO backend (los Route Handlers de /api/resenas) con fetch:
// el mismo fetch de la clase 4, pero ahora pegandole a nuestra propia API.
export default function Resenas({ productoId }: { productoId: number }) {
  const [resenas, setResenas] = useState<Resena[]>([])
  const [cargando, setCargando] = useState(true)

  // Campos del formulario (forms controlados, como en la clase 3).
  const [autor, setAutor] = useState('')
  const [texto, setTexto] = useState('')
  const [estrellas, setEstrellas] = useState(5)
  const [enviando, setEnviando] = useState(false)

  // Al montar: GET de las reseñas de ESTE producto a nuestro Route Handler.
  useEffect(() => {
    fetch(`/api/resenas?productoId=${productoId}`)
      .then((res) => res.json())
      .then((data) => setResenas(data))
      .finally(() => setCargando(false))
  }, [productoId])

  // Enviar una reseña nueva: POST a /api/resenas.
  async function enviar(e: React.FormEvent) {
    e.preventDefault() // sin esto, el navegador recarga la pagina al enviar el form
    setEnviando(true)

    const res = await fetch('/api/resenas', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ productoId, autor, texto, estrellas }),
    })

    if (res.ok) {
      // El servidor nos devuelve la reseña creada (con id y fecha).
      const creada: Resena = await res.json()
      // La agregamos a la lista sin recargar (inmutabilidad, como la clase 3).
      setResenas((prev) => [...prev, creada])
      setAutor('')
      setTexto('')
      setEstrellas(5)
    }
    setEnviando(false)
  }

  // Borrar una reseña: DELETE a /api/resenas/<id>.   (lo conectamos en el paso 8)
  async function borrar(id: string) {
    const res = await fetch(`/api/resenas/${id}`, { method: 'DELETE' })
    if (res.ok) {
      setResenas((prev) => prev.filter((r) => r.id !== id))
    }
  }

  return (
    <section className="mt-12 border-t border-slate-700 pt-8">
      <h2 className="text-xl font-bold mb-4">
        Reseñas {!cargando && <span className="text-gray-500 text-base">({resenas.length})</span>}
      </h2>

      {/* FORMULARIO: crea una reseña (POST) */}
      <form onSubmit={enviar} className="bg-slate-800 rounded-lg p-4 mb-6 flex flex-col gap-3">
        <input
          type="text"
          placeholder="Tu nombre"
          value={autor}
          onChange={(e) => setAutor(e.target.value)}
          className="bg-slate-900 border border-slate-700 rounded px-3 py-2 outline-none focus:border-teal-400"
        />
        <textarea
          placeholder="Tu opinion sobre el producto..."
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          rows={3}
          className="bg-slate-900 border border-slate-700 rounded px-3 py-2 outline-none focus:border-teal-400 resize-none"
        />
        <div className="flex items-center justify-between gap-3">
          <label className="text-sm text-gray-400 flex items-center gap-2">
            Estrellas:
            <select
              value={estrellas}
              onChange={(e) => setEstrellas(Number(e.target.value))}
              className="bg-slate-900 border border-slate-700 rounded px-2 py-1 outline-none focus:border-teal-400"
            >
              {[5, 4, 3, 2, 1].map((n) => (
                <option key={n} value={n}>{n} ★</option>
              ))}
            </select>
          </label>
          <button
            type="submit"
            disabled={enviando}
            className="bg-teal-500 hover:bg-teal-400 disabled:opacity-50 text-slate-900 font-semibold px-5 py-2 rounded-lg"
          >
            {enviando ? 'Enviando...' : 'Publicar reseña'}
          </button>
        </div>
      </form>

      {/* LISTA: las reseñas existentes (GET) */}
      {cargando ? (
        <p className="text-gray-500">Cargando reseñas...</p>
      ) : resenas.length === 0 ? (
        <p className="text-gray-500">Todavia no hay reseñas. Se la primera!</p>
      ) : (
        <ul className="flex flex-col gap-3">
          {resenas.map((r) => (
            <li key={r.id} className="bg-slate-800 rounded-lg p-4">
              <div className="flex items-center justify-between mb-1">
                <span className="font-semibold">{r.autor}</span>
                <span className="text-yellow-400">{'★'.repeat(r.estrellas)}</span>
              </div>
              <p className="text-gray-300 text-sm mb-2">{r.texto}</p>
              <button
                onClick={() => borrar(r.id)}
                className="text-red-400 hover:text-red-300 text-xs"
              >
                Borrar
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}