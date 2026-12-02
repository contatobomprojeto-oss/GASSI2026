'use client';

import React, { useState } from 'react';
import { X, Calendar, Clock, MapPin, Wrench, CheckCircle2, Phone, User } from 'lucide-react';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialService?: string;
}

export default function BookingModal({ isOpen, onClose, initialService = 'Conserto de Geladeira' }: BookingModalProps) {
  const [service, setService] = useState(initialService);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [condo, setCondo] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('Manhã (08:00 - 12:00)');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);

    const message = `Olá! Gostaria de confirmar um agendamento na Goiás Assistência:%0A%0A*Serviço:* ${service}%0A*Cliente:* ${name}%0A*Telefone:* ${phone}%0A*Endereço:* ${address} ${condo ? `(Condomínio: ${condo})` : ''}%0A*Data Preferida:* ${date || 'A combinar'}%0A*Período:* ${time}`;
    
    setTimeout(() => {
      window.open(`https://wa.me/5562999887766?text=${message}`, '_blank');
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white rounded-2xl max-w-lg w-full p-6 md:p-8 shadow-2xl relative border border-slate-100">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
          aria-label="Fechar"
        >
          <X className="w-5 h-5" />
        </button>

        {!submitted ? (
          <div>
            <div className="mb-6">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#c5a880] bg-[#c5a880]/10 px-2.5 py-1 rounded-md">
                Atendimento com Hora Marcada
              </span>
              <h3 className="text-2xl font-bold text-[#0f291e] mt-2">Agendar Visita Técnica</h3>
              <p className="text-sm text-slate-600 mt-1">
                Técnico uniformizado, com crachá e Protocolo de Cuidado Patrimonial para sua residência.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wide mb-1">Serviço Necessário</label>
                <select
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-[#0f291e] focus:ring-2 focus:ring-[#0f291e] focus:outline-none"
                  required
                >
                  <option value="Conserto de Geladeiras / Freezers">Conserto de Geladeiras / Freezers (Inverter / Side by Side)</option>
                  <option value="Manutenção de Ar-Condicionado">Manutenção de Ar-Condicionado / Higienização</option>
                  <option value="Conserto de Lava & Seca / Lavadora">Conserto de Lava & Seca / Lavadoras</option>
                  <option value="Manutenção Residencial / Pequenos Reparos">Manutenção Residencial / Pequenos Reparos</option>
                  <option value="Outros Serviços Técnicos">Outros Serviços Técnicos / Diagnóstico</option>
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wide mb-1">Seu Nome</label>
                  <div className="relative">
                    <User className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Nome completo"
                      className="w-full rounded-lg border border-slate-300 pl-9 pr-3.5 py-2.5 text-sm text-[#0f291e] focus:ring-2 focus:ring-[#0f291e] focus:outline-none"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wide mb-1">Telefone / WhatsApp</label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="(62) 99999-9999"
                      className="w-full rounded-lg border border-slate-300 pl-9 pr-3.5 py-2.5 text-sm text-[#0f291e] focus:ring-2 focus:ring-[#0f291e] focus:outline-none"
                      required
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wide mb-1">Endereço / Bairro</label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                    <input
                      type="text"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="Ex: Setor Marista, Goiânia"
                      className="w-full rounded-lg border border-slate-300 pl-9 pr-3.5 py-2.5 text-sm text-[#0f291e] focus:ring-2 focus:ring-[#0f291e] focus:outline-none"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wide mb-1">Condomínio (Opcional)</label>
                  <input
                    type="text"
                    value={condo}
                    onChange={(e) => setCondo(e.target.value)}
                    placeholder="Ex: Alphaville Flamboyant"
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-[#0f291e] focus:ring-2 focus:ring-[#0f291e] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wide mb-1">Data Desejada</label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                    <input
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full rounded-lg border border-slate-300 pl-9 pr-3.5 py-2.5 text-sm text-[#0f291e] focus:ring-2 focus:ring-[#0f291e] focus:outline-none"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wide mb-1">Período</label>
                  <div className="relative">
                    <Clock className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                    <select
                      value={time}
                      onChange={(e) => setTime(e.target.value)}
                      className="w-full rounded-lg border border-slate-300 pl-9 pr-3.5 py-2.5 text-sm text-[#0f291e] focus:ring-2 focus:ring-[#0f291e] focus:outline-none"
                    >
                      <option value="Manhã (08:00 - 12:00)">Manhã (08:00 - 12:00)</option>
                      <option value="Tarde (13:00 - 18:00)">Tarde (13:00 - 18:00)</option>
                      <option value="Horário Comercial Exato">Horário Marcado Exato</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-3.5 px-6 rounded-lg bg-[#0f291e] hover:bg-[#163b2c] text-white font-semibold text-sm shadow-lg transition-all flex items-center justify-center gap-2"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#c5a880]" />
                  <span>Solicitar Agendamento via WhatsApp</span>
                </button>
                <p className="text-center text-[11px] text-slate-500 mt-2">
                  Atendimento seguro. Seus dados são utilizados exclusivamente para o contato técnico.
                </p>
              </div>
            </form>
          </div>
        ) : (
          <div className="text-center py-8 space-y-4">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h3 className="text-2xl font-bold text-[#0f291e]">Redirecionando para o WhatsApp</h3>
            <p className="text-sm text-slate-600 max-w-sm mx-auto">
              Sua solicitação foi formatada com sucesso. Nossa central abrirá o WhatsApp com os dados do seu agendamento em instantes.
            </p>
            <button
              onClick={() => {
                setSubmitted(false);
                onClose();
              }}
              className="px-6 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold rounded-lg transition-colors"
            >
              Fechar Janela
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
