import React from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import { Shield, CheckCircle2, Clock, Wrench, ArrowLeft, Star, PhoneCall, Calendar } from 'lucide-react';

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

const serviceDetails: Record<string, {
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  brands?: string[];
  process: string[];
}> = {
  'conserto-de-geladeiras': {
    title: 'Conserto de Geladeiras & Freezers de Alto Padrão',
    subtitle: 'Especialistas em tecnologia Inverter, Side by Side, French Door e Adegas Climatizadas.',
    description: 'Geladeiras e adegas de alto padrão (Samsung, LG, Brastemp Gourmand, Electrolux) exigem diagnóstico eletrônico preciso para preservar seu investimento. Nossa equipe realiza atendimento in loco com Protocolo de Cuidado Patrimonial e garantia de 90 dias.',
    features: [
      'Diagnóstico eletrônico avançado in loco',
      'Uso de componentes certificados de fábrica',
      'Reparo em compressores Inverter e placas de comando',
      'Correção de vazamentos de gás com solda qualificada',
      'Garantia de 90 dias com Nota Fiscal'
    ],
    brands: ['Samsung', 'LG', 'Brastemp Gourmand', 'Electrolux', 'Bosch', 'Panasonic', 'Sub-Zero'],
    process: [
      'Agendamento com hora marcada pelo WhatsApp',
      'Visita técnica com técnico uniformizado e propé',
      'Diagnóstico transparente e orçamento prévio sem surpresas',
      'Execução limpa com testes completos e emissão de termo de garantia'
    ]
  },
  'manutencao-de-ar-condicionado': {
    title: 'Manutenção & Instalação de Ar-Condicionado',
    subtitle: 'Split Inverter, K7 Cassete, Piso Teto e Sistemas VRF para residências e condomínios.',
    description: 'Ambientes sofisticados demandam climatização perfeita, silenciosa e livre de impurezas. Oferecemos instalação de engenharia, recarga de gás R410A/R32 e higienização profunda com agentes bactericidas e antifungo.',
    features: [
      'Higienização profissional profunda (limpeza de serpentina e turbina)',
      'Eliminação de odores, bactérias e fungos',
      'Carga de gás com manômetros digitais de precisão',
      'Instalação com tubulação de cobre e isolamento térmico premium',
      'Contratos preventivos para residências e condomínios'
    ],
    brands: ['Daikin', 'Fujitsu', 'LG Inverter', 'Samsung WindFree', 'Carrier', 'Hitachi'],
    process: [
      'Inspeção técnica e teste de pressão do sistema',
      'Lavagem química com coleta de resíduos e proteção do piso',
      'Verificação de drenagem e isolamento térmico',
      'Entrega com relatório de desempenho térmico'
    ]
  },
  'conserto-de-lava-e-seca': {
    title: 'Conserto de Lava & Seca e Lavadoras Premium',
    subtitle: 'Assistência técnica especializada em ciclos de lavagem e sistemas de secagem avançados.',
    description: 'Máquinas Lava & Seca combinam alta tecnologia eletrônica e mecânica de precisão. Resolvemos falhas de centrifugação, erros de drenagem, problemas no sistema de secagem e substituição de rolamentos blindados.',
    features: [
      'Reparo em placas eletrônicas e sensores térmicos',
      'Substituição de bombas de drenagem e eletrobombas',
      'Troca de rolamentos e retentores com ferramentas adequadas',
      'Desentupimento e higienização do duto de ar quente',
      'Garantia de 90 dias em Nota Fiscal'
    ],
    brands: ['LG Vivace / Prime', 'Samsung AddWash', 'Brastemp', 'Electrolux Perfect Care'],
    process: [
      'Visita técnica agendada com pontualidade',
      'Análise de códigos de erro e teste de atuadores',
      'Orçamento prévio aprovado antes do reparo',
      'Testes de centrifugação e ciclos térmicos completos'
    ]
  },
  'manutencao-residencial-pequenos-reparos': {
    title: 'Manutenção Residencial & Pequenos Reparos Executivos',
    subtitle: 'Elétrica fina, hidráulica, marcenaria e acabamentos com padrão de excelência.',
    description: 'Esqueça o "marido de aluguel" amador. Nossos profissionais são técnicos qualificados que realizam reparos finos em residências e condomínios de alto padrão com total discrição, limpeza e proteção ao seu imóvel.',
    features: [
      'Elétrica fina: Instalação de lustres, spots de LED, dimmers e tomadas',
      'Hidráulica fina: Reparo em torneiras monocomando, misturadores e sifões',
      'Ajustes em marcenaria: Portas de armários planejados, corrediças e dobradiças',
      'Pequenas pinturas e retoques de acabamento com argamassa especial',
      'Pontualidade britânica e protocolo anti-sujeira'
    ],
    process: [
      'Agendamento flexível de acordo com sua disponibilidade',
      'Proteção total de pisos, tapetes e móveis com lona e propé',
      'Execução cirúrgica do reparo com ferramentas limpas',
      'Limpeza completa do local e vistoria final com o cliente'
    ]
  }
};

