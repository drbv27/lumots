import { MoveLeft } from "lucide-react"
import Link from "next/link"


const NotFound = () => {
  return (
    <div className="flex flex-col items-center justify-center text-center px-6 py-20 min-h-[70vh]">
        <p className="text-8xl md:9xl font-extrabold leading-none text-sky-400">404</p>
        <h1 className="mt-6 text-2xl font-bold">Esta pagina se perdio</h1>
        <p className="mt-2 text-gray-400 max-w-md">
            El enlace o la url que seguiste, no existe o el producto ya no esta disponible
        </p>
        <Link 
            href="/"
            className="flex mt-8 bg-sky-500 hover:bg-sky-400 text-slate-900 font-semibold px-6 py-3 rounded-lg"
        >
            <MoveLeft/> <span>Volver al inicio</span>
        </Link>
    </div>
  )
}

export default NotFound