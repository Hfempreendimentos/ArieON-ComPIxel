import React from 'react';
import { ChevronRight, CheckCircle, MessageCircle } from 'lucide-react';

const Pricing = () => {
  const features = [
    "Acesso completo aos 6 módulos do Método Arierep®",
    "Todos os bônus exclusivos inclusos",
    "Suporte personalizado da criadora do método",
    "Atualizações constantes de conteúdo",
    "Comunidade exclusiva de alunos",
    "Certificado de conclusão",
    "Acesso por 1 ano à plataforma"
  ];

  return (
    <section id="pricing" className="py-20 bg-gray-900 text-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl lg:text-5xl font-bold mb-8">
            Oferta <span className="text-[#701fc6]">Especial</span>
          </h2>
          
          <div className="bg-gradient-to-br from-[#701fc6] to-[#5a1a9f] p-8 rounded-xl shadow-2xl mb-8">
            <div className="mb-8">
              <p className="text-xl mb-4">Super condição especial:</p>
              <div className="space-y-2">
                <div className="text-5xl font-bold text-white">
                  R$ 597,00
                </div>
                <div className="text-2xl">
                  ou <span className="text-white">12x de R$ 49,75</span>
                </div>
              </div>
            </div>

            <div className="space-y-4 mb-8">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center gap-3 text-left">
                  <CheckCircle className="h-5 w-5 text-white flex-shrink-0" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>

            <a
              href="https://pay.hotmart.com/O97417326I?sck=HOTMART_PRODUCT_PAGE&off=wk2n11m1&hotfeature=32&_gl=1*7btiuv*_gcl_au*MjA4MjUxNzc2MC4xNzU2NjA2MDk2LjE2MDIxMDgyNTguMTc1OTE2NTI4Ny4xNzU5MTY2MDk3*FPAU*MjA4MjUxNzc2MC4xNzU2NjA2MDk2*_ga*MTc0NTI3MDIyNS4xNzU2NjA2MDk2*_ga_GQH2V1F11Q*czE3NTk1MTQ5MjYkbzE2JGcxJHQxNzU5NTE1MDcxJGo0OCRsMCRoMA..&bid=1759515104015"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white hover:bg-gray-100 text-[#701fc6] px-8 py-4 rounded-lg font-bold text-xl transition-all duration-300 transform hover:scale-105 flex items-center gap-2 mx-auto mb-6"
            >
              Quero meu acesso agora
              <ChevronRight className="h-6 w-6" />
            </a>

            <img 
              src="https://i.ibb.co/1YPWS5RJ/colocar-abaixo-dos-bot-es.png" 
              alt="Garantias e segurança"
             className="w-full max-w-xs mx-auto h-auto"
            />
          </div>

          <a 
            href="https://wa.me/5527998303274"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300"
          >
            <MessageCircle className="h-5 w-5" />
            Agendar atendimento exclusivo
          </a>
        </div>
      </div>
    </section>
  );
};

export default Pricing;