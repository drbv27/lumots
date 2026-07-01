//La forma de un producto de producto desde Fakestore API
//SE IMPORTA DONDE HAGA FALTA PARA TENER AUTOCOMPLETADO Y CHEQUEO DE TIPOS

export interface Producto{
    id:number
    title:string
    price:number
    description:string
    category:string
    image:string
    cantidad:number
}


//La forma de una resenia. Estas SI las guardamos nosotros (en data/resenas.json)
//a traves de nuestro propio backend (Los Route Handlers de app/apo/resenas)

export interface Resena{
    id:string //la vamos a genberar automaticamente
    productoId:number //a que producto pertenece
    autor:string
    texto:string
    estrellas:number //de 0 a 5
    fecha:string
}