'use client';

import React from 'react';
import { MessageCircle } from 'lucide-react';

export default function WhatsAppFloat() {
  const whatsappUrl = "https://wa.me/5562999887766?text=Olá,%20gostaria%20de%20agendar%20uma%20visita%20técnica%20com%20horário%20marcado%20pela%20Goiás%20Assistência.";

  return (
    <aside aria-label="Atendimento via WhatsApp" className="fixed bottom-6 right-6 z-40 flex items-center gap-3">
      <div className="hidden md:block bg-white text-[#0f291e] px-4 py-2.5 rounded-lg shadow-xl text-xs font-semibold border border-slate-200 animate-bounce duration-1000">
        Agende uma visita técnica com horário marcado
      </div>
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Agende uma visita técnica com horário marcado no WhatsApp"
        className="w-14 h-14 bg-[#25D366] hover:bg-[#20ba5a] text-white rounded-full flex items-center justify-center shadow-2xl transition-transform hover:scale-110 active:scale-95 group relative"
      >
        <MessageCircle className="w-8 h-8 fill-current" />
        <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full border-2 border-white animate-pulse" />
      </a>
    </aside>
  );
}
