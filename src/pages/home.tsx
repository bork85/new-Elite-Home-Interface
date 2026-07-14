import { Button } from '@/components/UI/button';
import { Field } from '@/components/UI/field';
import {MapPin, Bed, House, CreditCard} from 'lucide-react';
import HeroImg from "@/assets/Imagem-sessão-1.webp";
import FotoCachorrinho from "@/assets/foto-cachorrinho.webp";
import FotoFamilia from "@/assets/Foto-família-feliz.webp";
import FotoCasa from "@/assets/Imagem-sessão-2.webp";

export function Home() {
    return (
        <main className="flex flex-col items-center justify-center w-full">
            <div id="hero" className='w-full max-h-screen flex flex-col relative'>
                <img src={HeroImg} alt="Hero" className="w-full aspect-video object-cover object-center overflow-y-hidden" />
                <div className="flex flex-col items-center justify-center w-135 max-w-full h-fit bg-white mt-auto md:ml-16 md:absolute md:bottom-1/10">
                    <h2 className="p-4 font-extrabold text-2xl">Encontre um lar perfeito pra você</h2>
                    <form className="flex flex-col items-center justify-center w-full h-full gap-4">
                        <Field icon={<MapPin />} label="Cidade" htmlFor='city' className="w-11/12">
                            <input id="city" type="text" placeholder="Busque por cidade" className="w-full placeholder:text-xs" />
                        </Field>
                        <Field icon={<House />} label="Bairro" htmlFor='neighborhood' className="w-11/12">
                            <input id="neighborhood" type="text" placeholder="Busque por bairro" className="w-full placeholder:text-xs" />
                        </Field>
                        <div className="flex gap-4 w-11/12">
                            <Field icon={<CreditCard />} label="Valor até" htmlFor='maxPrice' className="w-full">
                                <input id="maxPrice" type="text" placeholder="Informe valor..." className="w-full placeholder:text-xs" />
                            </Field>
                            <Field icon={<Bed />} label="Quartos" htmlFor='bedrooms' className="w-full">
                                <input id="bedrooms" type="text" placeholder="Nº de quartos" className="w-full placeholder:text-xs" />
                            </Field>

                        </div>
                        <Button 
                            type="submit" 
                            className="w-11/12 h-10 m-6 bg-primary text-white rounded-md hover:bg-primary-dark">
                                Buscar
                        </Button>
                    </form>
                </div>              
            </div>
            <div className='flex flex-col w-full md:w-4/5 lg:w-max-260 gap-10 my-10 lg:my-20 lg:gap-20'>
                <div className="flex flex-col items-center justify-center gap-4 lg:flex-row md:gap-8 bg-neutral text-white w-full">
                    <img src={FotoCasa} alt="imagem casa dos sonhos" className='w-full lg:max-w-[50%]' />
                    <div className='flex flex-col items-center justify-center gap-4 lg:gap-0 lg:pb-[1%] min-h-80'>
                        <h2 className='font-bold text-3xl mx-[8%] text-start'>Imóvel dos seus sonhos, do seu jeito</h2>
                        <p className='m-[8%] text-start text-xl'>Aqui você encontra o imóvel ideal para você, seja grande, pequeno, seja uma casa, um apartamento, em um lugar mais afastado, ou próximo em região metropolitana, você escolhe!</p>
                        <Button className='bg-white text-black-blue w-[82%] text-xl'>Conhecer Imóveis</Button>
                    </div>
                </div>
                <div className="flex flex-col-reverse items-center justify-center gap-4 lg:flex-row md:gap-8 bg-primary text-white w-full h-270">
                    <div className='flex flex-col items-center justify-center gap-4 lg:gap-0 lg:pb-[1%] min-h-80 h-full'>
                        <h2 className='font-bold text-3xl mx-[8%] text-start'>Lazer total para o seu pet, seja ele qual for</h2>
                        <p className='m-[8%] text-start text-xl'>Encontre o lar ideal para seu pet, com todo o conforto, espaço, tudo o que é necessário para que ele possa ter uma vida saudável do jeitinho que você quiser.</p>
                        <Button className='bg-white text-black-blue w-[82%] text-xl'>Conhecer Imóveis</Button>
                    </div>
                    <img src={FotoCachorrinho} alt="imagem de um cachorrinho feliz" className='w-full lg:w-3/5' />
                </div>
                <div className="flex flex-col items-center justify-center gap-4 lg:flex-row md:gap-8 bg-warning text-black-blue w-full">
                    <img src={FotoFamilia} alt="imagem de uma família feliz" className='w-full lg:w-3/5' />
                    <div className='flex flex-col items-center justify-center gap-4 lg:gap-0 lg:pb-[1%] min-h-80'>
                        <h2 className='font-bold text-3xl mx-[8%] text-start'>Um lar para chamar de seu</h2>
                        <p className='m-[8%] text-start text-xl'>Do seu jeito, quando quiser, onde quiser, e o quanto quiser pagar, venha conhecer seu novo lar!</p>
                        <Button className='bg-black-blue text-white w-[82%] text-xl'>Conhecer Imóveis</Button>
                    </div>
                </div>
            </div>

        </main>
    )
}