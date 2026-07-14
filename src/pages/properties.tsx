import { Card } from "@/components/card"
import Img from "@/assets/Imagem-sessão-2.webp"
import { Building, MapPin, SlidersHorizontal } from "lucide-react"
import { Button } from '@/components/UI/button';

export function Properties() {
    const data = {
        image: Img,
        type: "Apartamento",
        total_value: 500000,
        rental_value: 2000,
        size: 80,
        number_of_rooms: 3,
        address: "Rua das Flores, 123 - São Paulo/SP"
    }
    return (
        <div className="w-full h-full flex flex-col items-center justify-center gap-4 p-1/10 pt-20">
            <div className="w-full h-20 flex items-center justify-between px-4 md:px-15 md:gap-10">
                <div className="flex items-center justify-start gap-10">
                    <div className="h-16 w-full max-w-105 flex flex-row items-center justify-between gap-4 px-4 border border-light/80">
                        <MapPin size={32}/>
                        <input type="text" placeholder="Buscar..." className="max-w-100 w-full p-2" />
                        <Button onClick={()=>console.log("cliquei!")} className="md:hidden bg-transparent hover:bg-light/10 text-black-blue hover:text-black-blue flex flex-row items-center justify-center gap-4 h-full">
                            <SlidersHorizontal size={32} />
                        </Button>
                    </div>
                    <div className="hidden md:flex flex-row items-center justify-center border border-light/80 h-16 px-4 w-32">
                        <Button onClick={()=>console.log("cliquei!")} className="bg-transparent hover:bg-light/10 text-black-blue hover:text-black-blue flex flex-row items-center justify-center gap-4 h-full">
                            <SlidersHorizontal size={30} /> Filtros
                        </Button>
                    </div>
                </div>
                <div className="hidden md:flex flex-row items-center justify-center border border-light/80 h-16 px-4 w-44">
                    <Button onClick={()=>console.log("cliquei!")} className="bg-transparent hover:bg-light/10 text-black-blue hover:text-black-blue flex flex-row items-center justify-center gap-4 h-full">
                        <Building size={30} /> Meus Imoveis
                    </Button>
                </div>
                
            </div>
            <div>
                <p className="font-bold">03 casas e apartamentos encontrados</p>
                <p className="text-xs">para alugar em Ruas das Flores - São Paulo/SP</p>
            </div>
            <div className="w-fit h-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 items-center justify-center">
                <Card 
                    image={data.image}
                    type={data.type}
                    total_value={data.total_value}
                    rental_value={data.rental_value}
                    size={data.size}
                    number_of_rooms={data.number_of_rooms}
                    address={data.address}
                />
                <Card 
                    image={data.image}
                    type={data.type}
                    total_value={data.total_value}
                    rental_value={data.rental_value}
                    size={data.size}
                    number_of_rooms={data.number_of_rooms}
                    address={data.address}
                />
                <Card 
                    image={data.image}
                    type={data.type}
                    total_value={data.total_value}
                    rental_value={data.rental_value}
                    size={data.size}
                    number_of_rooms={data.number_of_rooms}
                    address={data.address}
                />
            </div>
        </div>
    )
}