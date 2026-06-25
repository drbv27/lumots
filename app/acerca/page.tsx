
const AcercaPage = () => {
  return (
    <div className="max-w-3xl mx-auto p-6">
        <h1 className="text-2xl font-bold mb-4">Acerca de Lumo</h1>
        <p className="text-gray-400 mb-3">
            Tienda online hecha con Next.js y TypeScript. El catalogo y el detalle son Server
            Components async: el fetch corre en el servidor y el HTML llega con los datos adentro.
        </p>
        <p className="text-gray-400">
            Esta pagina tambien es un Server Component: solo muestra, no necesita interactividad.
        </p>
    </div>
  )
}

export default AcercaPage