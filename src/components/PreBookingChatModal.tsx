import React, { useEffect, useRef, useState } from 'react';
import { Send, Clock, Calendar, MessageCircle, ShieldCheck } from 'lucide-react';
import { AnimatedModal } from './AnimatedModal';
import { VerifiedIdentitySeal } from './VerifiedIdentitySeal';

export interface ChatTargetProfessional {
  id: string;
  name: string;
  avatar: string;
  departmentLabel: string;
  hourlyRate: number;
  verified: boolean;
  internalStaff?: boolean;
  location: string;
  responseTime: string;
  services: string[];
}

interface ChatMessage {
  id: string;
  sender: 'client' | 'professional';
  text: string;
  time: string;
}

interface PreBookingChatModalProps {
  professional: ChatTargetProfessional | null;
  onClose: () => void;
  onProceedToBook: (prof: ChatTargetProfessional) => void;
  formatPrice: (brlAmount: number, decimals?: number) => string;
}

export const PreBookingChatModal: React.FC<PreBookingChatModalProps> = ({
  professional,
  onClose,
  onProceedToBook,
  formatPrice
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [awaitingReply, setAwaitingReply] = useState(false);
  const scrollEndRef = useRef<HTMLDivElement>(null);

  const cachedRef = useRef<ChatTargetProfessional | null>(professional);
  if (professional) cachedRef.current = professional;
  const activeProf = professional ?? cachedRef.current;

  useEffect(() => {
    if (!professional) return;
    let active = true;
    setLoading(true);
    setAwaitingReply(false);

    fetch(`/api/chats/${professional.id}`)
      .then((r) => r.json())
      .then((data) => {
        if (active && Array.isArray(data?.messages)) {
          setMessages(data.messages);
        }
      })
      .catch((err) => console.error('Erro ao carregar chat prévio:', err))
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [professional]);

  useEffect(() => {
    scrollEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, awaitingReply]);

  const sendMessageText = async (textToSend: string) => {
    if (!professional || !textToSend.trim()) return;
    const trimmed = textToSend.trim();
    setInput('');

    try {
      const res = await fetch(`/api/chats/${professional.id}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: trimmed })
      });
      const created = await res.json();
      if (res.ok) {
        setMessages((prev) => [...prev, created]);
        setAwaitingReply(true);

        setTimeout(() => {
          fetch(`/api/chats/${professional.id}`)
            .then((r) => r.json())
            .then((data) => {
              if (Array.isArray(data?.messages)) {
                setMessages(data.messages);
              }
            })
            .catch(() => {})
            .finally(() => setAwaitingReply(false));
        }, 900);
      }
    } catch (err) {
      console.error('Erro ao enviar mensagem prévia:', err);
      setAwaitingReply(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessageText(input);
  };

  const quickPrompts = activeProf
    ? [
        'Qual sua disponibilidade esta semana?',
        `Atende em ${activeProf.location}?`,
        'Podemos alinhar detalhes antes da reserva?'
      ]
    : [];

  return (
    <AnimatedModal
      isOpen={Boolean(professional)}
      onClose={onClose}
      maxWidthClass="max-w-lg"
      paddingClass="p-0"
      transitionPreset="chat"
    >
      {activeProf && (
        <div className="flex flex-col max-h-[85vh]">
          {/* Chat Header */}
          <div className="p-5 pr-12 border-b border-[#263B32]/10 dark:border-white/10 bg-[#F5EFE6]/70 dark:bg-[#1E2E27] rounded-t-3xl space-y-3">
            <div className="flex items-center gap-3.5">
              <img
                src={activeProf.avatar}
                alt={activeProf.name}
                className="w-12 h-12 rounded-2xl object-cover border border-[#A65B45]/40 shrink-0"
                referrerPolicy="no-referrer"
              />
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <h2 className="text-base font-serif font-bold text-[#263B32] dark:text-white truncate">
                    {activeProf.name}
                  </h2>
                  {activeProf.verified && (
                    <VerifiedIdentitySeal variant="compact" internalStaff={activeProf.internalStaff} />
                  )}
                </div>
                <div className="flex items-center gap-2 text-[11px] text-gray-500 dark:text-gray-400 mt-1">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3 text-[#A65B45] dark:text-[#E8BFA7]" />
                    {activeProf.responseTime}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-semibold text-[#263B32] dark:text-white tabular-nums">
                    {formatPrice(activeProf.hourlyRate)}/h
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1.5 text-[11px] text-[#435B50] dark:text-[#E8BFA7]/90">
              <ShieldCheck className="w-3.5 h-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
              <span>Chat prévio protegido pela moderação Laços antes de concluir sua reserva.</span>
            </div>
          </div>

          {/* Messages Stream */}
          <div className="flex-1 overflow-y-auto p-5 space-y-3 min-h-[240px] max-h-[360px] bg-white/50 dark:bg-[#15201B]">
            {loading ? (
              <div className="space-y-3">
                <div className="h-14 w-3/4 rounded-2xl bg-[#263B32]/8 dark:bg-white/10 skeleton-shimmer" />
                <div className="h-12 w-2/3 ml-auto rounded-2xl bg-[#A65B45]/15 skeleton-shimmer" />
              </div>
            ) : (
              messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col chat-bubble-enter ${
                    msg.sender === 'client' ? 'items-end' : 'items-start'
                  }`}
                >
                  <div
                    className={`max-w-[85%] px-3.5 py-2.5 rounded-2xl text-xs leading-relaxed shadow-xs ${
                      msg.sender === 'client'
                        ? 'bg-[#A65B45] text-white rounded-br-sm'
                        : 'bg-[#F5EFE6] dark:bg-[#263B32] text-[#263B32] dark:text-white border border-[#263B32]/10 dark:border-white/10 rounded-bl-sm'
                    }`}
                  >
                    <p>{msg.text}</p>
                    <span
                      className={`block text-[9px] mt-1 tabular-nums ${
                        msg.sender === 'client' ? 'text-white/75 text-right' : 'text-gray-400'
                      }`}
                    >
                      {msg.time}
                    </span>
                  </div>
                </div>
              ))
            )}

            {awaitingReply && (
              <div className="flex items-center gap-2 text-[11px] text-gray-500 dark:text-gray-400 px-1">
                <MessageCircle className="w-3.5 h-3.5 text-[#A65B45] dark:text-[#E8BFA7]" />
                <span>{activeProf.name} está digitando...</span>
              </div>
            )}
            <div ref={scrollEndRef} />
          </div>

          {/* Quick Starter Chips */}
          <div className="px-5 pt-2.5 pb-1 bg-white dark:bg-[#1E2E27] border-t border-gray-100 dark:border-white/10 flex items-center gap-1.5 overflow-x-auto">
            {quickPrompts.map((promptText, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => sendMessageText(promptText)}
                className="px-2.5 py-1 rounded-lg bg-[#F5EFE6] dark:bg-[#15201B] text-[#263B32] dark:text-[#E8BFA7] hover:bg-[#A65B45] hover:text-white text-[11px] font-medium whitespace-nowrap transition border border-[#263B32]/10 dark:border-white/10"
              >
                {promptText}
              </button>
            ))}
          </div>

          {/* Composer & Quick Reserve Footer */}
          <div className="p-4 bg-white dark:bg-[#1E2E27] rounded-b-3xl space-y-3">
            <form onSubmit={handleSubmit} className="flex items-center gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={`Escreva para ${activeProf.name}...`}
                maxLength={500}
                className="flex-1 px-3.5 py-2.5 text-xs bg-[#F5EFE6] dark:bg-[#15201B] text-[#263B32] dark:text-white rounded-xl border border-[#263B32]/15 dark:border-white/15 focus:outline-none focus:border-[#A65B45]"
              />
              <button
                type="submit"
                disabled={!input.trim()}
                className="p-2.5 bg-[#435B50] text-white rounded-xl hover:bg-[#435B50]/90 disabled:opacity-45 transition shrink-0"
                title="Enviar mensagem"
                aria-label="Enviar mensagem"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>

            <div className="flex items-center justify-between gap-3 pt-2 border-t border-gray-100 dark:border-white/10">
              <span className="text-[11px] text-gray-500 dark:text-gray-400">
                Tudo alinhado? Confirme seu horário agora.
              </span>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onProceedToBook(activeProf);
                }}
                className="px-4 py-2 bg-[#A65B45] text-white text-xs font-semibold rounded-xl hover:bg-[#A65B45]/90 transition shadow-sm flex items-center gap-1.5 whitespace-nowrap"
              >
                <Calendar className="w-3.5 h-3.5" />
                Reservar Agora
              </button>
            </div>
          </div>
        </div>
      )}
    </AnimatedModal>
  );
};
