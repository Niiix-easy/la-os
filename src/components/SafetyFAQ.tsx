import React, { useMemo, useState } from 'react';
import { ChevronDown, Search, MessageCircle, HelpCircle } from 'lucide-react';

type FAQCategory = 'all' | 'verification' | 'privacy' | 'calls' | 'payments';

interface FAQItem {
  id: string;
  category: Exclude<FAQCategory, 'all'>;
  categoryLabel: string;
  question: string;
  answer: string;
}

const FAQ_ITEMS: FAQItem[] = [
  {
    id: 'kyc-process',
    category: 'verification',
    categoryLabel: 'Verificação',
    question: 'Como funciona a verificação de identidade (KYC) dos profissionais?',
    answer:
      'Antes de aparecer no catálogo público, todo profissional passa por validação de documento oficial com foto, checagem biométrica facial (liveness check) e revisão de antecedentes por nossa equipe de compliance. Apenas perfis maiores de 18 anos e aprovados recebem ativação.'
  },
  {
    id: 'verified-badge-meaning',
    category: 'verification',
    categoryLabel: 'Verificação',
    question: 'Qual a diferença entre o selo Verificado, Equipe Interna Pro e Superhost?',
    answer:
      'O selo Verificado confirma que o profissional concluiu a checagem documental e biométrica (KYC). A Equipe Interna Pro indica profissionais vinculados diretamente ao padrão curatorial da plataforma. Já o selo Superhost destaca automaticamente quem mantém tempo médio de resposta inferior a 5 minutos.'
  },
  {
    id: 'lgpd-protection',
    category: 'privacy',
    categoryLabel: 'Privacidade & LGPD',
    question: 'Como o Laços protege meus dados pessoais conforme a LGPD?',
    answer:
      'Seguimos integralmente a Lei Geral de Proteção de Dados (Lei nº 13.709/2018), aplicando princípio de minimização de dados, criptografia em trânsito (TLS) e controle restrito de acesso interno. Nunca vendemos, alugamos ou compartilhamos suas informações pessoais com terceiros para fins publicitários.'
  },
  {
    id: 'data-rights',
    category: 'privacy',
    categoryLabel: 'Privacidade & LGPD',
    question: 'Posso solicitar exportação, correção ou exclusão definitiva dos meus dados?',
    answer:
      'Sim. Como titular de dados, você pode solicitar a qualquer momento a confirmação de tratamento, atualização cadastral, portabilidade ou exclusão da sua conta — preservando apenas os registros fiscais exigidos por lei — diretamente pelo nosso atendimento de moderação 24/7.'
  },
  {
    id: 'calls-recording',
    category: 'calls',
    categoryLabel: 'Chamadas & Chat',
    question: 'As chamadas de áudio e vídeo realizadas no Laços são gravadas?',
    answer:
      'Não. As salas seguras de áudio e vídeo operam com criptografia e emissão autenticada de tokens no servidor, com gravação desabilitada por padrão. No seu perfil fica registrado apenas o resumo administrativo da chamada (data, profissional e duração).'
  },
  {
    id: 'chat-privacy',
    category: 'calls',
    categoryLabel: 'Chamadas & Chat',
    question: 'Minhas conversas prévias e histórico ficam visíveis para outras pessoas?',
    answer:
      'Não. As conversas prévias antes da reserva e o histórico de interações do seu perfil são privados e acessíveis exclusivamente a você e ao profissional envolvido, protegidos pela moderação da plataforma para prevenir abusos ou compartilhamento indevido de dados de contato.'
  },
  {
    id: 'payment-security',
    category: 'payments',
    categoryLabel: 'Pagamentos',
    question: 'Como funcionam a segurança dos pagamentos, do Pix Automático e das gorjetas?',
    answer:
      'Todas as transações passam por gateway protegido com split automático, sem expor dados bancários ou chaves privadas entre cliente e profissional. No caso do Pix Automático, o mandato recorrente segue as regras do Banco Central e pode ser encerrado por você. Gorjetas opcionais são repassadas 100% ao profissional.'
  },
  {
    id: 'report-support',
    category: 'privacy',
    categoryLabel: 'Privacidade & LGPD',
    question: 'O que fazer em caso de dúvida, incidente ou conduta inadequada?',
    answer:
      'Nossa equipe de moderação humana está disponível 24 horas por dia pelo chat de suporte integrado. Todas as denúncias são tratadas com sigilo absoluto, análise prioritária e possibilidade de suspensão imediata da conta denunciada durante a apuração.'
  }
];

const CATEGORIES: { id: FAQCategory; label: string }[] = [
  { id: 'all', label: 'Todas' },
  { id: 'verification', label: 'Verificação' },
  { id: 'privacy', label: 'Privacidade & LGPD' },
  { id: 'calls', label: 'Chamadas & Chat' },
  { id: 'payments', label: 'Pagamentos' }
];

interface SafetyFAQProps {
  onOpenSupport: () => void;
}

export const SafetyFAQ: React.FC<SafetyFAQProps> = ({ onOpenSupport }) => {
  const [selectedCategory, setSelectedCategory] = useState<FAQCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return FAQ_ITEMS.filter((item) => {
      const matchesCat = selectedCategory === 'all' || item.category === selectedCategory;
      const matchesQuery =
        !q ||
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q) ||
        item.categoryLabel.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [selectedCategory, searchQuery]);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section className="pt-4 space-y-6" aria-labelledby="safety-faq-heading">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-t border-[#263B32]/10 dark:border-white/10 pt-8">
        <div>
          <span className="text-xs font-semibold text-[#A65B45] dark:text-[#E8BFA7] tracking-wide">
            Central de Transparência
          </span>
          <h2
            id="safety-faq-heading"
            className="text-2xl font-serif font-bold text-[#263B32] dark:text-white mt-1"
          >
            Perguntas Frequentes (FAQ)
          </h2>
          <p className="text-sm text-[#263B32]/70 dark:text-[#E8BFA7]/80 mt-1">
            Tire dúvidas rápidas sobre verificação de identidade, sigilo, chamadas seguras e LGPD.
          </p>
        </div>

        <div className="relative sm:w-64 shrink-0">
          <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Buscar dúvida..."
            aria-label="Buscar nas perguntas frequentes"
            className="w-full pl-9 pr-3 py-2 text-xs bg-white dark:bg-[#263B32] text-[#263B32] dark:text-white rounded-xl border border-[#263B32]/15 dark:border-white/15 focus:outline-none focus:border-[#A65B45]"
          />
        </div>
      </div>

      {/* Category Filter Segmented Control */}
      <div
        className="flex items-center gap-1 p-1 rounded-xl bg-white/80 dark:bg-[#263B32] border border-[#263B32]/10 dark:border-white/10 overflow-x-auto"
        role="tablist"
        aria-label="Categorias de perguntas frequentes"
      >
        {CATEGORIES.map((cat) => {
          const active = selectedCategory === cat.id;
          const count =
            cat.id === 'all'
              ? FAQ_ITEMS.length
              : FAQ_ITEMS.filter((i) => i.category === cat.id).length;
          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => {
                setSelectedCategory(cat.id);
                const firstInCat =
                  cat.id === 'all'
                    ? FAQ_ITEMS[0]
                    : FAQ_ITEMS.find((i) => i.category === cat.id);
                setOpenId(firstInCat ? firstInCat.id : null);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition whitespace-nowrap shrink-0 flex items-center gap-1.5 ${
                active
                  ? 'bg-[#A65B45] text-white shadow-xs'
                  : 'text-[#263B32]/75 dark:text-[#E8BFA7]/80 hover:text-[#263B32] dark:hover:text-white'
              }`}
            >
              <span>{cat.label}</span>
              <span
                className={`text-[10px] tabular-nums ${
                  active ? 'text-white/85' : 'text-gray-400'
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Accordion Items */}
      {filteredItems.length === 0 ? (
        <div className="bg-white dark:bg-[#263B32] p-8 rounded-2xl border border-[#263B32]/10 dark:border-white/10 text-center space-y-3">
          <HelpCircle className="w-6 h-6 text-[#A65B45] mx-auto opacity-80" />
          <p className="text-sm font-medium text-[#263B32] dark:text-white">
            Nenhuma pergunta encontrada para sua busca.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('all');
              setSearchQuery('');
            }}
            className="px-4 py-2 text-xs font-medium bg-[#A65B45] text-white rounded-lg hover:bg-[#A65B45]/90 transition"
          >
            Mostrar todas as perguntas
          </button>
        </div>
      ) : (
        <div className="bg-white dark:bg-[#263B32] rounded-2xl border border-[#263B32]/10 dark:border-white/10 divide-y divide-[#263B32]/10 dark:divide-white/10 overflow-hidden shadow-sm">
          {filteredItems.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const triggerId = `faq-trigger-${item.id}`;
            return (
              <div key={item.id} className="transition-colors">
                <button
                  id={triggerId}
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className="w-full px-5 sm:px-6 py-4 flex items-center justify-between gap-4 text-left hover:bg-[#F5EFE6]/55 dark:hover:bg-white/5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#A65B45]"
                >
                  <div className="min-w-0 space-y-0.5">
                    <span className="text-[11px] font-medium text-[#A65B45] dark:text-[#E8BFA7]">
                      {item.categoryLabel}
                    </span>
                    <h3 className="text-sm sm:text-base font-serif font-bold text-[#263B32] dark:text-white leading-snug">
                      {item.question}
                    </h3>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-[#263B32]/60 dark:text-[#E8BFA7]/70 shrink-0 transition-transform duration-200 ease-out motion-reduce:transition-none ${
                      isOpen ? 'rotate-180 text-[#A65B45] dark:text-[#E8BFA7]' : ''
                    }`}
                  />
                </button>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  className={`grid transition-[grid-template-rows,opacity] duration-250 ease-out motion-reduce:transition-none ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 sm:px-6 pb-5 pt-1 text-sm text-[#263B32]/80 dark:text-gray-200 leading-relaxed max-w-[70ch]">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Quiet Support CTA */}
      <div className="bg-white/70 dark:bg-[#263B32]/60 p-5 rounded-2xl border border-[#263B32]/10 dark:border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-sm font-serif font-bold text-[#263B32] dark:text-white">
            Ainda ficou com alguma dúvida sobre privacidade ou segurança?
          </h3>
          <p className="text-xs text-[#263B32]/70 dark:text-[#E8BFA7]/80 mt-0.5">
            Converse com nossa equipe de moderação humana disponível 24 horas por dia.
          </p>
        </div>
        <button
          type="button"
          onClick={onOpenSupport}
          className="px-4 py-2.5 bg-[#435B50] hover:bg-[#435B50]/90 text-white text-xs font-semibold rounded-xl transition flex items-center justify-center gap-2 whitespace-nowrap shrink-0 shadow-sm"
        >
          <MessageCircle className="w-4 h-4" />
          Falar com Suporte 24/7
        </button>
      </div>
    </section>
  );
};
