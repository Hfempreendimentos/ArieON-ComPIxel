import React from 'react';
import { ChevronRight, CheckCircle } from 'lucide-react';

const PlatformStructure = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  const modules = [
    "Módulo 1: Fundamentos do Pilates Autêntico",
    "Módulo 2: Respiração e Consciência Corporal",
    "Módulo 3: Core e Estabilização Central",
    "Módulo 4: Mobilidade e Flexibilidade",
    "Módulo 5: Força e Resistência",
    "Módulo 6: Integração e Fluidez de Movimento"
  ];

  return (
    <section id="platform-structure" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl lg:text-5xl font-bold text-[#0B0B0B] mb-8">
            Estrutura da <span className="text-[#701fc6]">Plataforma</span>
          </h2>
          <p className="text-xl text-gray-600 mb-12">
            Um programa completo e progressivo para sua evolução no Pilates
          </p>

          <div className="grid md:grid-cols-2 gap-6 mb-16">
            {modules.map((module, index) => (
              <div 
                key={index}
                className="bg-white p-6 rounded-lg shadow-md border-l-4 border-[#701fc6] text-left hover:shadow-lg transition-all duration-300"
              >
                <div className="flex items-start gap-4">
                  <CheckCircle className="h-6 w-6 text-[#701fc6] mt-1 flex-shrink-0" />
                  <span className="text-gray-800 font-medium">
                    {module}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <a
            href="https://pay.hotmart.com/O97417326I?sck=HOTMART_PRODUCT_PAGE&off=wk2n11m1&hotfeature=32&_gl=1*7btiuv*_gcl_au*MjA4MjUxNzc2MC4xNzU2NjA2MDk2LjE2MDIxMDgyNTguMTc1OTE2NTI4Ny4xNzU5MTY2MDk3*FPAU*MjA4MjUxNzc2MC4xNzU2NjA2MDk2*_ga*MTc0NTI3MDIyNS4xNzU2NjA2MDk2*_ga_GQH2V1F11Q*czE3NTk1MTQ5MjYkbzE2JGcxJHQxNzU5NTE1MDcxJGo0OCRsMCRoMA..&bid=1759515104015"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#701fc6] hover:bg-[#5a1a9f] text-white px-8 py-4 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 inline-flex items-center gap-2"
          >
            Conhecer o Arie ON
            <ChevronRight className="h-5 w-5" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default PlatformStructure;