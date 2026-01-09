import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';

const Testimonials = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const testimonials = [
    {
      name: "Maria Silva",
      location: "São Paulo, SP",
      text: "O ARIE ON transformou completamente minha relação com o Pilates. A metodologia da Patricia é única e os resultados são incríveis!",
      rating: 5
    },
    {
      name: "João Santos",
      location: "Rio de Janeiro, RJ",
      text: "Pratico Pilates há anos, mas nunca encontrei um método tão completo e bem estruturado. Recomendo de olhos fechados!",
      rating: 5
    },
    {
      name: "Ana Costa",
      location: "Belo Horizonte, MG",
      text: "A plataforma é fantástica! Consigo treinar no meu ritmo e com a qualidade de um studio premium. Vale cada centavo!",
      rating: 5
    },
    {
      name: "Carlos Oliveira",
      location: "Salvador, BA",
      text: "O suporte personalizado da Patricia fez toda a diferença na minha evolução. Método realmente diferenciado!",
      rating: 5
    }
  ];

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section id="testimonials" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl lg:text-5xl font-bold text-[#0B0B0B] mb-8">
            O que nossos <span className="text-[#701fc6]">alunos dizem</span>
          </h2>

          <div className="relative bg-white p-8 rounded-xl shadow-lg">
            <div className="flex items-center justify-center gap-1 mb-6">
              {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                <Star key={i} className="h-6 w-6 text-yellow-400 fill-current" />
              ))}
            </div>

            <blockquote className="text-xl text-gray-700 mb-6 italic">
              "{testimonials[currentTestimonial].text}"
            </blockquote>

            <div className="font-semibold text-[#701fc6] text-lg">
              {testimonials[currentTestimonial].name}
            </div>
            <div className="text-gray-500">
              {testimonials[currentTestimonial].location}
            </div>

            <div className="flex justify-between items-center mt-8">
              <button
                onClick={prevTestimonial}
                className="p-2 rounded-full bg-[#701fc6] text-white hover:bg-[#5a1a9f] transition-colors"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>

              <div className="flex gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentTestimonial(index)}
                    className={`w-3 h-3 rounded-full transition-colors ${
                      index === currentTestimonial ? 'bg-[#701fc6]' : 'bg-gray-300'
                    }`}
                  />
                ))}
              </div>

              <button
                onClick={nextTestimonial}
                className="p-2 rounded-full bg-[#701fc6] text-white hover:bg-[#5a1a9f] transition-colors"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </div>
          </div>

          <a
            href="https://pay.hotmart.com/O97417326I?sck=HOTMART_PRODUCT_PAGE&off=wk2n11m1&hotfeature=32&_gl=1*7btiuv*_gcl_au*MjA4MjUxNzc2MC4xNzU2NjA2MDk2LjE2MDIxMDgyNTguMTc1OTE2NTI4Ny4xNzU5MTY2MDk3*FPAU*MjA4MjUxNzc2MC4xNzU2NjA2MDk2*_ga*MTc0NTI3MDIyNS4xNzU2NjA2MDk2*_ga_GQH2V1F11Q*czE3NTk1MTQ5MjYkbzE2JGcxJHQxNzU5NTE1MDcxJGo0OCRsMCRoMA..&bid=1759515104015"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 bg-[#701fc6] hover:bg-[#5a1a9f] text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 inline-flex items-center gap-2"
          >
            Quero meu acesso agora
            <ChevronRight className="h-5 w-5" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;