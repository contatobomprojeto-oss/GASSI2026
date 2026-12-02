'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Phone, Mail, Award, CheckCircle2 } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#0f291e] text-slate-300 pt-16 pb-12 border-t border-[#163b2c]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-[#163b2c]">
          
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="relative h-12 w-48 overflow-hidden rounded-md bg-white/5 p-1">
              <Image
                src="/assets/aistudio/logo_final.png"
                alt="Goiás Assistência Logo"
                fill
                className="object-contain object-left"
                referrerPolicy="no-referrer"
              />
            </div>
            <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
              Referência em assistência técnica executiva e manutenção residencial de alto padrão em Goiás. Pontualidade britânica, técnicos uniformizados e protocolo rigoroso de proteção patrimonial.
            </p>
            <div className="pt-2 text-xs text-slate-400 space-y-1">
              <p>Goiás Assistência Técnica Ltda.</p>
              <p>CNPJ: 48.921.334/0001-89</p>
              <p>Av. 136, Setor Marista, Goiânia - GO</p>
            </div>
          </div>

          {/* Service Silos */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-white tracking-wider uppercase">Serviços Executivos</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/servicos/conserto-de-geladeiras" className="hover:text-[#c5a880] transition-colors">
                  Conserto de Geladeiras (Inverter / Side by Side)
                </Link>
              </li>
              <li>
                <Link href="/servicos/manutencao-de-ar-condicionado" className="hover:text-[#c5a880] transition-colors">
                  Manutenção de Ar-Condicionado Split / VRF
                </Link>
              </li>
              <li>
                <Link href="/servicos/conserto-de-lava-e-seca" className="hover:text-[#c5a880] transition-colors">
                  Conserto de Lava & Seca e Lavadoras
                </Link>
              </li>
              <li>
                <Link href="/servicos/manutencao-residencial-pequenos-reparos" className="hover:text-[#c5a880] transition-colors">
                  Manutenção Residencial & Pequenos Reparos
                </Link>
              </li>
            </ul>
          </div>

          {/* Region / City Silos (Local SEO) */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-white tracking-wider uppercase">Áreas de Atendimento</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/atendimento/goiania" className="hover:text-[#c5a880] transition-colors">
                  Goiânia (Marista, Bueno, Alphaville)
                </Link>
              </li>
              <li>
                <Link href="/atendimento/aparecida-de-goiania" className="hover:text-[#c5a880] transition-colors">
                  Aparecida de Goiânia (Condomínios)
                </Link>
              </li>
              <li>
                <Link href="/atendimento/anapolis" className="hover:text-[#c5a880] transition-colors">
                  Anápolis e Região
                </Link>
              </li>
              <li>
                <Link href="/atendimento/senador-canedo" className="hover:text-[#c5a880] transition-colors">
                  Senador Canedo
                </Link>
              </li>
              <li>
                <Link href="/atendimento/trindade" className="hover:text-[#c5a880] transition-colors">
                  Trindade
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Trust */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-white tracking-wider uppercase">Central de Atendimento</h4>
            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-2.5 text-slate-300">
                <Phone className="w-4 h-4 text-[#c5a880] shrink-0" />
                <span>(62) 99988-7766</span>
              </div>
              <div className="flex items-center gap-2.5 text-slate-300">
                <Mail className="w-4 h-4 text-[#c5a880] shrink-0" />
                <span>contato@goiasassistencia.com.br</span>
              </div>
              <div className="flex items-start gap-2.5 text-slate-300">
                <Award className="w-4 h-4 text-[#c5a880] shrink-0 mt-0.5" />
                <span>Garantia de 90 dias em Nota Fiscal</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-4">
          <p>© {new Date().getFullYear()} Goiás Assistência. Todos os direitos reservados. goiasassistencia.com.br</p>
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5 text-slate-300">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#c5a880]" /> Técnicos Credenciados
            </span>
            <span className="flex items-center gap-1.5 text-slate-300">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#c5a880]" /> Atendimento em Condomínios Fechados
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
