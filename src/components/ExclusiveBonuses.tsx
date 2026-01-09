import React from 'react';
import { Gift } from 'lucide-react';

const ExclusiveBonuses = () => {
  const bonuses = [
    {
      title: "Bônus 1: Guia Completo de Alimentação",
      image: "https://i.ibb.co/5WBwLwZc/bonus-1.webp",
      value: "R$ 297"
    },
    {
      title: "Bônus 2: Programa de Meditação em Movimento",
      image: "https://i.ibb.co/htffWhr/bonus-2-1.png",
      value: "R$ 197"
    },
    {
      title: "Bônus 3: Workshop de Correção Postural",
      image: "https://i.ibb.co/DDRYZRtB/bonus-3.webp",
      value: "R$ 397"
    },
    {
      title: "Bônus 4: Comunidade Exclusiva de Alunos",
      image: "https://i.ibb.co/HLQ3xz78/bonus-4.webp",
      value: "R$ 284"
    }
  ];

  return (
    <section id="exclusive-bonuses" className="py-20 bg-[#0B0B0B]">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="mb-4">
            <Gift className="h-12 w-12 text-[#701fc6] mx-auto mb-4" />
            <h2 className="text-4xl lg:text-5xl font-bold text-white">
              Bônus <span className="text-[#701fc6]">Exclusivos</span>
            </h2>
          </div>
          <p className="text-xl text-gray-300">
            Valor adicional para potencializar seus resultados
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {bonuses.map((bonus, index) => (
            <div 
              key={index}
              className="relative bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl overflow-hidden border border-gray-700 hover:border-[#701fc6] transition-all duration-300 transform hover:-translate-y-2 group min-h-[320px] md:min-h-[280px]"
            >
              {/* Decorative elements */}
              <div className="absolute top-4 right-4 w-8 h-8 bg-[#701fc6]/20 rounded-full group-hover:scale-150 transition-transform duration-500"></div>
              <div className="absolute bottom-4 left-4 w-6 h-6 bg-[#701fc6]/10 rounded-full group-hover:scale-125 transition-transform duration-500"></div>
              
              <img 
                src={bonus.image} 
                alt={bonus.title}
                className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="p-6 relative z-10">
                <h3 className="text-lg font-semibold text-white mb-4 leading-tight">
                  {bonus.title}
                </h3>
                <div className="text-2xl font-bold text-[#701fc6] relative">
                  <span className="relative">
                    {bonus.value}
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full h-0.5 bg-red-500 transform rotate-12"></div>
                    </div>
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExclusiveBonuses;