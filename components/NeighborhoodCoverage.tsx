'use client';

import React, { useState } from 'react';
import { MapPin, CheckCircle2, Shield, Building2, ArrowRight } from 'lucide-react';

interface NeighborhoodCoverageProps {
  onOpenBooking: (service?: string) => void;
}

export default function NeighborhoodCoverage({ onOpenBooking }: NeighborhoodCoverageProps) {
  const [selectedCity, setSelectedCity] = useState<'goiania' | 'aparecida' | 'anapolis' | 'senador' | 'trindade'>('goiania');

  const cityData = {
    goiania: {
      name: "Goiânia & Região Metropolitana",
      desc: "Atendimento prioritário com hora marcada em todos os bairros nobres e condomínios horizontais.",
      highlights: ["Setor Marista", "Setor Bueno", "Setor Oeste", "Alphaville Flamboyant", "Jardins (Paris, Lisboa, Viena, Munique)", "Setor Jaó", "Alto da Glória", "Parque Amazônia"]
    },
    aparecida: {
      name: "Aparecida de Goiânia",
      desc: "Equipes volantes posicionadas para atendimento ágil em condomínios fechados e polos residenciais.",
      highlights: ["Alphaville Araguaia", "Residencial Aldeia do Vale", "Condomínio Privê dos Girassóis", "Vila Brasília", "Garavelo"]
    },
    anapolis: {
      name: "Anápolis",
      desc: "Cobertura completa para residências de alto padrão, bairros centrais e condomínios fechados.",
      highlights: ["Jundiaí", "Bairro Goiás", "Vila Jundiaí", "Condomínio Aldeia dos Ipês", "Granville"]
    },
    senador: {
      name: "Senador Canedo",
      desc: "Atendimento técnico executivo rápido para condomínios horizontais e loteamentos fechados.",
      highlights: ["Jardim das Oliveiras", "Residencial Paraíso", "Centro", "Condomínios Fechados Locais"]
    },
    trindade: {
      name: "Trindade",
      desc: "Suporte técnico especializado em linha branca e climatização residencial.",
      highlights: ["Centro", "Santuário", "Condomínios Residenciais", "Bairros Planejados"]
    }
  };

  const current = cityData[selectedCity];

  return (
    <section id="atendimento" className="py-24 bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-semibold uppercase tracking-wider text-emerald-800 bg-emerald-100 px-4 py-1.5 rounded-full">
            Local SEO & Cobertura Estratégica
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 mt-4">
            Áreas de Atendimento Exclusivas em Goiás
          </h2>
          <p className="text-base text-slate-600 mt-3 leading-relaxed">
            Selecione sua cidade ou região para verificar a disponibilidade de equipes técnicas móveis com tempo de deslocamento otimizado.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mb-10">
          <button
            onClick={() => setSelectedCity('goiania')}
            className={`py-3.5 px-4 rounded-xl text-xs sm:text-sm font-semibold transition-all ${selectedCity === 'goiania' ? 'bg-[#0f291e] text-white shadow-md' : 'bg-slate-50 text-slate-700 hover:bg-slate-100 border border-slate-200'}`}
          >
            Goiânia
          </button>
          <button
            onClick={() => setSelectedCity('aparecida')}
            className={`py-3.5 px-4 rounded-xl text-xs sm:text-sm font-semibold transition-all ${selectedCity === 'aparecida' ? 'bg-[#0f291e] text-white shadow-md' : 'bg-slate-50 text-slate-700 hover:bg-slate-100 border border-slate-200'}`}
          >
            Aparecida de Goiânia
          </button>
          <button
            onClick={() => setSelectedCity('anapolis')}
            className={`py-3.5 px-4 rounded-xl text-xs sm:text-sm font-semibold transition-all ${selectedCity === 'anapolis' ? 'bg-[#0f291e] text-white shadow-md' : 'bg-slate-50 text-slate-700 hover:bg-slate-100 border border-slate-200'}`}
          >
            Anápolis
          </button>
          <button
            onClick={() => setSelectedCity('senador')}
            className={`py-3.5 px-4 rounded-xl text-xs sm:text-sm font-semibold transition-all ${selectedCity === 'senador' ? 'bg-[#0f291e] text-white shadow-md' : 'bg-slate-50 text-slate-700 hover:bg-slate-100 border border-slate-200'}`}
          >
            Senador Canedo
          </button>
          <button
            onClick={() => setSelectedCity('trindade')}
            className={`py-3.5 px-4 rounded-xl text-xs sm:text-sm font-semibold transition-all ${selectedCity === 'trindade' ? 'bg-[#0f291e] text-white shadow-md' : 'bg-slate-50 text-slate-700 hover:bg-slate-100 border border-slate-200'}`}
          >
            Trindade
          </button>
        </div>

        <div className="bg-slate-50 rounded-2xl p-8 sm:p-12 border border-slate-200/80 shadow-xl grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
          
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#0f291e] text-white flex items-center justify-center">
                <MapPin className="w-5 h-5 text-[#c5a880]" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-slate-900">{current.name}</h3>
                <p className="text-xs text-emerald-800 font-semibold uppercase tracking-wider">Cobertura Ativa com Hora Marcada</p>
              </div>
            </div>

            <p className="text-sm text-slate-600 leading-relaxed">
              {current.desc} Nossos técnicos possuem liberação cadastral junto às administrações de condomínios de alto padrão para acesso imediato e seguro.
            </p>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-600 mb-3">Principais Bairros & Condomínios Atendidos:</h4>
              <div className="flex flex-wrap gap-2">
                {current.highlights.map((h, i) => (
                  <span key={i} className="bg-white text-slate-800 border border-slate-200 px-3 py-1.5 rounded-lg text-xs font-medium shadow-sm flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-800" />
                    {h}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl border border-slate-200 text-center space-y-4 shadow-sm">
            <Building2 className="w-10 h-10 text-[#0f291e] mx-auto" />
            <h4 className="text-base font-bold text-slate-900">Precisa de atendimento em {current.name}?</h4>
            <p className="text-xs text-slate-600">
              Garantimos pontualidade britânica e agendamento flexível para sua conveniência.
            </p>
            <button
              onClick={() => onOpenBooking(`Atendimento em ${current.name}`)}
              className="w-full py-3 px-4 rounded-lg bg-[#0f291e] hover:bg-[#163b2c] text-white font-semibold text-xs transition-all shadow-md shadow-[#0f291e]/20 flex items-center justify-center gap-2"
            >
              <span>Agendar Visita nesta Região</span>
              <ArrowRight className="w-4 h-4 text-[#c5a880]" />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
