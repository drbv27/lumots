'use client'
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

const CarritoSheet = () => {
  return (
    <Sheet>
        <SheetTrigger>
            <span className="cursor-pointer">ver sheet</span>
        </SheetTrigger>
        <SheetContent>
            <SheetHeader>
            <SheetTitle>Hola desde mi Sheet</SheetTitle>
            <SheetDescription>This action cannot be undone.</SheetDescription>
            <p>Hola aqui puedo colocar lo que quiera</p>
            </SheetHeader>
        </SheetContent>
    </Sheet>
  )
}

export default CarritoSheet