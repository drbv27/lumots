import { create } from 'zustand'

export const useCarrito = create((set) => ({
  items: [],
  agregar: (producto) =>
    set((state) => {
      const existe = state.items.find((it) => it.id === producto.id)
      if (existe) {
        return {
          items: state.items.map((it) =>
            it.id === producto.id ? { ...it, cantidad: it.cantidad + 1 } : it
          ),
        }
      }
      return { items: [...state.items, { ...producto, cantidad: 1 }] }
    }),
  quitar: (id) => set((state) => ({ items: state.items.filter((it) => it.id !== id) })),
  vaciar: () => set({ items: [] }),
}))