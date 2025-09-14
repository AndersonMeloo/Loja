import Image from "next/image"

const customerStories = [
    {
        content:
            'Entrar no CursoFit foi a melhor decisão para minha saúde. Em poucas semanas já percebi mais disposição e comecei a perder peso de forma natural.',
        author: {
            name: 'Ana Martins',
            role: 'Empresária',
            avatar: '/avatar1.png',
        },
    },
    {
        content:
            'Sempre achei difícil seguir uma dieta, mas esse método mudou tudo. Consegui adaptar as receitas à minha rotina e já eliminei 8kg em 2 meses!',
        author: {
            name: 'Lucas Ferreira',
            role: 'Estudante',
            avatar: '/avatar2.png',
        },
    },
];


export const CustomerStorySection = () => {

    return (

        <section className="container py-8 md:py-10">
            <div className="flex flex-col items-center gap-12">

                <h2 className='text-center font-sans text-heading-xl text-gray-100'>Quem utiliza, aprova!</h2>

                <div className="grid gap-8 md:grid-cols-2">
                    {customerStories.map((customerStories) => (
                        <div key={customerStories.author.name} className="flex flex-col gap-6 rounded-lg bg-gray-500 p-6 md:p-12">
                            <p className="text-balance text-gray-200">
                                {customerStories.content}
                            </p>

                            <div className="flex items-center gap-3">
                                <div className="relative h-10 w-10 overflow-hidden rounded-full">
                                    <Image
                                        src={customerStories.author.avatar}
                                        alt={customerStories.author.name}
                                        fill
                                        className='object-cover'
                                    />
                                </div>

                                <div className="flex flex-col">
                                    <strong className="text-gray-200 text-sm">{customerStories.author.name}</strong>
                                    <span className="text-xs text-gray-300">{customerStories.author.role}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    )
}