export interface CardProps {
    image: string;
    type: string;
    total_value: number;
    rental_value: number;
    size: number;
    number_of_rooms: number;
    address: string;
}

export function Card(data: CardProps) {
    return (
        <div className="flex flex-col items-start justify-center w-full h-full p-4 gap-2">
            <img src={data.image} alt="imagem imovel" className="max-h-96" />
            <p className="text-start pt-2">{data.type}</p>
            <p className="font-bold text-xl text-start">{data.total_value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })} total</p>
            <p className="text-start pb-4">{data.rental_value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })} aluguel</p>
            <p className="font-bold text-start">{`${data.size} m² - ${data.number_of_rooms} quartos`}</p>
            <p className="text-start">{data.address}</p>
        </div>
    )
}