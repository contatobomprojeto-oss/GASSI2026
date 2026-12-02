import React from 'react';
import Image from 'next/image';
import Header from '@/components/Header';
import {
  ShieldCheck,
  CircleCheckBig,
  Phone,
  Clock,
  BadgeCheck,
  AirVent,
  Refrigerator,
  Check,
  HeartPulse,
  Zap,
  Wind,
  Droplets,
  MapPin,
  ChevronDown,
} from 'lucide-react';

const WHATSAPP_ICON_PATH =
  'M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z';

const WHATSAPP_MAIN =
  'https://api.whatsapp.com/send/?phone=556281678149&text=Ol%C3%A1!%20Gostaria%20de%20um%20or%C3%A7amento%20para%20higieniza%C3%A7%C3%A3o%20de%20ar-condicionado%20em%20Goi%C3%A2nia.&type=phone_number&app_absent=0';

const WHATSAPP_AR =
  'https://api.whatsapp.com/send/?phone=556281678149&text=Ol%C3%A1!%20Gostaria%20de%20um%20or%C3%A7amento%20para%20higieniza%C3%A7%C3%A3o%20%2F%20manuten%C3%A7%C3%A3o%20de%20ar-condicionado%20em%20Goi%C3%A2nia.&type=phone_number&app_absent=0';

const WHATSAPP_GELADEIRA =
  'https://api.whatsapp.com/send/?phone=556281678149&text=Ol%C3%A1!%20Gostaria%20de%20um%20or%C3%A7amento%20para%20manuten%C3%A7%C3%A3o%20de%20geladeira%20em%20Goi%C3%A2nia.&type=phone_number&app_absent=0';

const WHATSAPP_AGENDAR =
  'https://api.whatsapp.com/send/?phone=556281678149&text=Ol%C3%A1!%20Quero%20agendar%20a%20higieniza%C3%A7%C3%A3o%20do%20meu%20ar-condicionado%20em%20Goi%C3%A2nia.&type=phone_number&app_absent=0';

const NEIGHBORHOODS = [
  'Setor Bueno',
  'Setor Marista',
  'Setor Oeste',
  'Jardim Goiás',
  'Setor Sul',
  'Nova Suíça',
  'Jardim América',
  'Park Lozandes',
  'Alphaville Flamboyant',
  'Aldeia do Vale',
  'Jardins Parigi',
  'Jardins Verona',
  'Portal do Sol',
  'Granville',
  'Setor Pedro Ludovico',
  'Vila Rosa',
  'Aparecida de Goiânia',
  'Senador Canedo',
];

