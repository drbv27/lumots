'use client'   // usa el store de Zustand (hook) -> Client Component

import Link from 'next/link'
import { useCarrito } from '@/app/store/useCarrito'

export default function IconoCarrito() {
  const cantidad = useCarrito((state) =>
    state.items.reduce((acc, it) => acc + it.cantidad, 0)
  )

  return (
    <Link href="/carrito" className="relative text-gray-300 hover:text-white text-xl" title="Ver carrito">
      🛒
      {cantidad > 0 && (
        <span className="absolute -top-2 -right-2 bg-teal-400 text-slate-900 text-xs font-bold rounded-full w-5 h-5 grid place-items-center">
          {cantidad}
        </span>
      )}
    </Link>
  )
}