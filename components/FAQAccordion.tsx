'use client';

import React, { useState } from 'react';
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';

export default function FAQAccordion() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const faqs = [
    {
      q: "Qual é o diferencial da Goiás Assistência em comparação a prestadores comuns?",
      a: "Nosso foco é exclusivo no atendimento de alto padrão (Classes A e B). Oferecemos pontualidade britânica, técnicos uniformizados, com crachá e antecedentes verificados, além do Protocolo de Cuidado Patrimonial (uso de propé, lonas de proteção e limpeza pós-serviço cirúrgica)."
    },
    {
      q: "Quais são as formas de pagamento aceitas?",
      a: "Aceitamos cartões de crédito em até 3x sem juros, Pix com confirmação imediata, transferência bancária e emissão de fatura para empresas ou condomínios mediante cadastro prévio."
    },
    {
      q: "Os serviços possuem garantia?",
      a: "Sim. Todos os reparos e instalações contam com garantia de 90 dias expressa em Nota Fiscal, cobrindo tanto a mão de obra especializada quanto os componentes utilizados."
    },
    {
      q: "Como é feito o atendimento em condomínios fechados (Alphaville, Jardins, etc.)?",
      a: "Nossos técnicos estão habituados às normas de segurança e cadastramento exigidas pelas administrações de condomínios de alto padrão. O agendamento é pontual e respeita rigorosamente os horários permitidos."
    },
    {
      q: "Vocês atendem quais marcas de geladeiras e linha branca?",
      a: "Somos especializados em geladeiras Inverter, Side by Side, French Door e adegas climatizadas de marcas premium como Samsung, LG, Brastemp Gourmand, Electrolux, Bosch e Panasonic."
    }
  ];

  return (
    <section id="faq" className="py-24 bg-slate-50 border-t border-slate-200/60">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-semibold uppercase tracking-wider text-emerald-800 bg-emerald-100 px-4 py-1.5 rounded-full">
            Esclarecimentos Técnicos
          </span>
          <h2 className="text-3xl font-extrabold text-slate-900 mt-3">Dúvidas Frequentes</h2>
          <p className="text-sm text-slate-600 mt-2">
            Respostas transparentes sobre nossos protocolos, garantias e áreas de atendimento.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                className="bg-white rounded-xl border border-slate-200/80 overflow-hidden shadow-sm transition-all"
              >
                <button
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 focus:outline-none"
                >
                  <span className="text-base font-semibold text-slate-900">{faq.q}</span>
                  <div className="w-8 h-8 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-800 shrink-0">
                    {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </div>
                </button>
                {isOpen && (
                  <div className="px-6 pb-6 text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-4">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
