'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, X, PhoneCall, Calendar, ShieldCheck } from 'lucide-react';

interface NavbarProps {
  onOpenBooking: (service?: string) => void;
}

export default function Navbar({ onOpenBooking }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[#003716] text-white border-b border-[#163b2c] transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-8 h-20">
          
          {/* Zone 1: Brand Logo */}
          <Link href="/" className="flex items-center gap-3 shrink-0 group">
            <div className="relative h-12 w-44 overflow-hidden rounded-md group-hover:scale-105 transition-transform bg-white/10 p-1 border border-[#f7f7f7]">
              <Image
                src="/assets/aistudio/logo_final.png"
                alt="Goiás Assistência Logo"
                fill
                className="object-contain object-left"
                referrerPolicy="no-referrer"
              />
            </div>
          </Link>

          {/* Zone 2: Navigation Links (Single-line contract) */}
          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-200 border-l border-r border-[#f8e9e9]/20 px-4">
            <Link href="/#servicos" className="hover:text-[#c5a880] transition-colors whitespace-nowrap shrink-0">Serviços</Link>
            <Link href="/#protocolo" className="hover:text-[#c5a880] transition-colors whitespace-nowrap shrink-0">Protocolo VIP</Link>
            <Link href="/#estimativa" className="hover:text-[#c5a880] transition-colors whitespace-nowrap shrink-0">Simulador</Link>
            <Link href="/#atendimento" className="hover:text-[#c5a880] transition-colors whitespace-nowrap shrink-0">Áreas Atendidas</Link>
            <Link href="/#faq" className="hover:text-[#c5a880] transition-colors whitespace-nowrap shrink-0">Dúvidas</Link>
          </nav>

          {/* Zone 3: Primary Action */}
          <div className="hidden sm:flex items-center gap-5 shrink-0">
            <a
              href="tel:62999887766"
              className="hidden xl:flex items-center gap-2 text-xs font-semibold text-slate-700 hover:text-emerald-700 transition-colors"
            >
              <PhoneCall className="w-3.5 h-3.5 text-emerald-700" />
              <span>(62) 99988-7766</span>
            </a>
            <button
              onClick={() => onOpenBooking()}
              className="px-5 py-2.5 text-xs font-semibold text-white bg-[#0f291e] hover:bg-[#163b2c] rounded-lg shadow-md shadow-[#0f291e]/20 transition-all flex items-center gap-2 whitespace-nowrap shrink-0 active:scale-95"
            >
              <Calendar className="w-3.5 h-3.5 text-[#c5a880]" />
              <span>Agendar Visita</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-700 hover:text-slate-900 hover:bg-slate-100 transition-colors"
              aria-label="Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-100 px-6 py-6 space-y-4 shadow-xl">
          <Link
            href="/#servicos"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-base font-medium text-slate-700 hover:text-emerald-700"
          >
            Serviços Especializados
          </Link>
          <Link
            href="/#protocolo"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-base font-medium text-slate-700 hover:text-emerald-700"
          >
            Protocolo de Cuidado Patrimonial
          </Link>
          <Link
            href="/#estimativa"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-base font-medium text-slate-700 hover:text-emerald-700"
          >
            Simulador de Custo
          </Link>
          <Link
            href="/#atendimento"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-base font-medium text-slate-700 hover:text-emerald-700"
          >
            Áreas Atendidas
          </Link>
          <Link
            href="/#faq"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-base font-medium text-slate-700 hover:text-emerald-700"
          >
            Dúvidas Frequentes
          </Link>
          <div className="pt-4 border-t border-slate-100 flex flex-col gap-3">
            <a
              href="tel:62999887766"
              className="flex items-center gap-2 text-sm text-emerald-700 font-semibold"
            >
              <PhoneCall className="w-4 h-4" />
              <span>(62) 99988-7766</span>
            </a>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenBooking();
              }}
              className="w-full py-3 text-sm font-semibold text-white bg-[#0f291e] rounded-lg text-center shadow"
            >
              Agendar Visita com Hora Marcada
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