const FAQS = [
  {
    q: 'Quanto custa a higienização de ar-condicionado em Goiânia?',
    a: 'O valor depende do tipo (split, inverter, cassete ou piso-teto), da potência em BTUs e da quantidade de aparelhos. Mande uma mensagem no WhatsApp com o modelo e a quantidade e enviamos o orçamento na hora, sem compromisso.',
  },
  {
    q: 'De quanto em quanto tempo devo higienizar o ar-condicionado?',
    a: 'Para uso residencial, recomendamos a higienização completa a cada 6 meses. Em ambientes com uso intenso, crianças, idosos ou pessoas alérgicas, o ideal é a cada 3 ou 4 meses. A limpeza dos filtros pode ser feita a cada 15 dias.',
  },
  {
    q: 'Quanto tempo leva a higienização de um split?',
    a: 'Em média de 1 a 2 horas por aparelho, incluindo a limpeza da evaporadora, da bandeja e do dreno. Protegemos paredes e móveis e deixamos o ambiente limpo no final.',
  },
  {
    q: 'Quais os sinais de que o ar-condicionado precisa de limpeza?',
    a: 'Mau cheiro ao ligar, água pingando da evaporadora, ar saindo menos gelado, aumento na conta de luz, barulho diferente e crises de rinite ou alergia na família são os sinais mais comuns.',
  },
  {
    q: 'Vocês fazem manutenção de geladeira também?',
    a: 'Sim. Consertamos geladeiras Frost Free, Inverter, Side by Side e French Door de todas as principais marcas: geladeira que não gela, troca de borracha, termostato e recarga de gás.',
  },
  {
    q: 'Quais bairros de Goiânia vocês atendem?',
    a: 'Atendemos toda Goiânia, incluindo Setor Bueno, Marista, Oeste, Jardim Goiás, Alphaville, Aldeia do Vale, Jardins, Setor Sul, Nova Suíça, Park Lozandes e região, além de Aparecida de Goiânia e Senador Canedo.',
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#f1fcf3] text-[#141e19] antialiased">
      <Header />

      <main className="w-full pt-28">
        {/* Hero Section */}
        <section className="relative w-full overflow-hidden bg-[#f1fcf3] py-10 sm:py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-7 flex flex-col gap-5 text-center lg:text-left items-center lg:items-start">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#ccead1] text-[#072011] text-xs font-bold tracking-wider">
                  <ShieldCheck
                    className="w-4 h-4 text-[#106e00]"
                    aria-hidden="true"
                  />
                  <span>TÉCNICOS ESPECIALIZADOS EM GOIÂNIA</span>
                </div>

                <h1 className="text-[2rem] leading-tight sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#141e19]">
                  Higienização de{' '}
                  <span className="whitespace-nowrap">Ar-Condicionado</span> em{' '}
                  <span className="text-[#106e00]">Goiânia</span>
                </h1>

                <p className="text-base lg:text-lg text-[#404a3b] leading-relaxed max-w-xl">
                  Limpeza completa com produtos bactericidas, manutenção de
                  ar-condicionado e conserto de geladeiras. Ar mais saudável,
                  menos consumo de energia e orçamento rápido pelo WhatsApp.
                </p>

                <ul className="flex flex-col gap-2 text-sm text-[#141e19] font-semibold">
                  <li className="flex items-center gap-2">
                    <CircleCheckBig
                      className="w-4 h-4 text-[#106e00] shrink-0"
                      aria-hidden="true"
                    />
                    Atendimento no mesmo dia em Goiânia
                  </li>
                  <li className="flex items-center gap-2">
                    <CircleCheckBig
                      className="w-4 h-4 text-[#106e00] shrink-0"
                      aria-hidden="true"
                    />
                    Split, Inverter, Cassete e Piso-Teto
                  </li>
                  <li className="flex items-center gap-2">
                    <CircleCheckBig
                      className="w-4 h-4 text-[#106e00] shrink-0"
                      aria-hidden="true"
                    />
                    Garantia e nota fiscal em todo serviço
                  </li>
                </ul>

                <div className="flex flex-col sm:flex-row items-stretch gap-3 w-full sm:w-auto pt-2">
                  <a
                    href={WHATSAPP_MAIN}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 sm:px-7 py-4 rounded-xl bg-[#25D366] text-white font-extrabold text-base hover:bg-[#1ebe5a] shadow-[0_6px_20px_rgba(37,211,102,0.4)] transition-all hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-3 whitespace-nowrap"
                  >
                    <svg
                      className="w-6 h-6 fill-white"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="currentColor"
                    >
                      <path d={WHATSAPP_ICON_PATH} />
                    </svg>
                    <span>Chamar no WhatsApp</span>
                  </a>

                  <a
                    href="tel:+5562981678149"
                    className="px-5 sm:px-7 py-4 rounded-xl font-extrabold text-base shadow-lg transition-all hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-3 whitespace-nowrap bg-[#1c3524] text-white hover:bg-[#14291a]"
                  >
                    <Phone className="w-5 h-5" aria-hidden="true" />
                    <span>Ligar (62) 98167-8149</span>
                  </a>
                </div>

                <p className="text-sm text-[#404a3b]">
                  Prefere ligar?{' '}
                  <a
                    href="tel:+5562981678149"
                    className="font-extrabold text-[#106e00] underline text-lg"
                  >
                    (62) 98167-8149
                  </a>
                </p>
              </div>

              <div className="hidden lg:block lg:col-span-5">
                <div className="relative rounded-3xl overflow-hidden shadow-[0_25px_60px_rgba(28,53,36,0.2)] bg-[#e5f1e8]">
                  <Image
                    alt="Técnico de ar-condicionado da Goiás Assistência atendendo cliente em Goiânia"
                    className="w-full h-[560px] object-cover object-[70%_center]"
                    src="/assets/aistudio/Gemini_Generated_Image_igjiz0igjiz0igji_b7f8152a.jpg"
                    width={1000}
                    height={1120}
                    priority
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Compromissos Badges */}
        <section
          aria-label="Nossos compromissos"
          className="w-full bg-[#f1fcf3] pb-10 sm:pb-14"
        >
          <ul className="max-w-4xl mx-auto px-4 grid grid-cols-3 gap-3 sm:gap-8">
            <li className="flex justify-center">
              <div className="relative w-28 h-28 sm:w-40 sm:h-40 rounded-full bg-gradient-to-br from-[#037848] to-[#025633] p-1.5 shadow-[0_8px_24px_rgba(3,120,72,0.35)]">
                <div className="w-full h-full rounded-full border-2 border-dashed border-[#ffdea4]/70 flex flex-col items-center justify-center text-center text-white px-2">
                  <ShieldCheck
                    className="w-5 h-5 sm:w-8 sm:h-8 text-[#ffdea4] mb-0.5 sm:mb-1"
                    aria-hidden="true"
                  />
                  <span className="text-[9px] sm:text-xs leading-tight text-white/85">
                    Serviço com
                  </span>
                  <span className="text-[10px] sm:text-sm font-extrabold leading-tight tracking-wide">
                    GARANTIA
                  </span>
                  <span className="text-[9px] sm:text-xs leading-tight text-white/85">
                    e nota fiscal
                  </span>
                </div>
              </div>
            </li>

            <li className="flex justify-center">
              <div className="relative w-28 h-28 sm:w-40 sm:h-40 rounded-full bg-gradient-to-br from-[#037848] to-[#025633] p-1.5 shadow-[0_8px_24px_rgba(3,120,72,0.35)]">
                <div className="w-full h-full rounded-full border-2 border-dashed border-[#ffdea4]/70 flex flex-col items-center justify-center text-center text-white px-2">
                  <Clock
                    className="w-5 h-5 sm:w-8 sm:h-8 text-[#ffdea4] mb-0.5 sm:mb-1"
                    aria-hidden="true"
                  />
                  <span className="text-[9px] sm:text-xs leading-tight text-white/85">
                    Atendimento
                  </span>
                  <span className="text-[10px] sm:text-sm font-extrabold leading-tight tracking-wide">
                    NO MESMO DIA
                  </span>
                  <span className="text-[9px] sm:text-xs leading-tight text-white/85">
                    em Goiânia
                  </span>
                </div>
              </div>
            </li>

            <li className="flex justify-center">
              <div className="relative w-28 h-28 sm:w-40 sm:h-40 rounded-full bg-gradient-to-br from-[#037848] to-[#025633] p-1.5 shadow-[0_8px_24px_rgba(3,120,72,0.35)]">
                <div className="w-full h-full rounded-full border-2 border-dashed border-[#ffdea4]/70 flex flex-col items-center justify-center text-center text-white px-2">
                  <BadgeCheck
                    className="w-5 h-5 sm:w-8 sm:h-8 text-[#ffdea4] mb-0.5 sm:mb-1"
                    aria-hidden="true"
                  />
                  <span className="text-[9px] sm:text-xs leading-tight text-white/85">
                    Orçamento
                  </span>
                  <span className="text-[10px] sm:text-sm font-extrabold leading-tight tracking-wide">
                    SEM COMPROMISSO
                  </span>
                  <span className="text-[9px] sm:text-xs leading-tight text-white/85">
                    pelo WhatsApp
                  </span>
                </div>
              </div>
            </li>
          </ul>
        </section>

        {/* Serviços Section */}
        <section className="w-full py-14 sm:py-20 bg-[#ebf7ee]" id="servicos">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-12 flex flex-col gap-10">
            <div className="text-center max-w-2xl mx-auto flex flex-col gap-3">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#755a24]">
                Nossos Serviços
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#141e19]">
                Ar-Condicionado e Geladeiras em Goiânia
              </h2>
              <p className="text-sm lg:text-base text-[#404a3b]">
                Somos especialistas em climatização e refrigeração residencial.
                Escolha o serviço e fale direto com o técnico.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <article className="flex flex-col rounded-3xl bg-white shadow-[0_4px_24px_rgba(28,53,36,0.08)] overflow-hidden border border-[#1c3524]/8">
                <div className="h-40 bg-gradient-to-br from-[#037848] to-[#5cb846] flex items-center justify-center">
                  <AirVent
                    strokeWidth={1.5}
                    className="w-20 h-20 text-white"
                    aria-hidden="true"
                  />
                </div>
                <div className="flex flex-col gap-4 p-6 sm:p-8 flex-1">
                  <h3 className="font-bold text-xl text-[#141e19]">
                    Higienização e Manutenção de Ar-Condicionado
                  </h3>
                  <p className="text-sm text-[#404a3b] leading-relaxed">
                    Limpeza completa da evaporadora e condensadora com produtos
                    bactericidas, eliminando fungos, ácaros e mau cheiro.
                    Atendemos residências, apartamentos e empresas.
                  </p>
                  <ul className="space-y-2 text-sm text-[#141e19]">
                    <li className="flex items-start gap-2">
                      <Check
                        className="w-4 h-4 text-[#106e00] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>
                        Higienização completa (split, inverter, cassete,
                        piso-teto)
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check
                        className="w-4 h-4 text-[#106e00] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>Manutenção preventiva e corretiva</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check
                        className="w-4 h-4 text-[#106e00] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>
                        Desobstrução de dreno e correção de vazamento de água
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check
                        className="w-4 h-4 text-[#106e00] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>Verificação e recarga de gás</span>
                    </li>
                  </ul>
                  <a
                    href={WHATSAPP_AR}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto px-6 py-3.5 rounded-xl bg-[#25D366] text-white font-bold text-sm hover:bg-[#1ebe5a] shadow-md flex items-center justify-center gap-2.5"
                  >
                    <svg
                      className="w-5 h-5 fill-white"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="currentColor"
                    >
                      <path d={WHATSAPP_ICON_PATH} />
                    </svg>
                    Pedir orçamento no WhatsApp
                  </a>
                </div>
              </article>

              <article className="flex flex-col rounded-3xl bg-white shadow-[0_4px_24px_rgba(28,53,36,0.08)] overflow-hidden border border-[#1c3524]/8">
                <div className="h-40 bg-gradient-to-br from-[#037848] to-[#5cb846] flex items-center justify-center">
                  <Refrigerator
                    strokeWidth={1.5}
                    className="w-20 h-20 text-white"
                    aria-hidden="true"
                  />
                </div>
                <div className="flex flex-col gap-4 p-6 sm:p-8 flex-1">
                  <h3 className="font-bold text-xl text-[#141e19]">
                    Manutenção de Geladeiras
                  </h3>
                  <p className="text-sm text-[#404a3b] leading-relaxed">
                    Conserto de geladeiras e refrigeradores Frost Free,
                    Inverter, Side by Side e French Door das principais marcas,
                    com diagnóstico no local.
                  </p>
                  <ul className="space-y-2 text-sm text-[#141e19]">
                    <li className="flex items-start gap-2">
                      <Check
                        className="w-4 h-4 text-[#106e00] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>Geladeira não gela ou gelando pouco</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check
                        className="w-4 h-4 text-[#106e00] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>Troca de borracha de vedação e termostato</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check
                        className="w-4 h-4 text-[#106e00] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>Recarga de gás e reparo de vazamentos</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check
                        className="w-4 h-4 text-[#106e00] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>
                        Brastemp, Electrolux, Consul, LG, Samsung e outras
                      </span>
                    </li>
                  </ul>
                  <a
                    href={WHATSAPP_GELADEIRA}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto px-6 py-3.5 rounded-xl bg-[#25D366] text-white font-bold text-sm hover:bg-[#1ebe5a] shadow-md flex items-center justify-center gap-2.5"
                  >
                    <svg
                      className="w-5 h-5 fill-white"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="currentColor"
                    >
                      <path d={WHATSAPP_ICON_PATH} />
                    </svg>
                    Pedir orçamento no WhatsApp
                  </a>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* Por que higienizar Section */}
        <section
          className="w-full py-14 sm:py-20 bg-[#f1fcf3]"
          id="higienizacao"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div className="flex flex-col gap-4">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#755a24]">
                Por que higienizar?
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#141e19]">
                Higienização de ar-condicionado em Goiânia: saúde e economia
              </h2>
              <p className="text-sm lg:text-base text-[#404a3b] leading-relaxed">
                Com o calor de Goiânia o ar-condicionado fica ligado boa parte
                do ano, e a umidade dentro da evaporadora vira ambiente para
                fungos e bactérias. A higienização profissional vai muito além
                de lavar o filtro: desmontamos as partes internas, aplicamos
                produto bactericida na serpentina e na turbina e limpamos
                bandeja e dreno.
              </p>
              <p className="text-sm lg:text-base text-[#404a3b] leading-relaxed">
                A Anvisa e o Ministério da Saúde (Portaria 3.523/98) recomendam
                a limpeza periódica dos aparelhos para manter a qualidade do ar
                em ambientes climatizados.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch gap-3 w-full sm:w-auto pt-2">
                <a
                  href={WHATSAPP_AGENDAR}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 sm:px-7 py-4 rounded-xl bg-[#25D366] text-white font-extrabold text-base hover:bg-[#1ebe5a] shadow-[0_6px_20px_rgba(37,211,102,0.4)] transition-all hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-3 whitespace-nowrap"
                >
                  <svg
                    className="w-6 h-6 fill-white"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="currentColor"
                  >
                    <path d={WHATSAPP_ICON_PATH} />
                  </svg>
                  <span>Chamar no WhatsApp</span>
                </a>

                <a
                  href="tel:+5562981678149"
                  className="px-5 sm:px-7 py-4 rounded-xl font-extrabold text-base shadow-lg transition-all hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-3 whitespace-nowrap bg-[#1c3524] text-white hover:bg-[#14291a]"
                >
                  <Phone className="w-5 h-5" aria-hidden="true" />
                  <span>Ligar (62) 98167-8149</span>
                </a>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-2.5 p-5 rounded-2xl bg-white shadow-sm border border-[#1c3524]/8">
                <div className="w-10 h-10 rounded-xl bg-[#e5f1e8] flex items-center justify-center text-[#106e00]">
                  <HeartPulse className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="font-bold text-base text-[#141e19]">
                  Ar mais saudável
                </h3>
                <p className="text-sm text-[#404a3b] leading-relaxed">
                  Elimina fungos, bactérias e ácaros que causam rinite, sinusite
                  e alergias.
                </p>
              </div>

              <div className="flex flex-col gap-2.5 p-5 rounded-2xl bg-white shadow-sm border border-[#1c3524]/8">
                <div className="w-10 h-10 rounded-xl bg-[#e5f1e8] flex items-center justify-center text-[#106e00]">
                  <Zap className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="font-bold text-base text-[#141e19]">
                  Economia de energia
                </h3>
                <p className="text-sm text-[#404a3b] leading-relaxed">
                  Aparelho limpo trabalha menos e pode reduzir o consumo em até
                  30%.
                </p>
              </div>

              <div className="flex flex-col gap-2.5 p-5 rounded-2xl bg-white shadow-sm border border-[#1c3524]/8">
                <div className="w-10 h-10 rounded-xl bg-[#e5f1e8] flex items-center justify-center text-[#106e00]">
                  <Wind className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="font-bold text-base text-[#141e19]">
                  Mais refrigeração
                </h3>
                <p className="text-sm text-[#404a3b] leading-relaxed">
                  Serpentina e filtros desobstruídos devolvem a potência
                  original do aparelho.
                </p>
              </div>

              <div className="flex flex-col gap-2.5 p-5 rounded-2xl bg-white shadow-sm border border-[#1c3524]/8">
                <div className="w-10 h-10 rounded-xl bg-[#e5f1e8] flex items-center justify-center text-[#106e00]">
                  <Droplets className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="font-bold text-base text-[#141e19]">
                  Fim do mau cheiro e goteiras
                </h3>
                <p className="text-sm text-[#404a3b] leading-relaxed">
                  Limpeza da bandeja e do dreno acaba com odores e vazamento de
                  água.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Como Funciona Section */}
        <section
          className="w-full py-14 sm:py-20 bg-[#ebf7ee]"
          id="como-funciona"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-12 flex flex-col gap-10">
            <div className="text-center max-w-2xl mx-auto flex flex-col gap-3">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#755a24]">
                Simples e rápido
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#141e19]">
                Como funciona o atendimento
              </h2>
            </div>

            <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              <li className="flex flex-col gap-3 p-6 rounded-2xl bg-white shadow-sm border border-[#1c3524]/8">
                <span className="w-10 h-10 rounded-full bg-[#5cb846] text-white flex items-center justify-center font-extrabold">
                  1
                </span>
                <h3 className="font-bold text-base text-[#141e19]">
                  Chame no WhatsApp ou ligue
                </h3>
                <p className="text-sm text-[#404a3b] leading-relaxed">
                  Diga o tipo de aparelho, a quantidade e o seu bairro.
                </p>
              </li>

              <li className="flex flex-col gap-3 p-6 rounded-2xl bg-white shadow-sm border border-[#1c3524]/8">
                <span className="w-10 h-10 rounded-full bg-[#5cb846] text-white flex items-center justify-center font-extrabold">
                  2
                </span>
                <h3 className="font-bold text-base text-[#141e19]">
                  Receba o orçamento
                </h3>
                <p className="text-sm text-[#404a3b] leading-relaxed">
                  Valor fechado na hora, sem surpresas, e o melhor horário para
                  você.
                </p>
              </li>

              <li className="flex flex-col gap-3 p-6 rounded-2xl bg-white shadow-sm border border-[#1c3524]/8">
                <span className="w-10 h-10 rounded-full bg-[#5cb846] text-white flex items-center justify-center font-extrabold">
                  3
                </span>
                <h3 className="font-bold text-base text-[#141e19]">
                  Técnico no local
                </h3>
                <p className="text-sm text-[#404a3b] leading-relaxed">
                  Protegemos paredes e móveis, higienizamos e testamos o
                  aparelho.
                </p>
              </li>

              <li className="flex flex-col gap-3 p-6 rounded-2xl bg-white shadow-sm border border-[#1c3524]/8">
                <span className="w-10 h-10 rounded-full bg-[#5cb846] text-white flex items-center justify-center font-extrabold">
                  4
                </span>
                <h3 className="font-bold text-base text-[#141e19]">
                  Garantia do serviço
                </h3>
                <p className="text-sm text-[#404a3b] leading-relaxed">
                  Ambiente limpo no final, nota fiscal e garantia documentada.
                </p>
              </li>
            </ol>
          </div>
        </section>

        {/* Bairros Section */}
        <section className="w-full py-14 sm:py-20 bg-[#f1fcf3]" id="bairros">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-12 flex flex-col gap-8">
            <div className="text-center max-w-2xl mx-auto flex flex-col gap-3">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#755a24]">
                Área de atendimento
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#141e19]">
                Higienização de ar-condicionado em toda Goiânia
              </h2>
              <p className="text-sm lg:text-base text-[#404a3b]">
                Atendemos casas, apartamentos, condomínios e empresas em todos
                os bairros de Goiânia e região metropolitana.
              </p>
            </div>

            <ul className="flex flex-wrap justify-center gap-2.5">
              {NEIGHBORHOODS.map((bairro) => (
                <li
                  key={bairro}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-[#1c3524]/10 text-sm text-[#141e19] shadow-xs"
                >
                  <MapPin
                    className="w-3.5 h-3.5 text-[#106e00]"
                    aria-hidden="true"
                  />
                  {bairro}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Dúvidas Section */}
        <section className="w-full py-14 sm:py-20 bg-[#ebf7ee]" id="duvidas">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 flex flex-col gap-8">
            <div className="text-center flex flex-col gap-3">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#755a24]">
                Dúvidas frequentes
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#141e19]">
                Perguntas sobre higienização de ar-condicionado
              </h2>
            </div>

            <div className="flex flex-col gap-3">
              {FAQS.map((item) => (
                <details
                  key={item.q}
                  className="group rounded-2xl bg-white border border-[#1c3524]/8 shadow-sm"
                >
                  <summary className="flex items-center justify-between gap-4 p-5 cursor-pointer list-none font-bold text-[#141e19]">
                    <h3 className="text-base">{item.q}</h3>
                    <ChevronDown
                      className="w-5 h-5 text-[#106e00] shrink-0 transition-transform group-open:rotate-180"
                      aria-hidden="true"
                    />
                  </summary>
                  <p className="px-5 pb-5 text-sm text-[#404a3b] leading-relaxed">
                    {item.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Bottom CTA Section */}
        <section className="w-full py-14 sm:py-16 bg-[#f1fcf3]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-12">
            <div className="rounded-3xl bg-[#037848] text-white p-6 sm:p-8 lg:p-12 flex flex-col lg:flex-row items-center justify-between gap-8 shadow-xl text-center lg:text-left">
              <div className="flex flex-col gap-3 max-w-xl">
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight">
                  Agende hoje a higienização do seu ar-condicionado
                </h2>
                <p className="text-base text-white/85">
                  Orçamento rápido e sem compromisso. Ligue para{' '}
                  <a
                    href="tel:+5562981678149"
                    className="font-extrabold underline text-white"
                  >
                    (62) 98167-8149
                  </a>{' '}
                  ou chame no WhatsApp.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch gap-3 w-full sm:w-auto">
                <a
                  href={WHATSAPP_MAIN}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 sm:px-7 py-4 rounded-xl bg-[#25D366] text-white font-extrabold text-base hover:bg-[#1ebe5a] shadow-[0_6px_20px_rgba(37,211,102,0.4)] transition-all hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-3 whitespace-nowrap"
                >
                  <svg
                    className="w-6 h-6 fill-white"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="currentColor"
                  >
                    <path d={WHATSAPP_ICON_PATH} />
                  </svg>
                  <span>Chamar no WhatsApp</span>
                </a>

                <a
                  href="tel:+5562981678149"
                  className="px-5 sm:px-7 py-4 rounded-xl font-extrabold text-base shadow-lg transition-all hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-3 whitespace-nowrap bg-white text-[#037848] hover:bg-[#e8f4eb]"
                >
                  <Phone className="w-5 h-5" aria-hidden="true" />
                  <span>Ligar (62) 98167-8149</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="w-full bg-[#1c3524] text-[#e8f4eb] pt-14 pb-28 md:pb-10">
        <div className="max-w-6xl mx-auto px-6 lg:px-12 grid grid-cols-1 md:grid-cols-3 gap-10 pb-10 border-b border-[#28332d]">
          <div className="flex flex-col gap-4">
            <div className="relative w-40 h-12">
              <Image
                src="/assets/aistudio/Gemini_Generated_Image_1987gs1987gs1987-Photoroom_aabb7a61.png"
                alt="Goiás Assistência"
                fill
                className="object-contain object-left brightness-0 invert"
                referrerPolicy="no-referrer"
              />
            </div>
            <p className="text-sm text-[#b1ceb5] leading-relaxed">
              Higienização de ar-condicionado e manutenção de geladeiras em
              Goiânia e região.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <h3 className="font-bold text-sm text-white">Serviços</h3>
            <ul className="text-sm text-[#b1ceb5] space-y-2">
              <li>Higienização de Ar-Condicionado</li>
              <li>Manutenção de Ar-Condicionado</li>
              <li>Manutenção de Geladeiras</li>
            </ul>
          </div>

          <div className="flex flex-col gap-3">
            <h3 className="font-bold text-sm text-white">Contato</h3>
            <ul className="text-sm text-[#b1ceb5] space-y-3">
              <li>
                <a
                  href="tel:+5562981678149"
                  className="flex items-center gap-2 text-white font-bold text-base hover:underline"
                >
                  <Phone
                    className="w-4 h-4 text-[#7edc65]"
                    aria-hidden="true"
                  />{' '}
                  (62) 98167-8149
                </a>
              </li>
              <li>
                <a
                  href={WHATSAPP_MAIN}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-white font-bold hover:underline"
                >
                  <svg
                    className="w-4 h-4 fill-[#25D366]"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="currentColor"
                  >
                    <path d={WHATSAPP_ICON_PATH} />
                  </svg>{' '}
                  Chamar no WhatsApp
                </a>
              </li>
              <li className="flex items-center gap-2">
                <MapPin
                  className="w-4 h-4 text-[#7edc65] shrink-0"
                  aria-hidden="true"
                />{' '}
                Goiânia - GO
              </li>
            </ul>
          </div>
        </div>

        <p className="max-w-6xl mx-auto px-6 lg:px-12 pt-8 text-xs text-[#b1ceb5]">
          © 2026 Goiás Assistência. Todos os direitos reservados.
        </p>
      </footer>

      {/* Mobile Sticky Bottom Bar */}
      <div className="md:hidden fixed bottom-0 left-0 w-full z-50 grid grid-cols-2 gap-2 p-2.5 bg-white/95 backdrop-blur border-t border-[#1c3524]/10 shadow-[0_-6px_20px_rgba(0,0,0,0.08)]">
        <a
          href="tel:+5562981678149"
          className="py-3.5 rounded-xl bg-[#1c3524] text-white font-extrabold text-sm flex items-center justify-center gap-2"
        >
          <Phone className="w-5 h-5" aria-hidden="true" /> Ligar agora
        </a>
        <a
          href={WHATSAPP_MAIN}
          target="_blank"
          rel="noopener noreferrer"
          className="py-3.5 rounded-xl bg-[#25D366] text-white font-extrabold text-sm flex items-center justify-center gap-2"
        >
          <svg
            className="w-5 h-5 fill-white"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
            fill="currentColor"
          >
            <path d={WHATSAPP_ICON_PATH} />
          </svg>{' '}
          WhatsApp
        </a>
      </div>

      {/* Desktop Floating WhatsApp Button */}
      <a
        href={WHATSAPP_MAIN}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chamar no WhatsApp"
        className="hidden md:flex fixed bottom-6 right-6 z-50 w-16 h-16 rounded-full bg-[#25D366] hover:bg-[#1ebe5a] shadow-[0_6px_25px_rgba(37,211,102,0.45)] items-center justify-center transition-transform hover:scale-110"
      >
        <svg
          className="w-9 h-9 fill-white"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
          fill="currentColor"
        >
          <path d={WHATSAPP_ICON_PATH} />
        </svg>
      </a>
    </div>
  );
}
