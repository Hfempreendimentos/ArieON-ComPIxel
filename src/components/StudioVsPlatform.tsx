import React from 'react';
import { ChevronRight, MessageCircle } from 'lucide-react';

const StudioVsPlatform = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="studio-vs-platform" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl lg:text-5xl font-bold text-center text-[#0B0B0B] mb-16">
            Escolha a <span className="text-[#701fc6]">melhor opção</span> para você
          </h2>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Arie ON Platform */}
            <div className="bg-gradient-to-br from-[#701fc6] to-[#5a1a9f] text-white p-8 rounded-xl shadow-2xl">
              <div className="text-center mb-8">
                <h3 className="text-3xl font-bold mb-4">ARIE ON</h3>
                <p className="text-white text-lg">Plataforma Online</p>
              </div>

              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                  <span>Acesso 24/7 de qualquer lugar</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                  <span>Método Arierep® completo</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                  <span>Conteúdo progressivo e estruturado</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                  <span>Suporte personalizado</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                  <span>Comunidade exclusiva</span>
                </div>
              </div>

              <div className="text-center">
                <p className="text-white text-lg mb-2">Apenas</p>
                <div className="text-3xl font-bold text-white mb-4">
                  12x R$ 49,75
                </div>
                <a
                  href="https://pay.hotmart.com/O97417326I?sck=HOTMART_PRODUCT_PAGE&off=wk2n11m1&hotfeature=32&_gl=1*7btiuv*_gcl_au*MjA4MjUxNzc2MC4xNzU2NjA2MDk2LjE2MDIxMDgyNTguMTc1OTE2NTI4Ny4xNzU5MTY2MDk3*FPAU*MjA4MjUxNzc2MC4xNzU2NjA2MDk2*_ga*MTc0NTI3MDIyNS4xNzU2NjA2MDk2*_ga_GQH2V1F11Q*czE3NTk1MTQ5MjYkbzE2JGcxJHQxNzU5NTE1MDcxJGo0OCRsMCRoMA..&bid=1759515104015"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white hover:bg-gray-100 text-[#701fc6] px-6 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 flex items-center gap-2 mx-auto"
                >
                  Conhecer o Arie ON
                  <ChevronRight className="h-5 w-5" />
                </a>
              </div>
            </div>

            {/* Desafio Movimente-se Sem Dor */}
            <div className="bg-white border-2 border-green-500 p-8 rounded-xl shadow-lg">
              <div className="text-center mb-8">
                <h3 className="text-3xl font-bold text-[#0B0B0B] mb-4">Desafio Movimente-se Sem Dor</h3>
                <p className="text-green-600 text-lg">Plataforma de Entrada</p>
              </div>

              <div className="space-y-4 mb-8 text-gray-700">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span>Introdução ao método</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span>Exercícios básicos</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span>Alívio de dores</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span>Acesso por 30 dias</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span>Preço acessível</span>
                </div>
              </div>

              <div className="text-center">
                <p className="text-gray-700 text-lg mb-2">Apenas</p>
                <div className="text-3xl font-bold text-green-600 mb-4">
                  R$ 20,00
                </div>
                <a
                  href="https://hotmart.com/pt-br/marketplace/produtos/clube-movimente-se-sem-dor/E101733798N"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 flex items-center gap-2 mx-auto"
                >
                  <ChevronRight className="h-5 w-5" />
                  Experimentar agora
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StudioVsPlatform;