import React from 'react';
import { ChevronRight } from 'lucide-react';

const AboutArieOn = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="about-arieon" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div>
              <h2 className="text-4xl lg:text-5xl font-bold text-[#0B0B0B] mb-6">
                O que é o <span className="text-[#701fc6]">ARIE ON</span>
              </h2>
              <div className="space-y-4 text-lg text-gray-700 leading-relaxed">
                <p>
                  O ARIE ON é a primeira plataforma online de Pilates Autêntico baseada no 
                  Método Arierep®, criada para revolucionar a forma como você pratica Pilates.
                </p>
                <p>
                  Com mais de 15 anos de experiência e um método registrado no INPI, 
                  Patricia Arierep desenvolveu uma metodologia única que combina técnicas 
                  tradicionais do Pilates com inovações pedagógicas exclusivas.
                </p>
                <p>
                  A plataforma oferece aulas estruturadas, progressivas e adaptáveis para 
                  todos os níveis, permitindo que você tenha a experiência de um studio 
                  premium no conforto da sua casa.
                </p>
              </div>
            </div>

            <button 
              onClick={() => scrollToSection('platform-differentials')}
              className="bg-[#701fc6] hover:bg-[#5a1a9f] text-white px-8 py-4 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 flex items-center gap-2"
            >
              Conhecer o Arie ON
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          {/* Right Mockup */}
          <div className="flex justify-center">
            <img 
              src="https://i.ibb.co/HLKppyBG/app.webp" 
              alt="Mockup da plataforma Arie ON"
              className="max-w-full h-auto rounded-lg"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutArieOn;