    import { Button } from "@/components/ui/button"
    import { ArrowRight, Heart, Store } from "lucide-react"
    import Link from "next/link"

    export const CallToAction = () => {

        return (

            <section className="relative py-24 bg-gradient-to-b from-cyan-950/20 to-gray-700">

                <div className='absolute inset-0 md:block bg-[url(/background-footer.png)] bg-cover bg-center bg-no-repeat opacity-90' />

                <div className="absolute top-0 left-1/2 -translate-y-1/2 -translate-x-1/2 p-4 bg-cyan-300 w-fit rounded-full">
                    <Heart className="text-cyan-100" />
                </div>

                <div className="container relative">
                    <div className="flex flex-col items-center gap-6 text-center">

                        <h2 className='font-sans text-gray-100 text-balance text-heading-xl'>Comece hoje sua transformação e alcance seus objetivos de emagrecimento com saúde</h2>

                        <Button variant='primary' asChild className="mt-6">
                            <Link href='/criar-loja'>
                                Começar agora
                                <ArrowRight />
                            </Link>
                        </Button>
                    </div>
                </div>

            </section>
        )
    }