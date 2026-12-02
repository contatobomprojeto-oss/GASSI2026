'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Phone, Menu, X } from 'lucide-react';

const WHATSAPP_URL =
  'https://api.whatsapp.com/send/?phone=556281678149&text=Ol%C3%A1!%20Gostaria%20de%20um%20or%C3%A7amento%20para%20higieniza%C3%A7%C3%A3o%20de%20ar-condicionado%20em%20Goi%C3%A2nia.&type=phone_number&app_absent=0';

const WHATSAPP_ICON_PATH =
  'M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z';

const NAV_LINKS = [
  { href: '#servicos', label: 'Serviços' },
  { href: '#higienizacao', label: 'Higienização' },
  { href: '#como-funciona', label: 'Como Funciona' },
  { href: '#bairros', label: 'Bairros Atendidos' },
  { href: '#duvidas', label: 'Dúvidas' },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full z-50">
      <div className="bg-[#1c3524] text-[#e8f4eb] py-2 px-4 sm:px-6 lg:px-12">
        <div className="max-w-7xl mx-auto flex items-center justify-center md:justify-between text-xs font-medium">
          <span className="hidden md:inline text-[#b1ceb5]">
            Higienização de ar-condicionado e manutenção de geladeiras em Goiânia
          </span>
          <a
            href="tel:+5562981678149"
            className="flex items-center gap-1.5 font-bold text-[#ffdea4] hover:text-white"
          >
            <Phone className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Ligue agora: (62) 98167-8149</span>
          </a>
        </div>
      </div>

      <div className="h-20 bg-[#037848] shadow-[0_4px_24px_-4px_rgba(28,53,36,0.15)]">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-12 flex items-center justify-between gap-4">
          <a
            href="#"
            className="relative w-36 sm:w-44 h-12 flex items-center"
            aria-label="Goiás Assistência - início"
          >
            <Image
              src="/assets/aistudio/Gemini_Generated_Image_1987gs1987gs1987-Photoroom_aabb7a61.png"
              alt="Goiás Assistência - Higienização de Ar-Condicionado em Goiânia"
              fill
              priority
              className="object-contain object-left brightness-0 invert"
              referrerPolicy="no-referrer"
            />
          </a>

          <nav
            className="hidden xl:flex items-center gap-1 font-medium text-sm whitespace-nowrap"
            aria-label="Principal"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="px-3 py-2 rounded-xl text-white/90 hover:text-white hover:bg-white/10"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="tel:+5562981678149"
              className="hidden sm:inline-flex items-center gap-2 whitespace-nowrap px-4 py-2.5 rounded-xl bg-white text-[#037848] font-bold text-sm shadow-md hover:bg-[#e8f4eb]"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              (62) 98167-8149
            </a>

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 whitespace-nowrap px-4 py-2.5 rounded-xl bg-[#25D366] text-white font-bold text-sm shadow-md hover:bg-[#1ebe5a]"
            >
              <svg
                className="w-4 h-4 fill-white"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
                fill="currentColor"
              >
                <path d={WHATSAPP_ICON_PATH} />
              </svg>
              <span>WhatsApp</span>
            </a>

            <button
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
              aria-expanded={menuOpen}
              className="xl:hidden p-2 rounded-xl bg-white/10 text-white hover:bg-white/20"
            >
              {menuOpen ? (
                <X className="w-6 h-6" aria-hidden="true" />
              ) : (
                <Menu className="w-6 h-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {menuOpen && (
        <div className="xl:hidden bg-[#037848] border-t border-white/15 px-4 pt-3 pb-5 shadow-xl">
          <nav className="flex flex-col gap-1" aria-label="Menu móvel">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="px-3 py-2.5 rounded-xl text-white font-medium text-sm hover:bg-white/10"
              >
                {item.label}
              </a>
            ))}
            <a
              href="tel:+5562981678149"
              onClick={() => setMenuOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-white text-[#037848] font-bold text-sm shadow-md"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              Ligar (62) 98167-8149
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
