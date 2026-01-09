import React from 'react';
import { Shield } from 'lucide-react';

const Guarantee = () => {
  return (
    <section id="guarantee" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-8">
            <div className="bg-[#701fc6] text-white rounded-full p-4 w-fit mx-auto mb-4">
              <Shield className="h-12 w-12" />
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold text-[#0B0B0B]">
              Garantia de <span className="text-[#701fc6]">7 Dias</span>
            </h2>
          </div>

          <div className="bg-gray-50 p-8 rounded-xl space-y-6 text-lg text-gray-700 leading-relaxed">
            <p>
              Estamos tão confiantes na qualidade do ARIE ON que oferecemos uma 
              <strong className="text-[#701fc6]"> garantia incondicional de 7 dias</strong>.
            </p>
            <p>
              Se por qualquer motivo você não ficar completamente satisfeito com o conteúdo, 
              metodologia ou resultados da plataforma, basta entrar em contato conosco 
              dentro de 7 dias após a compra.
            </p>
            <p>
              Devolveremos 100% do seu investimento, sem perguntas, sem burocracia. 
              É o nosso compromisso com a sua satisfação e confiança no Método Arierep®.
            </p>
            <div className="bg-[#701fc6] text-white p-6 rounded-lg">
              <p className="font-semibold text-xl">
                Sua satisfação é nossa prioridade. Risco zero para você!
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Guarantee;