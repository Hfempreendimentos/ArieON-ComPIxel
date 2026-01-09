import React, { useState } from 'react';
import { ChevronDown, MessageCircle } from 'lucide-react';

const FAQ = () => {
  const [openQuestion, setOpenQuestion] = useState<number | null>(null);

  const faqs = [
    {
      question: "Preciso ter experiência prévia com Pilates?",
      answer: "Não! O ARIE ON foi desenvolvido para todos os níveis, desde iniciantes até praticantes avançados. O método é progressivo e se adapta ao seu ritmo."
    },
    {
      question: "Como funciona o acesso à plataforma?",
      answer: "Após a compra, você recebe os dados de acesso por email e pode começar imediatamente. O acesso é vitalício e funciona em qualquer dispositivo."
    },
    {
      question: "Preciso de equipamentos especiais?",
      answer: "Para começar, você só precisa de um tapete. Conforme avança no método, algumas aulas podem usar acessórios básicos como bolas e elásticos."
    },
    {
      question: "Quanto tempo duram as aulas?",
      answer: "As aulas variam entre 20 a 60 minutos, permitindo que você escolha o formato que melhor se encaixa na sua rotina."
    },
    {
      question: "Posso fazer as aulas no meu ritmo?",
      answer: "Sim! Uma das grandes vantagens do ARIE ON é a flexibilidade total. Você treina quando, onde e no ritmo que desejar."
    },
    {
      question: "Há suporte durante o curso?",
      answer: "Sim! Você terá suporte direto da Patricia Arierep através da comunidade exclusiva e canais de atendimento personalizados."
    },
    {
      question: "A garantia é real?",
      answer: "Absolutamente! Oferecemos 7 dias de garantia incondicional. Se não ficar satisfeito, devolvemos 100% do seu dinheiro."
    },
    {
      question: "Como funciona o pagamento?",
      answer: "Aceitamos cartões de crédito e débito, PIX e boleto. Você pode parcelar em até 12x sem juros no cartão de crédito."
    }
  ];

  const toggleQuestion = (index: number) => {
    setOpenQuestion(openQuestion === index ? null : index);
  };

  return (
    <section id="faq" className="py-20 bg-[#0B0B0B] text-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl lg:text-5xl font-bold text-center mb-16">
            Perguntas <span className="text-[#701fc6]">Frequentes</span>
          </h2>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div 
                key={index}
                className="border border-gray-700 rounded-lg overflow-hidden"
              >
                <button
                  onClick={() => toggleQuestion(index)}
                  className="w-full text-left p-6 flex justify-between items-center hover:bg-gray-800 transition-colors"
                >
                  <span className="font-semibold text-lg">
                    {faq.question}
                  </span>
                  <ChevronDown 
                    className={`h-6 w-6 transition-transform ${
                      openQuestion === index ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openQuestion === index && (
                  <div className="p-6 pt-0 text-gray-300 leading-relaxed">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="text-center mt-16">
            <p className="text-xl mb-6">Ainda com dúvidas?</p>
            <a 
              href="https://wa.me/5527998303274"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105"
            >
              <MessageCircle className="h-5 w-5" />
              Suporte no WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;