'use client'   // error.tsx siempre es Client Component

// Next muestra esto si el Server Component de esta ruta tira un error.
// Recibe el error (para mostrarlo) y reset (para reintentar renderizar).
export default function Error({
  error,
  reset,
}: {
  error: Error
  reset: () => void
}) {
  return (
    <main className="max-w-3xl mx-auto p-6 text-center py-20">
      <h1 className="text-2xl font-bold mb-3">Upsss...Algo salio mal</h1>
      <p className="text-gray-400 mb-6">{error.message}</p>
      <button
        onClick={reset}
        className="bg-teal-500 hover:bg-teal-400 text-slate-900 font-semibold px-6 py-3 rounded-lg"
      >
        Reintentar
      </button>
    </main>
  )
}