export default async function ServiceSlugPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = serviceDetails[slug];

  if (!service) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-[#f8faf9] text-[#163b2c] flex flex-col font-sans">
      <Navbar onOpenBooking={() => {}} />

      <main className="flex-grow">
        
        {/* Hero Banner */}
        <section className="bg-[#0f291e] text-white py-20 relative overflow-hidden">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-6">
            <Link href="/" className="inline-flex items-center gap-2 text-xs font-semibold text-[#c5a880] hover:underline mb-2">
              <ArrowLeft className="w-4 h-4" />
              <span>Voltar para a Página Inicial</span>
            </Link>
            <span className="text-xs font-semibold uppercase tracking-wider text-[#0f291e] bg-[#c5a880] px-3 py-1 rounded-md block w-fit">
              Serviço Especializado de Alto Padrão
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
              {service.title}
            </h1>
            <p className="text-lg text-slate-300 max-w-3xl leading-relaxed">
              {service.subtitle}
            </p>
          </div>
        </section>

        {/* Content Section */}
        <section className="py-16 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            
            {/* Left Details */}
            <div className="lg:col-span-2 space-y-8">
              <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                <h3 className="text-xl font-bold text-[#0f291e]">Sobre o Serviço</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>

              <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                <h3 className="text-xl font-bold text-[#0f291e]">O que está incluso</h3>
                <ul className="space-y-3">
                  {service.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm text-slate-700">
                      <CheckCircle2 className="w-5 h-5 text-[#c5a880] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {service.brands && (
                <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                  <h3 className="text-xl font-bold text-[#0f291e]">Marcas Atendidas com Excelência</h3>
                  <div className="flex flex-wrap gap-2">
                    {service.brands.map((b, idx) => (
                      <span key={idx} className="bg-[#f8faf9] text-[#0f291e] border border-slate-200 px-3.5 py-1.5 rounded-lg text-xs font-semibold">
                        {b}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                <h3 className="text-xl font-bold text-[#0f291e]">Nosso Protocolo em 4 Passos</h3>
                <div className="space-y-4">
                  {service.process.map((step, idx) => (
                    <div key={idx} className="flex items-start gap-4">
                      <div className="w-7 h-7 rounded-full bg-[#0f291e] text-[#c5a880] text-xs font-bold flex items-center justify-center shrink-0">
                        {idx + 1}
                      </div>
                      <p className="text-sm text-slate-700 pt-1">{step}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Booking Card */}
            <div className="space-y-6">
              <div className="bg-[#0f291e] text-white p-8 rounded-2xl shadow-xl border border-[#163b2c] sticky top-28 space-y-6">
                <div className="space-y-2">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#c5a880]">Atendimento VIP</span>
                  <h4 className="text-xl font-bold text-white">Agende sua Visita Técnica</h4>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Técnico uniformizado, com crachá e Protocolo de Cuidado Patrimonial para sua residência.
                  </p>
                </div>

                <div className="space-y-3 pt-2 border-t border-white/10 text-xs text-slate-300">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-[#c5a880]" />
                    <span>Pontualidade britânica garantida</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Shield className="w-4 h-4 text-[#c5a880]" />
                    <span>Garantia de 90 dias em Nota Fiscal</span>
                  </div>
                </div>

                <a
                  href={`https://wa.me/5562999887766?text=Olá,%20gostaria%20de%20agendar%20o%20serviço:%20${encodeURIComponent(service.title)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-4 rounded-xl bg-[#c5a880] hover:bg-[#d4b992] text-[#0f291e] font-bold text-xs uppercase tracking-wider shadow-lg transition-all flex items-center justify-center gap-2 text-center"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Agendar via WhatsApp</span>
                </a>

                <div className="text-center">
                  <a href="tel:62999887766" className="inline-flex items-center gap-2 text-xs text-[#c5a880] hover:underline">
                    <PhoneCall className="w-3.5 h-3.5" />
                    <span>Ou ligue: (62) 99988-7766</span>
                  </a>
                </div>
              </div>
            </div>

          </div>
        </section>

      </main>

      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
