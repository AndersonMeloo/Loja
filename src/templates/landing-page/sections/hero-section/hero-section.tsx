import { ArrowRight, Clock, Store } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '../../../../components/ui/button';

export const HeroSection = () => {
    return (
        <section className="container relative flex items-center justify-center mt-16">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 min-h-[20rem] md:h-[36rem] items-center">
                <div className="flex flex-col items-center justify-center gap-4 md:items-start lg:items-start">
                    <h1 className="text-center md:text-left text-gray-100 text-heading-hg font-sans">
                        Emagreça com saúde de forma prática e comprovada
                    </h1>

                    <div className="flex flex-col items-center justify-center gap-4 md:items-start lg:items-start">
                        <div>
                            <div className="flex items-center gap-2">
                                <Clock className="text-cyan-100 h-4 w-4" />
                                <span className="text-body-md text-gray-200">
                                    Comece sua transformação em menos de 5 minutos por dia
                                </span>
                            </div>

                            <div className="flex items-center gap-2">
                                <Store className="text-cyan-100 h-4 w-4" />
                                <span className="text-body-md text-gray-200">
                                   Acompanhe seus resultados e veja sua evolução em tempo real
                                </span>
                            </div>
                        </div>

                        <div className="text-white flex flex-col gap-2 mt-5 items-center md:items-start ls:items-start">
                            <Button className="rounded-full w-fit" asChild>
                                <Link href="/criar-loja">
                                    Começar agora
                                    <ArrowRight />
                                </Link>
                            </Button>

                            <p className="text-gray-300 text-body-xs">
                                Não precisa de cartão de crédito
                            </p>
                        </div>
                    </div>
                </div>

                <div className="relative h-[20rem] hidden md:h-full order-first md:order-last items-center justify-center md:flex lg:flex">
                    <Image
                        src="/hero-section.png"
                        alt="Ilustração com ícones de store, tag e sacola"
                        width={200}
                        height={400}
                        className="h-full w-auto object-contain"
                    />
                </div>
            </div>
        </section>
    );
};