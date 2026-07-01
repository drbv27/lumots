// ROUTE HANDLER = un endpoint de backend dentro de Next.
// El archivo se llama route.ts y vive en app/api/.../  -> la URL es /api/resenas
// Exportamos una funcion por cada metodo HTTP que queremos atender.

import { NextResponse } from "next/server";
import { guardarResenas, leerResenas } from "@/lib/resenas";
import { Resena } from "@/types";

// GET /api/resenas?productoId=5  ->  devuelve las reseñas de ese producto.
// (sin productoId, devuelve todas)

export async function GET(request:Request){
    //leer los query params de la url
    const {searchParams} = new URL(request.url)
    const productoId = searchParams.get('productoId')

    const todas = await leerResenas()

    const resultado = productoId
                        ? todas.filter((resena)=> resena.productoId === Number(productoId))
                        : todas

    return NextResponse.json(resultado)

}

// POST /api/resenas  ->  crea una reseña nueva y la GUARDA en el archivo (persiste de verdad)
export async function POST(request:Request){
    const body = await request.json()

    const { productoId, autor, texto, estrellas } = body

    //validamos sencillo si tiene todos los datos
    //para ejmplo pongo 3 ud s completan

    if(!autor || !texto || !productoId){
        return NextResponse.json(
            {error:"Faltan datos: autor y... son obligatorios"},
            {status:400})
    }

    //el servidor arma la resena completa por nosotros
    const nueva: Resena = {
        id:Math.random().toString(),
        productoId:Number(productoId),
        autor,
        texto,
        estrellas: Number(estrellas) || 5, //cuando terminen el de arriba quiten este o
        fecha: new Date().toISOString()
    }

    const todas = await leerResenas()
    todas.push(nueva)
    await guardarResenas(todas)

    return NextResponse.json(nueva,{status:201})
}
