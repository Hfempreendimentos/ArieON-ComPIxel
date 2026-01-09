import React from 'react';
import { ChevronRight, Play } from 'lucide-react';

const Hero = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section 
      className="relative min-h-screen bg-cover bg-center bg-no-repeat flex items-center pt-20"
      style={{ backgroundImage: 'url(https://i.ibb.co/MDXC65g8/background-sess-o-1-1.png)' }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/30"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-white space-y-8">
            <div className="space-y-4">
              <div className="space-y-6">
                <img 
                  src="https://i.ibb.co/LzcDXY5P/logo-arieron-oficial.png" 
                  alt="ArieOn Logo"
                  className="h-16 w-auto"
                />
                <h1 className="text-4xl lg:text-6xl font-bold leading-tight">
                  A primeira plataforma de{' '}
                  <span className="text-[#701fc6]">Pilates Autêntico</span>{' '}
                  baseada no Método Arierep®
                </h1>
              </div>
              <p className="text-xl text-gray-200 leading-relaxed max-w-2xl">
                Treine em casa com a mesma qualidade e seriedade de um Studio premium. 
                Método registrado no INPI. Resultado validado na prática.
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => scrollToSection('pricing')}
                className="bg-[#701fc6] hover:bg-[#5a1a9f] text-white px-8 py-4 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2"
              >
                Quero meu acesso agora
                <ChevronRight className="h-5 w-5" />
              </button>
              <button
                onClick={() => scrollToSection('platform-structure')}
                className="border-2 border-white text-white hover:bg-white hover:text-[#701fc6] px-8 py-4 rounded-lg font-semibold transition-all duration-300 flex items-center justify-center gap-2"
              >
                <Play className="h-5 w-5" />
                Conhecer o Arie ON
              </button>
            </div>

            {/* Image below buttons */}
            <div className="mt-8">
              <img 
                src="https://i.ibb.co/1YPWS5RJ/colocar-abaixo-dos-bot-es.png" 
                alt="Validação do método"
                className="max-w-sm h-auto"
              />
            </div>
          </div>

          {/* Right Image */}
          <div className="flex justify-center lg:justify-end">
            <img 
              src="https://i.postimg.cc/TY4BrKgN/session-1-oficial.webp" 
              alt="Patricia Arierep"
              className="max-w-full h-auto rounded-lg mb-8"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;