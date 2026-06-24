'use client'

import { useCarrito } from "../store/useCarrito"
import { Producto } from "@/types"

const BotonAgregar = ({producto}:{ producto:Producto }) => {
    const agregar = useCarrito((state) => state.agregar)

  return (
    <button
        onClick={()=>agregar(producto)}
        className="bg-teal-500 hover:bg-teal-400 text-slate-900 font-semibold px-6 py-3 rounded-lg"
    >
        Agregar
    </button>
  )
}

export default BotonAgregar