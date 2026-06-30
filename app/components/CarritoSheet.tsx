'use client'   // usa el store de Zustand (hook) y maneja apertura -> Client Component

import { ShoppingCart } from 'lucide-react'
import { useCarrito } from '@/app/store/useCarrito'
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetFooter,
  SheetClose,
} from '@/components/ui/sheet'
import { Producto } from '@/types'

// El carrito ahora es un SHEET de shadcn/ui (panel deslizante), no una pagina aparte.
// El <SheetTrigger> es el icono del navbar; al hacer click se abre el panel desde la derecha.
// Radix maneja la apertura/cierre, el foco y el cierre con Escape automaticamente.
export default function CarritoSheet() {
  const items = useCarrito((state) => state.items)
  const quitar = useCarrito((state) => state.quitar)
  const vaciar = useCarrito((state) => state.vaciar)

  const cantidad = items.reduce((acc:number, it: { price: number; cantidad: number }) => acc + it.cantidad, 0)
  const total = items.reduce((acc:number, it: { price: number; cantidad: number }) => acc + it.price * it.cantidad, 0)

  return (
    <Sheet>
      {/* DISPARADOR: el icono del carrito con su badge de cantidad */}
      <SheetTrigger className="relative text-gray-300 hover:text-white" title="Ver carrito">
        <ShoppingCart className="w-6 h-6" />
        {cantidad > 0 && (
          <span className="absolute -top-2 -right-2 bg-teal-400 text-slate-900 text-xs font-bold rounded-full w-5 h-5 grid place-items-center">
            {cantidad}
          </span>
        )}
      </SheetTrigger>

      {/* CONTENIDO: el panel. Lo pintamos con los colores de Lumo (slate/teal). */}
      <SheetContent className="bg-slate-900 text-white border-slate-700 w-full sm:max-w-md">
        <SheetHeader>
          <SheetTitle className="text-white text-xl">Tu carrito</SheetTitle>
          <SheetDescription className="sr-only">
            Lista de productos que agregaste al carrito.
          </SheetDescription>
        </SheetHeader>

        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center gap-4 px-4 text-center">
            <p className="text-gray-400">Tu carrito esta vacio.</p>
            <SheetClose className="bg-teal-500 hover:bg-teal-400 text-slate-900 font-semibold px-5 py-2 rounded-lg">
              Seguir comprando
            </SheetClose>
          </div>
        ) : (
          <>
            {/* Lista de items (con scroll si son muchos) */}
            <ul className="flex-1 overflow-y-auto flex flex-col gap-3 px-4">
              {items.map((it:Producto) => (
                <li key={it.id} className="flex items-center gap-3 bg-slate-800 rounded-lg p-3">
                  <img
                    src={it.image}
                    alt={it.title}
                    className="w-14 h-14 object-contain bg-white rounded p-1"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-sm line-clamp-1">{it.title}</p>
                    <p className="text-gray-400 text-xs">
                      ${it.price} x {it.cantidad} ={' '}
                      <span className="text-teal-400 font-bold">${(it.price * it.cantidad).toFixed(2)}</span>
                    </p>
                  </div>
                  <button
                    onClick={() => quitar(it.id)}
                    className="text-red-400 hover:text-red-300 text-sm px-1"
                  >
                    Quitar
                  </button>
                </li>
              ))}
            </ul>

            {/* Pie: total y acciones */}
            <SheetFooter className="border-t border-slate-700">
              <div className="flex items-center justify-between mb-2">
                <span className="text-lg font-bold">Total</span>
                <span className="text-lg font-bold text-teal-400">${total.toFixed(2)}</span>
              </div>
              <button className="bg-teal-500 hover:bg-teal-400 text-slate-900 font-semibold px-4 py-2 rounded-lg w-full">
                Finalizar compra
              </button>
              <button
                onClick={vaciar}
                className="bg-slate-700 hover:bg-slate-600 px-4 py-2 rounded-lg w-full"
              >
                Vaciar carrito
              </button>
            </SheetFooter>
          </>
        )}
      </SheetContent>
    </Sheet>
  )
}
