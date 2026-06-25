import Link from "next/link"
import {Producto}  from "@/types"


//Este va a ser un server component, por lo tanto no usaremos 'use client'
//hacemos el fetch con await y mandamos el html listo
//no hay useState ni useEffect, recuerden lo hooks solo funcionan en componetes de cliente
const Home = async () => {
  const res = await fetch("https://fakestoreapi.com/products")
  const productos: Producto[] = await res.json()


  return (
    <main className="max-w-5xl mx-auto p-6 bg-slate-800">
      <h1 className="text-2xl font-bold mb-6">Catalogo</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {productos.map((producto)=>(
          <Link
            href={`/producto/${producto.id}`}
            key={producto.id}
            className="bg-slate-800 rounded-lg p-4 hover:scale-105 transition-transform flex flex-col"
          >
            <img 
              src={producto.image} 
              alt={producto.title}
              className="h-40 w-full object-contain mb-3 bg-white rounded p-2"  
            />
            <h2 className="text-sm font-semibold line-clamp-2 mb-1 flex-1">{producto.title}</h2>
            <p className="text-teal-400 font-bold">$ {producto.price}</p>
          </Link>
        ))}
      </div>
    </main>
  )
}

export default Home