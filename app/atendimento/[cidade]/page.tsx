import React from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import { MapPin, Shield, CheckCircle2, PhoneCall, Calendar, ArrowLeft } from 'lucide-react';

interface CityPageProps {
  params: Promise<{ cidade: string }>;
}

const cityDetails: Record<string, {
  name: string;
  state: string;
  headline: string;
  description: string;
  neighborhoods: string[];
  condos?: string[];
}> = {
  'goiania': {
    name: 'Goiânia',
    state: 'GO',
    headline: 'Assistência Técnica de Alto Padrão em Goiânia',
    description: 'Atendimento executivo em geladeiras, ar-condicionado e pequenos reparos em todos os bairros nobres de Goiânia, com técnicos uniformizados, propé e pontualidade rigorosa.',
    neighborhoods: ['Setor Marista', 'Setor Bueno', 'Setor Oeste', 'Setor Jaó', 'Alto da Glória', 'Parque Amazônia', 'Buena Vista'],
    condos: ['Alphaville Flamboyant', 'Jardins (Paris, Viena, Munique, Lisboa, Atenas)', 'Residencial Tamandaré']
  },
  'aparecida-de-goiania': {
    name: 'Aparecida de Goiânia',
    state: 'GO',
    headline: 'Manutenção Residencial em Condomínios de Aparecida',
    description: 'Equipes volantes especializadas com liberação cadastral para atendimento imediato em condomínios fechados e áreas residenciais nobres de Aparecida de Goiânia.',
    neighborhoods: ['Vila Brasília', 'Garavelo', 'Polo Empresarial', 'Parque das Nações'],
    condos: ['Alphaville Araguaia', 'Residencial Aldeia do Vale', 'Condomínio Privê dos Girassóis']
  },
  'anapolis': {
    name: 'Anápolis',
    state: 'GO',
    headline: 'Assistência Técnica Executiva em Anápolis',
    description: 'Serviço técnico especializado em linha branca e climatização para residências e condomínios de alto padrão em Anápolis.',
    neighborhoods: ['Jundiaí', 'Bairro Goiás', 'Vila Jundiaí', 'Centro'],
    condos: ['Condomínio Aldeia dos Ipês', 'Granville Anápolis']
  },
  'senador-canedo': {
    name: 'Senador Canedo',
    state: 'GO',
    headline: 'Assistência Técnica e Reparos em Senador Canedo',
    description: 'Atendimento pontual e especializado para residências e condomínios horizontais em Senador Canedo e região.',
    neighborhoods: ['Centro', 'Jardim das Oliveiras', 'Residencial Paraíso'],
    condos: ['Condomínios Fechados e Loteamentos']
  },
  'trindade': {
    name: 'Trindade',
    state: 'GO',
    headline: 'Manutenção Técnica Residencial em Trindade',
    description: 'Soluções definitivas em conserto de geladeiras, ar-condicionado e pequenos reparos com garantia e nota fiscal em Trindade.',
    neighborhoods: ['Centro', 'Santuário', 'Bairros Planejados'],
    condos: ['Residenciais e Condomínios Locais']
  }
};

export default async function CitySlugPage({ params }: CityPageProps) {
  const { cidade } = await params;
  const city = cityDetails[cidade];

  if (!city) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-[#f8faf9] text-[#163b2c] flex flex-col font-sans">
      <Navbar onOpenBooking={() => {}} />

      <main className="flex-grow">
        
        {/* Hero */}
        <section className="bg-[#0f291e] text-white py-20 relative overflow-hidden">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-6">
            <Link href="/" className="inline-flex items-center gap-2 text-xs font-semibold text-[#c5a880] hover:underline mb-2">
              <ArrowLeft className="w-4 h-4" />
              <span>Voltar para a Página Inicial</span>
            </Link>
            <span className="text-xs font-semibold uppercase tracking-wider text-[#0f291e] bg-[#c5a880] px-3 py-1 rounded-md block w-fit">
              Atendimento Local em {city.name} - {city.state}
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
              {city.headline}
            </h1>
            <p className="text-lg text-slate-300 max-w-3xl leading-relaxed">
              {city.description}
            </p>
          </div>
        </section>

        {/* Content */}
        <section className="py-16 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            
            <div className="lg:col-span-2 space-y-8">
              <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                <h3 className="text-xl font-bold text-[#0f291e]">Bairros Atendidos em {city.name}</h3>
                <div className="flex flex-wrap gap-2">
                  {city.neighborhoods.map((n, idx) => (
                    <span key={idx} className="bg-[#f8faf9] text-[#0f291e] border border-slate-200 px-3.5 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#c5a880]" />
                      {n}
                    </span>
                  ))}
                </div>
              </div>

              {city.condos && (
                <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                  <h3 className="text-xl font-bold text-[#0f291e]">Condomínios Fechados com Acesso Liberado</h3>
                  <div className="flex flex-wrap gap-2">
                    {city.condos.map((c, idx) => (
                      <span key={idx} className="bg-emerald-50 text-[#0f291e] border border-emerald-900/10 px-3.5 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5">
                        <Shield className="w-3.5 h-3.5 text-[#c5a880]" />
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6">
                <h3 className="text-xl font-bold text-[#0f291e]">Por que Escolher a Goiás Assistência em {city.name}</h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3 text-sm text-slate-700">
                    <CheckCircle2 className="w-5 h-5 text-[#c5a880] shrink-0 mt-0.5" />
                    <span>Pontualidade britânica com hora marcada e aviso prévio de chegada.</span>
                  </li>
                  <li className="flex items-start gap-3 text-sm text-slate-700">
                    <CheckCircle2 className="w-5 h-5 text-[#c5a880] shrink-0 mt-0.5" />
                    <span>Protocolo de Cuidado Patrimonial (uso de propé, lona e limpeza pós-serviço).</span>
                  </li>
                  <li className="flex items-start gap-3 text-sm text-slate-700">
                    <CheckCircle2 className="w-5 h-5 text-[#c5a880] shrink-0 mt-0.5" />
                    <span>Garantia de 90 dias em Nota Fiscal para todos os serviços realizados.</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Right Card */}
            <div className="space-y-6">
              <div className="bg-[#0f291e] text-white p-8 rounded-2xl shadow-xl border border-[#163b2c] sticky top-28 space-y-6">
                <div className="space-y-2">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#c5a880]">Atendimento Local</span>
                  <h4 className="text-xl font-bold text-white">Agende em {city.name}</h4>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Equipe técnica pronta para atendimento imediato na sua região.
                  </p>
                </div>

                <a
                  href={`https://wa.me/5562999887766?text=Olá,%20gostaria%20de%20agendar%20uma%20visita%20técnica%20em%20${encodeURIComponent(city.name)}.`}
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
                    <span>(62) 99988-7766</span>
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
