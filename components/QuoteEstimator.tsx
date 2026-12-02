'use client';

import React, { useState } from 'react';
import { Calculator, CheckCircle2, Clock, ShieldCheck, ArrowRight } from 'lucide-react';

interface QuoteEstimatorProps {
  onOpenBooking: (service: string) => void;
}

export default function QuoteEstimator({ onOpenBooking }: QuoteEstimatorProps) {
  const [category, setCategory] = useState<'geladeira' | 'ar' | 'lavadora' | 'reparo'>('geladeira');
  const [modelType, setModelType] = useState('side_by_side');
  const [issue, setIssue] = useState('nao_iguala_temperatura');

  const optionsData = {
    geladeira: {
      title: 'Geladeiras & Freezers Premium',
      models: [
        { id: 'side_by_side', name: 'Side by Side / French Door (Inverter)', baseTime: '1h a 2h' },
        { id: 'duplex_standard', name: 'Geladeira Duplex / Frost Free Standard', baseTime: '1h' },
        { id: 'commercial_wine', name: 'Adega Climatizada / Freezer Vertical', baseTime: '1h a 1h30' },
      ],
      issues: [
        { id: 'nao_iguala_temperatura', name: 'Não gela bem / Placa ou Sensor com defeito', estPrice: 'R$ 250 - R$ 580' },
        { id: 'vazamento_gas', name: 'Vazamento de gás ou obstrução no sistema', estPrice: 'R$ 380 - R$ 750' },
        { id: 'barulho_motor', name: 'Barulho excessivo no compressor Inverter', estPrice: 'R$ 290 - R$ 620' },
        { id: 'nao_liga', name: 'Painel apagado / Módulo eletrônico', estPrice: 'R$ 320 - R$ 680' },
      ]
    },
    ar: {
      title: 'Ar-Condicionado Inverter / Split',
      models: [
        { id: 'split_9k_18k', name: 'Split Inverter (9.000 a 18.000 BTUs)', baseTime: '1h' },
        { id: 'split_24k_plus', name: 'Split Inverter (24.000 a 36.000 BTUs)', baseTime: '1h30' },
        { id: 'vrf_cassete', name: 'K7 Cassete / Piso Teto / VRF', baseTime: '2h' },
      ],
      issues: [
        { id: 'higienizacao', name: 'Higienização Profissional com Bactericida e Antifungo', estPrice: 'R$ 180 - R$ 350' },
        { id: 'nao_gela', name: 'Ar não gela / Carga de gás R410A / R32', estPrice: 'R$ 250 - R$ 490' },
        { id: 'vazamento_agua', name: 'Vazamento de água na evaporadora', estPrice: 'R$ 180 - R$ 320' },
        { id: 'barulho_peca', name: 'Ruído no ventilador / Troca de capacitor', estPrice: 'R$ 220 - R$ 450' },
      ]
    },
    lavadora: {
      title: 'Máquinas de Lavar & Lava & Seca',
      models: [
        { id: 'lava_seca_11kg', name: 'Lava & Seca (Samsung, LG, Brastemp)', baseTime: '1h30 a 2h' },
        { id: 'lavadora_top', name: 'Lavadora Top Load Premium', baseTime: '1h' },
      ],
      issues: [
        { id: 'nao_centrifuga', name: 'Não centrifuga / Erro de drenagem ou bomba', estPrice: 'R$ 220 - R$ 480' },
        { id: 'nao_seca', name: 'Sistema de secagem não esquenta / Condutos entupidos', estPrice: 'R$ 290 - R$ 650' },
        { id: 'barulho_rolamento', name: 'Barulho forte ao girar (Rolamentos / Retentor)', estPrice: 'R$ 450 - R$ 890' },
      ]
    },
    reparo: {
      title: 'Manutenção Residencial Executiva',
      models: [
        { id: 'eletrica_fina', name: 'Instalação de Lustres, Spots e Tomadas Fina', baseTime: '1h a 2h' },
        { id: 'hidraulica_fina', name: 'Reparo em Torneiras Monocomando e Sifões', baseTime: '1h' },
        { id: 'marcenaria_ajustes', name: 'Ajustes em Portas de Armários e Dobradiças', baseTime: '1h' },
      ],
      issues: [
        { id: 'instalacao_padrao', name: 'Instalação / Substituição de acabamentos e luminárias', estPrice: 'R$ 180 - R$ 450' },
        { id: 'reparos_pontuais', name: 'Correção de vazamentos ocultos e troca de reparos', estPrice: 'R$ 200 - R$ 520' },
      ]
    }
  };

  const currentGroup = optionsData[category];

  return (
    <section id="estimativa" className="py-24 bg-white border-t border-slate-100">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-semibold uppercase tracking-wider text-emerald-800 bg-emerald-100 px-4 py-1.5 rounded-full">
            Simulador Interativo de Serviços
          </span>
          <h2 className="text-3xl font-extrabold text-slate-900 mt-3">Estimar Custo & Prazo de Atendimento</h2>
          <p className="text-sm text-slate-600 mt-2">
            Selecione o equipamento ou serviço para visualizar estimativas com base em nossa tabela de padrões executivos. O orçamento final é confirmado in loco sem surpresas.
          </p>
        </div>

        <div className="bg-slate-50 rounded-2xl p-6 sm:p-10 border border-slate-200/80 shadow-xl">
          
          {/* Category Tabs */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-8">
            <button
              onClick={() => { setCategory('geladeira'); setModelType('side_by_side'); }}
              className={`py-3 px-4 text-xs font-semibold rounded-xl transition-all ${category === 'geladeira' ? 'bg-[#0f291e] text-white shadow-md' : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'}`}
            >
              Geladeiras & Freezers
            </button>
            <button
              onClick={() => { setCategory('ar'); setModelType('split_9k_18k'); }}
              className={`py-3 px-4 text-xs font-semibold rounded-xl transition-all ${category === 'ar' ? 'bg-[#0f291e] text-white shadow-md' : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'}`}
            >
              Ar-Condicionado
            </button>
            <button
              onClick={() => { setCategory('lavadora'); setModelType('lava_seca_11kg'); }}
              className={`py-3 px-4 text-xs font-semibold rounded-xl transition-all ${category === 'lavadora' ? 'bg-[#0f291e] text-white shadow-md' : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'}`}
            >
              Lava & Seca
            </button>
            <button
              onClick={() => { setCategory('reparo'); setModelType('eletrica_fina'); }}
              className={`py-3 px-4 text-xs font-semibold rounded-xl transition-all ${category === 'reparo' ? 'bg-[#0f291e] text-white shadow-md' : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'}`}
            >
              Reparos Residenciais
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center bg-white p-6 sm:p-8 rounded-xl border border-slate-200/80 shadow-sm">
            
            {/* Left Selection */}
            <div className="space-y-6">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-2">1. Modelo / Equipamento</label>
                <select
                  value={modelType}
                  onChange={(e) => setModelType(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm text-slate-900 focus:ring-2 focus:ring-[#0f291e] focus:outline-none bg-white"
                >
                  {currentGroup.models.map(m => (
                    <option key={m.id} value={m.id}>{m.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-2">2. Sintoma ou Tipo de Intervenção</label>
                <select
                  value={issue}
                  onChange={(e) => setIssue(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm text-slate-900 focus:ring-2 focus:ring-[#0f291e] focus:outline-none bg-white"
                >
                  {currentGroup.issues.map(i => (
                    <option key={i.id} value={i.id}>{i.name}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Right Results & Estimate Card */}
            <div className="bg-emerald-50/70 p-6 rounded-xl border border-emerald-100 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#0f291e] bg-emerald-200/60 px-2.5 py-1 rounded">
                  Estimativa Executiva Goiás Assistência
                </span>
                
                <div>
                  <span className="text-xs text-slate-600 block">Faixa de Investimento Estimada</span>
                  <div className="text-3xl font-extrabold text-slate-900 mt-1">
                    {currentGroup.issues.find(i => i.id === issue)?.estPrice || 'Sob Diagnóstico'}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-2 border-t border-emerald-200/50 text-xs">
                  <div className="flex items-center gap-1.5 text-slate-700">
                    <Clock className="w-4 h-4 text-emerald-800" />
                    <span>Tempo médio: <strong>1h a 2h</strong></span>
                  </div>
                  <div className="flex items-center gap-1.5 text-slate-700">
                    <ShieldCheck className="w-4 h-4 text-emerald-800" />
                    <span>Garantia: <strong>90 dias NF</strong></span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => onOpenBooking(currentGroup.title)}
                className="w-full py-3.5 px-6 rounded-lg bg-[#0f291e] hover:bg-[#163b2c] text-white font-semibold text-xs shadow-lg shadow-[#0f291e]/20 transition-all flex items-center justify-center gap-2 group"
              >
                <span>Agendar com este Diagnóstico</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform text-[#c5a880]" />
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
