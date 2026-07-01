'use client'
import { Resena } from "@/types"
import { useState, useEffect } from "react"

// Recibe por props a que producto pertenecen las reseñas.
// Consume NUESTRO backend (los Route Handlers de /api/resenas) con fetch:
// el mismo fetch de la clase 4, pero ahora pegandole a nuestra propia API.
const Resenas = ({productoId}:{productoId:number}) => {
    const[resenas,setResenas] = useState<Resena[]>([])
    const[cargando,setCargando] = useState(true)


    useEffect(()=>{
        fetch(`/api/resenas?productoId=${productoId}`)
        .then(res => res.json())
        .then(data=>setResenas(data))
        .finally(()=>setCargando(false))
    },[productoId])


  return (
    <div>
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
{/*               <button
                onClick={() => borrar(r.id)}
                className="text-red-400 hover:text-red-300 text-xs"
              >
                Borrar
              </button> */}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default Resenas