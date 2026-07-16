import { Badges } from "@/components/UI/badges"
import { Button } from "@/components/UI/button"
import type { AdvertisementType } from "@/types/advetisement.types"
import { Armchair, Bed, Building, Car, PawPrint, Ruler, ShowerHead, Train } from "lucide-react"
import { useParams } from "react-router"
import imageApto from "@/assets/apto1.webp";

export function Advertisement() {
    const { id } = useParams<{ id: string }>()
    //const advertisement: AdvertisementType = await fetch(`http://localhost:3000/advertisements/${id}`)
    const advertisement: AdvertisementType = {
        image: imageApto,
        type: "Apartamento",
        description: "Apartamento em ótimo estado, próximo a tudo. Possui varanda e vista panorâmica. /n Lorem ipsum dolor sit amet consectetur, adipisicing elit. Tenetur veritatis labore eos quod nobis iure consequuntur fugiat exercitationem maxime. Odio ullam perspiciatis rerum quia nihil eligendi sequi error id cupiditate. /n Lorem ipsum dolor sit amet consectetur, adipisicing elit. Tenetur veritatis labore eos quod nobis iure consequuntur fugiat exercitationem maxime. Odio ullam perspiciatis rerum quia nihil eligendi sequi error id cupiditate.",
        size: 80,
        number_of_rooms: 2,
        number_of_bathrooms: 1,
        number_of_garages: 1,
        total_value: 500000,
        rental_value: 2500,
        condo_value: 385,
        address: "Rua das Flores, 123 - São Paulo/SP",
        latitude: -23.550520,
        longitude: -46.633309,
        taxes: 1000,
        are_Pets_Allowed: true,
        is_Furnished: false,
        is_Near_Subway: true,
        floor: 5,
        is_Rent: true,
        is_Sale: false
    }
    const sum_value = advertisement.rental_value + advertisement.taxes + advertisement.condo_value;
    return (
        <div className="pt-15">
            <div className="w-full h-full flex items-center justify-center bg-light">
                <div>
                    <h1>{advertisement.type} para {(advertisement.is_Rent) && 'alugar'} {(advertisement.is_Rent) && (advertisement.is_Sale) && "/"} {(advertisement.is_Sale) && 'vender'} com {advertisement.size}m², {advertisement.number_of_rooms} quarto(s), {advertisement.number_of_garages} vaga(s)</h1>
                    <h2>Total: R$ {advertisement.total_value.toLocaleString('pt-BR')}</h2>
                    <h2>Aluguel: R$ {advertisement.rental_value.toLocaleString('pt-BR')}</h2>
                    <Button>Agendar visita</Button>
                </div>
                <img src={advertisement.image} alt="imagem apto" className="w-1/2"/>
            </div>
            <div></div>
            <div>                
                <div className="w-full flex items-center gap-4">
                    <div className="w-full md:w-2/3">
                        <div className="grid lg:grid-cols-4">
                            <Badges icon={<Ruler />} label={`${advertisement.size}m²`} />                       
                            <Badges icon={<Bed />} label={`${advertisement.number_of_rooms} quarto(s)`} />                       
                            <Badges icon={<ShowerHead />} label={`${advertisement.number_of_bathrooms} banheiro(s)`} />                       
                            <Badges icon={<Car />} label={`${advertisement.number_of_garages} vaga(s)`} />                       
                            <Badges icon={<Building />} label={`${advertisement.floor}º andar`} />                       
                            <Badges icon={<PawPrint />} label={(advertisement.are_Pets_Allowed) ? 'Aceita' : 'Não aceita'} />                       
                            <Badges icon={<Armchair />} label={(advertisement.is_Furnished) ? 'Mobiliado' : 'Sem mobilia'} />                       
                            <Badges icon={<Train />} label={(advertisement.is_Near_Subway) ? 'Metrô proximo' : 'Distante do metrô'} />                       
                        </div>
                        <p>{advertisement.description}</p>
                        <p>{id}</p>
                    </div>
                    <div className="w-1/3">                    
                        <div className="w-full border border-light flex flex-col items-center justify-center gap-4 p-4">
                            <div className="w-full flex items-center justify-between text-light">
                                <p>Aluguel</p>
                                <p>R$ {advertisement.rental_value.toLocaleString('pt-BR')}</p>
                            </div>
                            <div className="w-full flex items-center justify-between text-light">
                                <p>Condominio</p>
                                <p>R$ {advertisement.condo_value.toLocaleString('pt-BR')}</p>
                            </div>
                            <div className="w-full flex items-center justify-between text-light">
                                <p>IPTU</p>
                                <p>R$ {advertisement.taxes.toLocaleString('pt-BR')}</p>
                            </div>
                            <div className="w-full flex items-center justify-between text-black-blue text-xl border-t border-light">
                                <p>Total</p>
                                <p>R$ {sum_value.toLocaleString('pt-BR')}</p>
                            </div>
                        </div>
                        <div className="w-full border border-light">
                            <form action="submit">
                                <p>Formulário de agendamento de visita</p>
                                <label htmlFor="visitor">Nome</label>
                                <input id='visitor'type="text" placeholder="Seu nome aqui..."/>
                                <label htmlFor="visitorPhone">Telefone(WhatsApp)</label>
                                <input id='visitorPhone'type="tel" placeholder="Número para contato..."/>
                                <label htmlFor="visitorEmail">E-mail</label>
                                <input id='visitorEmail'type="email" placeholder="Seu melhor e-mail..."/>
                                <div>
                                    <label htmlFor="visitDate">Nome</label>
                                    <input id='visitDate'type="date" placeholder="01/01/2000"/>
                                    <label htmlFor="visitor">Nome</label>
                                    <input id='visitHour'type="time" placeholder="08:00"/>
                                </div>
                                <Button type="submit" className="bg-primary text-white/80">Agendar visita</Button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>

    )
}