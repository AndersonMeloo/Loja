import { HeartHandshake, PaintbrushVertical, Store } from 'lucide-react';

export const SupportSection = () => {
  return (

    <section className="relative pb-8 md:py-10 bg-gray-700">
      <div className='absolute inset-0 md:block bg-[url(/background-features.png)] bg-cover bg-center bg-no-repeat opacity-90' />

      <div className="container flex flex-col items-center gap-12 relative">
        <h2
          className='font-sans text-balance text-center text-heading-xl text-gray-100'
        >
          Seu programa de emagrecimento, simples, do jeito que deveria ser
        </h2>

        <div className="grid gap-6 md:grid-cols-3">

          {/*  */}
          <div className="flex flex-col text-left gap-2 rounded-lg p-6 md:p-12 bg-blue-400">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-300 mb-4">
              <PaintbrushVertical className="h-6 w-6 text-white" />
            </div>
            <strong className="text-heading-sm text-gray-100">
             Personalize seu plano
            </strong>
            <p className="text-body-sm text-gray-200">
             Monte seu cardápio e treinos conforme suas preferências e rotina.
            </p>
          </div>

          {/*  */}
          <div className="flex flex-col text-left gap-2 rounded-lg p-6 md:p-12 bg-cyan-300">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-cyan-200 mb-4">
              <Store className="h-6 w-6 text-white" />
            </div>
            <strong className="text-heading-sm text-gray-100">
              Funciona para qualquer pessoa
            </strong>
            <p className="text-body-sm text-gray-200">
             Independente da idade ou rotina, o método é flexível e fácil de aplicar.
            </p>
          </div>

          {/*  */}
          <div className="flex flex-col text-left gap-2 rounded-lg p-6 md:p-12 bg-blue-400">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-300 mb-4">
              <HeartHandshake className="h-6 w-6 text-white" />
            </div>
            <strong className="text-heading-sm text-gray-100">
              Receba suporte dedicado
            </strong>
            <p className="text-body-sm text-gray-200">
              Nossa equipe estará sempre disponível para te ajudar em cada etapa da sua jornada.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};