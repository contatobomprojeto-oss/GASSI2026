'use client';

import React from 'react';
import { Sparkles, CheckCircle, UserCheck, Footprints, Layers, ShieldCheck } from 'lucide-react';

export default function ProtocolShowcase() {
  const steps = [
    {
      icon: UserCheck,
      title: "Técnicos Identificados & Uniformizados",
      desc: "Profissionais rigorosamente selecionados, com antecedentes verificados, uniformes impecáveis, crachá funcional e postura executiva."
    },
    {
      icon: Footprints,
      title: "Uso Obrigatório de Propé & Lonas",
      desc: "Proteção total para pisos vinílicos, porcelanatos nobres, carpetes e mármores antes mesmo de iniciar qualquer intervenção técnica."
    },
    {
      icon: Layers,
      title: "Ferramental Limpo & Organizado",
      desc: "Maletas limpas, tapetes de proteção para ferramentas e cuidado cirúrgico com a marcenaria e paredes do seu ambiente."
    },
    {
      icon: Sparkles,
      title: "Limpeza Pós-Serviço Impecável",
      desc: "Ao término do conserto ou manutenção, o ambiente é higienizado e deixado exatamente como o encontramos. Zero resíduos."
    }
  ];

  return (
    <section id="protocolo" className="py-24 bg-slate-50 border-t border-slate-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-semibold uppercase tracking-wider text-emerald-800 bg-emerald-100 px-3.5 py-1.5 rounded-full">
            Segurança & Discrição Absoluta
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 mt-4">
            Protocolo de Cuidado Patrimonial
          </h2>
          <p className="text-base text-slate-600 mt-3 leading-relaxed">
            Inspirado nos mais altos padrões internacionais de serviços residenciais, garantimos privacidade, limpeza e respeito absoluto ao seu imóvel.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div
                key={idx}
                className="bg-white p-8 rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center mb-6 group-hover:bg-[#0f291e] group-hover:text-white transition-colors">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div className="text-xs font-mono text-emerald-800 font-semibold mb-2">PASSO 0{idx + 1}</div>
                  <h3 className="text-lg font-bold text-slate-900 mb-3">{step.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{step.desc}</p>
                </div>
                <div className="pt-6 mt-6 border-t border-slate-100 flex items-center gap-2 text-xs text-emerald-800 font-semibold">
                  <CheckCircle className="w-4 h-4" />
                  <span>Padrão Goiás Assistência</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
