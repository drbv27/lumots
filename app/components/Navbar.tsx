import Link from 'next/link'
import Logo from '@/app/components/Logo'
import IconoCarrito from '@/app/components/IconoCarrito'
import CarritoSheet from './CarritoSheet'

// Server Component (sin 'use client'): solo arma la barra.
// Contiene IconoCarrito, que SI es Client Component. Eso esta permitido.
export default function Navbar() {
  return (
    <nav className="flex items-center justify-between px-6 py-4 bg-slate-800 shadow-lg sticky top-0 z-10">
      <Link href="/">
        <Logo />
      </Link>
      <div className="flex items-center gap-6">
        <Link href="/" className="text-gray-300 hover:text-white">Catalogo</Link>
        <Link href="/acerca" className="text-gray-300 hover:text-white">Acerca</Link>
        <IconoCarrito />
        <CarritoSheet/>
      </div>
    </nav>
  )
}
