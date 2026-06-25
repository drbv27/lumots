// Logo de la marca "Lumo". Solo muestra (JSX puro) -> Server Component.
export default function Logo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <span className="grid place-items-center w-9 h-9 rounded-xl bg-gradient-to-br from-teal-400 to-sky-500 shadow-lg shadow-teal-500/30">
        <svg viewBox="0 0 32 32" className="w-5 h-5">
          <path
            d="M16 3c1 8 5 12 13 13-8 1-12 5-13 13-1-8-5-12-13-13 8-1 12-5 13-13Z"
            fill="#0f172a"
          />
        </svg>
      </span>
      <span className="text-xl font-extrabold tracking-tight text-white">
        Lumo<span className="text-teal-400">.</span>
      </span>
    </div>
  )
}