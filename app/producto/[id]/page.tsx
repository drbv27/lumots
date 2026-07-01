import Link from "next/link"
import { Producto } from "@/types"
import { notFound } from "next/navigation"
import BotonAgregar from "@/app/components/BotonAgregar"
import Resenas from "@/app/components/Resenas"


//de next 15+, params llega a los server componets como una Promise.
//por eso el componente debe ser async y hacemos await

const ProductPage = async ( { params }:{ params:Promise<{id:string} >} ) => {
    const {id} = await params

    const res = await fetch(`https://fakestoreapi.com/products/${id}`)

    if (!res.ok) notFound()

    const producto:Producto = await res.json()

  return (
    <div className="max-w-3xl mx-auto p-6">
      <Link href="/" className="text-teal-400 hover:underline">&larr; Volver al catalogo</Link>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-4">
        <img src={producto.image} alt={producto.title} className="h-72 w-full object-contain bg-white rounded-lg p-4" />
        <div>
          <span className="text-xs uppercase text-gray-500">{producto.category}</span>
          <h1 className="text-2xl font-bold mb-2">{producto.title}</h1>
          <p className="text-3xl font-bold text-teal-400 mb-4">${producto.price}</p>
          <p className="text-gray-400 mb-6">{producto.description}</p>
          {/* La parte interactiva se delega al Client Component */}
          <BotonAgregar producto={producto} />
          <Resenas productoId={producto.id}/>
        </div>
      </div>
    </div>
  )
}

export default ProductPage