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
    <div className="max-w-3xl mx-auto p-6">
        <h1 className="text-2xl font-bold mb-6">Tu Carrito</h1>
        <ul className="flex flex-col gap-3">
            {items.map((item:Producto)=>(
                <li key={item.id}>
                    <img 
                        src={item.image} 
                        alt={item.title}
                        className="w-16 h-16 object-contain bg-white rounded p-1" 
                    />
                    <div className="flex-1">
                        <p className="font-semibold line-clamp-1">{item.title}</p>
                        <p className="text-gray-400 text-sm">
                            $ {item.price} x {item.cantidad} = {' '}
                            <span className="text-teal-400 font-bold text-base">
                                $ {(item.price*item.cantidad).toFixed(2)}
                            </span>
                        </p>
                    </div>
                    <button onClick={()=>quitar(item.id)} className="text-red-400 hover:text-red-300 px-2 cursor-pointer">
                        Quitar
                    </button>
                </li>
            ))}
        </ul>
        <div className="flex items-center justify-between mt-6 border-t border-slate-700 pt-4">
            <p className="text-xl font-bold">
                Total: <span className="text-teal-400">{total.toFixed(2)}</span>
            </p>
            <button onClick={vaciar} className="bg-slate-700 hover:bg-slate-600 px-4 py-2 rounded-lg cursor-pointer">
                Vaciar Carrito
            </button>
        </div>
    </div>
  )
}

export default CarritoPage