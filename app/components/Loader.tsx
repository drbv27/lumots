// Loader "three-bounce" estilo SpinKit, con Tailwind. Solo muestra -> Server Component.
export default function Loader({ texto = "Cargando..." }: { texto?: string }) {
  return (
    <div className="flex flex-col items-center justify-center gap-5 py-24">
      <div className="flex gap-2">
        <span className="w-4 h-4 rounded-full bg-teal-400 animate-bounce [animation-delay:-0.3s]"></span>
        <span className="w-4 h-4 rounded-full bg-teal-400 animate-bounce [animation-delay:-0.15s]"></span>
        <span className="w-4 h-4 rounded-full bg-teal-400 animate-bounce"></span>
      </div>
      <p className="text-gray-400 text-sm">{texto}</p>
    </div>
  )
}