import React from 'react';
import { Heart, Clock, Users, Award, Smartphone, Zap } from 'lucide-react';

const PlatformDifferentials = () => {
  const benefits = [
    {
      icon: Heart,
      title: "Método Exclusivo",
      description: "Único método de Pilates registrado no INPI, desenvolvido com mais de 15 anos de experiência prática."
    },
    {
      icon: Clock,
      title: "Flexibilidade Total",
      description: "Treine quando e onde quiser, no seu ritmo. Aulas disponíveis 24/7 para se adaptar à sua rotina."
    },
    {
      icon: Users,
      title: "Suporte Personalizado",
      description: "Acompanhamento direto da criadora do método e comunidade exclusiva de praticantes."
    },
    {
      icon: Award,
      title: "Qualidade Premium",
      description: "Mesma excelência de um studio premium, com conteúdo estruturado e progressivo."
    },
    {
      icon: Smartphone,
      title: "Acesso por 1 ano",
      description: "Uma única compra garante acesso por 1 ano completo, em qualquer dispositivo, sem mensalidades."
    },
    {
      icon: Zap,
      title: "Resultados Comprovados",
      description: "Metodologia validada na prática com milhares de alunos transformados ao longo dos anos."
    }
  ];

  return (
    <section id="platform-differentials" className="py-12 md:py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-[#0B0B0B] mb-6">
              Por que escolher o <span className="text-[#701fc6]">ARIE ON</span>?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Descubra os diferenciais únicos que fazem do ARIE ON a melhor escolha 
              para sua jornada no Pilates Autêntico
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <div 
                key={index}
                className="group relative bg-gradient-to-br from-white to-gray-50 p-8 rounded-2xl shadow-lg border border-gray-100 hover:shadow-2xl hover:border-[#701fc6]/20 transition-all duration-500 transform hover:-translate-y-2"
              >
                {/* Decorative background elements */}
                <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-[#701fc6]/5 to-transparent rounded-bl-3xl"></div>
                <div className="absolute bottom-0 left-0 w-16 h-16 bg-gradient-to-tr from-[#701fc6]/5 to-transparent rounded-tr-3xl"></div>
                
                {/* Icon */}
                <div className="relative z-10 mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-[#701fc6] to-[#5a1a9f] rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg">
                    <benefit.icon className="h-8 w-8 text-white" />
                  </div>
                </div>

                {/* Content */}
                <div className="relative z-10">
                  <h3 className="text-xl font-bold text-[#0B0B0B] mb-4 group-hover:text-[#701fc6] transition-colors duration-300">
                    {benefit.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {benefit.description}
                  </p>
                </div>

                {/* Hover effect overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#701fc6]/0 to-[#701fc6]/0 group-hover:from-[#701fc6]/5 group-hover:to-[#5a1a9f]/5 rounded-2xl transition-all duration-500"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PlatformDifferentials;