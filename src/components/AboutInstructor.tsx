import React from 'react';

const AboutInstructor = () => {
  return (
    <section id="about-instructor" className="py-20 bg-[#0B0B0B] text-white">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center max-w-6xl mx-auto">
          {/* Left Image */}
          <div className="flex justify-center">
            <img 
              src="https://i.ibb.co/Nn3XrbRZ/Imagem-miss-o-arieron.webp" 
              alt="Patricia Arierep"
              className="max-w-full h-auto rounded-lg"
            />
          </div>

          {/* Right Content */}
          <div className="space-y-8">
            <div>
              <h2 className="text-4xl lg:text-5xl font-bold mb-6">
                Sobre a <span className="text-[#701fc6]">Instrutora</span>
              </h2>
              <h3 className="text-2xl font-semibold text-[#701fc6] mb-6">
                Patricia Arierep
              </h3>
            </div>

            <div className="space-y-4 text-lg leading-relaxed">
              <p>
                Com mais de 15 anos de experiência no universo do Pilates, Patricia Arierep 
                é a criadora do revolucionário Método Arierep®, o primeiro método de Pilates 
                registrado no INPI no Brasil.
              </p>
              <p>
                Formada em Educação Física e especializada em diversas modalidades do Pilates, 
                Patricia desenvolveu uma abordagem única que combina técnica, consciência corporal 
                e resultados comprovados.
              </p>
              <p>
                Autora do livro "Pilates Autêntico: O Caminho para o Movimento Consciente", 
                já transformou a vida de milhares de pessoas através de sua metodologia exclusiva.
              </p>
            </div>

            <div className="flex flex-wrap gap-4 mt-8">
              <div className="bg-[#701fc6] px-4 py-2 rounded-lg text-sm font-semibold">
                Criadora do Método
              </div>
              <div className="bg-[#701fc6] px-4 py-2 rounded-lg text-sm font-semibold">
                Registro INPI
              </div>
              <div className="bg-[#701fc6] px-4 py-2 rounded-lg text-sm font-semibold">
                Autora do livro
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutInstructor;