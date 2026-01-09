import React from 'react';
import { ChevronRight, MessageCircle, Clock } from 'lucide-react';

const FinalSection = () => {
  return (
    <section id="final-section" className="py-20 bg-gradient-to-br from-[#701fc6] to-[#5a1a9f] text-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-8">
            <Clock className="h-16 w-16 text-white mx-auto mb-4" />
            <h2 className="text-4xl lg:text-6xl font-bold mb-6">
              Não perca <span className="text-white">mais tempo!</span>
            </h2>
            <p className="text-xl text-gray-200 leading-relaxed max-w-2xl mx-auto">
              Sua transformação através do Pilates Autêntico começa agora. 
              Junte-se a milhares de pessoas que já descobriram o poder do Método Arierep®.
            </p>
          </div>

          <div className="space-y-6">
            <a
              href="https://pay.hotmart.com/O97417326I?sck=HOTMART_PRODUCT_PAGE&off=wk2n11m1&hotfeature=32&_gl=1*7btiuv*_gcl_au*MjA4MjUxNzc2MC4xNzU2NjA2MDk2LjE2MDIxMDgyNTguMTc1OTE2NTI4Ny4xNzU5MTY2MDk3*FPAU*MjA4MjUxNzc2MC4xNzU2NjA2MDk2*_ga*MTc0NTI3MDIyNS4xNzU2NjA2MDk2*_ga_GQH2V1F11Q*czE3NTk1MTQ5MjYkbzE2JGcxJHQxNzU5NTE1MDcxJGo0OCRsMCRoMA..&bid=1759515104015"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white hover:bg-gray-100 text-[#701fc6] px-12 py-6 rounded-lg font-bold text-2xl transition-all duration-300 transform hover:scale-105 flex items-center gap-3 mx-auto shadow-2xl"
            >
              Garantir minha vaga agora!
              <ChevronRight className="h-8 w-8" />
            </a>

            <p className="text-sm text-gray-300">
              Oferta por tempo limitado
            </p>

            <div className="pt-8">
              <p className="text-lg mb-4">Precisa de mais informações?</p>
              <a 
                href="https://wa.me/5527998303274"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300"
              >
                <MessageCircle className="h-5 w-5" />
                Suporte no WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinalSection;