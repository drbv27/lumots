// Helpers para leer y escribir nuestra "base de datos": el archivo data/resenas.json.
// IMPORTANTE: esto usa 'fs' (el sistema de archivos), que SOLO existe en el servidor.
// Por eso solo se puede importar desde Route Handlers (o Server Components), NUNCA
// desde un Client Component ('use client').

import { Resena } from "@/types";
import {promises as fs} from 'fs'
import path from "path";

//process.cwd() = la raiz del proyecto. Apuntamos al archivo JSON
const archivoResenas = path.join(process.cwd(),'data','resenas.json')

//lee el archivo y lo devuelve parseado al archivo json
export async function leerResenas():Promise<Resena[]>{
    const contenido = await fs.readFile(archivoResenas,'utf-8')
    return JSON.parse(contenido)
}

//sobreescribir el archivo conel array que le pasemos(con sangria para que sea legible)
export async function guardarResenas(resenas:Resena[]):Promise<void>{
    await fs.writeFile(archivoResenas, JSON.stringify(resenas,null,2),'utf-8')
}