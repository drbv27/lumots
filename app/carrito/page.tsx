'use client'
import Link from "next/link"
import { useCarrito } from "../store/useCarrito"
import { Producto } from "@/types"
import { MoveLeft } from "lucide-react"

const CarritoPage = () => {
    const items = useCarrito((state) => state.items)
    const quitar = useCarrito((state) => state.quitar)
    const vaciar = useCarrito((state) => state.vaciar)

    const total = items.reduce((acc:number, it: { price: number; cantidad: number }) => acc + it.price * it.cantidad, 0)

    if(items.length ===0){
        return(
            <div className="max-w-4xl mx-auto p-6 text-center">
                <h1 className="text-2xl font-bold mb-3">Tu carrito esta vacio</h1>
                <p className="text-gray-400 mb-6">Todavia no agregaste productos</p>
                <Link 
                    href="/"
                    className=" max-w-3xl mx-auto mt-8 bg-teal-500 hover:bg-teal-400 text-slate-900 font-semibold px-6 py-3 rounded-lg"
                >
                    Volver al inicio
                </Link>
            </div>
        )
    }

  return (
    <div>
        <ul>
            {items.map((item:Producto)=>(
                <p key={item.id}>{item.title}</p>
            ))}
        </ul>
    </div>
  )
}

export default CarritoPage