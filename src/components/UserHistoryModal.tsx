import React, { useEffect, useState } from 'react';
import {
  Video,
  Phone,
  MessageCircle,
  Calendar,
  Clock,
  Search,
  ShieldCheck,
  ChevronDown,
  ChevronUp,
  User,
  Headphones,
  Download,
  FileText,
  CreditCard,
  Repeat,
  CheckCircle2,
  History
} from 'lucide-react';
import { AnimatedModal } from './AnimatedModal';
import { MemberTierSeal, MembershipTier } from './MemberTierSeal';
import {
  downloadPaymentReceiptPDF,
  downloadFullStatementPDF,
  TransactionReceiptItem,
  TransactionSummary
} from '../utils/pdfReceipts';

export interface InteractionHistoryItem {
  id: string;
  type: 'video_call' | 'audio_call' | 'pre_chat' | 'support_chat' | 'booking';
  title: string;
  professionalId?: string;
  professionalName: string;
  professionalAvatar?: string;
  departmentLabel: string;
  date: string;
  time: string;
  durationMinutes?: number;
  status: 'concluida' | 'em_andamento' | 'respondida' | 'confirmada' | 'cancelada';
  summary: string;
  notes?: string;
  roomName?: string;
  amount?: number;
  messagesCount?: number;
  createdAt: string;
}

interface InteractionSummary {
  totalInteractions: number;
  totalCalls: number;
  totalCallMinutes: number;
  totalChats: number;
  totalBookings: number;
}

interface UserHistoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: {
    name?: string;
    email?: string;
    role?: string;
    isVerified?: boolean;
    membershipTier?: MembershipTier;
  } | null;
  formatPrice: (brlAmount: number, decimals?: number) => string;
  onOpenChatWithProf: (profId: string) => void;
  onBookWithProf: (profId: string) => void;
  initialTab?: 'history' | 'transactions';
}

const TYPE_META: Record<
  InteractionHistoryItem['type'],
  { label: string; icon: React.ComponentType<{ className?: string }>; accentClass: string }
> = {
  video_call: {
    label: 'Videochamada',
    icon: Video,
    accentClass: 'bg-[#435B50]/12 dark:bg-[#435B50]/40 text-[#263B32] dark:text-[#E8BFA7]'
  },
  audio_call: {
    label: 'Chamada de áudio',
    icon: Phone,
    accentClass: 'bg-[#435B50]/12 dark:bg-[#435B50]/40 text-[#263B32] dark:text-[#E8BFA7]'
  },
  pre_chat: {
    label: 'Conversa prévia',
    icon: MessageCircle,
    accentClass: 'bg-[#A65B45]/12 dark:bg-[#A65B45]/25 text-[#A65B45] dark:text-[#E8BFA7]'
  },
  support_chat: {
    label: 'Suporte 24/7',
    icon: Headphones,
    accentClass: 'bg-amber-500/12 dark:bg-amber-500/20 text-amber-800 dark:text-amber-300'
  },
  booking: {
    label: 'Reserva',
    icon: Calendar,
    accentClass: 'bg-emerald-500/12 dark:bg-emerald-500/20 text-emerald-800 dark:text-emerald-300'
  }
};

const STATUS_LABELS: Record<InteractionHistoryItem['status'], string> = {
  concluida: 'Concluída',
  em_andamento: 'Em andamento',
  respondida: 'Respondida',
  confirmada: 'Confirmada',
  cancelada: 'Cancelada'
};

const formatCallDuration = (minutes?: number) => {
  if (!minutes || minutes <= 0) return '—';
  if (minutes < 60) return `${minutes} min`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m > 0 ? `${h}h ${m}min` : `${h}h`;
};

const PAYMENT_METHOD_LABEL: Record<TransactionReceiptItem['paymentMethod'], string> = {
  pix: 'PIX Instantâneo',
  pix_recorrente: 'Pix Automático',
  credit_card: 'Cartão de Crédito'
};

const TX_STATUS_META: Record<TransactionReceiptItem['status'], { label: string; className: string }> = {
  pago: {
    label: 'Pago',
    className: 'text-emerald-700 dark:text-emerald-400'
  },
  ativa: {
    label: 'Assinatura ativa',
    className: 'text-[#A65B45] dark:text-[#E8BFA7]'
  },
  estornado: {
    label: 'Estornado',
    className: 'text-red-700 dark:text-red-400'
  }
};

export const UserHistoryModal: React.FC<UserHistoryModalProps> = ({
  isOpen,
  onClose,
  currentUser,
  formatPrice,
  onOpenChatWithProf,
  onBookWithProf,
  initialTab = 'history'
}) => {
  const [activeProfileTab, setActiveProfileTab] = useState<'history' | 'transactions'>(initialTab);
  const [filterType, setFilterType] = useState<'all' | 'calls' | 'chats' | 'bookings'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [items, setItems] = useState<InteractionHistoryItem[]>([]);
  const [summary, setSummary] = useState<InteractionSummary>({
    totalInteractions: 0,
    totalCalls: 0,
    totalCallMinutes: 0,
    totalChats: 0,
    totalBookings: 0
  });
  const [loading, setLoading] = useState(false);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  // Transactions & PDF receipts state
  const [txFilterType, setTxFilterType] = useState<'all' | 'payment' | 'subscription' | 'refund'>('all');
  const [txSearchQuery, setTxSearchQuery] = useState('');
  const [txItems, setTxItems] = useState<TransactionReceiptItem[]>([]);
  const [txSummary, setTxSummary] = useState<TransactionSummary>({
    totalPaid: 0,
    totalTips: 0,
    settledCount: 0,
    subscriptionCount: 0,
    refundedAmount: 0
  });
  const [txLoading, setTxLoading] = useState(false);
  const [pdfFeedback, setPdfFeedback] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      setActiveProfileTab(initialTab);
      setPdfFeedback(null);
    }
  }, [isOpen, initialTab]);

  useEffect(() => {
    if (!isOpen || activeProfileTab !== 'history') return;
    let active = true;
    setLoading(true);
    const params = new URLSearchParams({ type: filterType });
    if (searchQuery.trim()) params.set('q', searchQuery.trim());

    fetch(`/api/interactions?${params.toString()}`)
      .then((r) => r.json())
      .then((data) => {
        if (!active) return;
        if (Array.isArray(data?.items)) setItems(data.items);
        if (data?.summary) setSummary(data.summary);
      })
      .catch((err) => console.error('Erro ao carregar histórico:', err))
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [isOpen, activeProfileTab, filterType, searchQuery]);

  useEffect(() => {
    if (!isOpen || activeProfileTab !== 'transactions') return;
    let active = true;
    setTxLoading(true);
    const params = new URLSearchParams({ type: txFilterType });
    if (txSearchQuery.trim()) params.set('q', txSearchQuery.trim());

    fetch(`/api/user/transactions?${params.toString()}`)
      .then((r) => r.json())
      .then((data) => {
        if (!active) return;
        if (Array.isArray(data?.items)) setTxItems(data.items);
        if (data?.summary) setTxSummary(data.summary);
      })
      .catch((err) => console.error('Erro ao carregar extrato de transações:', err))
      .finally(() => {
        if (active) setTxLoading(false);
      });

    return () => {
      active = false;
    };
  }, [isOpen, activeProfileTab, txFilterType, txSearchQuery]);

  const showPdfNotice = (message: string) => {
    setPdfFeedback(message);
    window.setTimeout(() => {
      setPdfFeedback((prev) => (prev === message ? null : prev));
    }, 3200);
  };

  const handleDownloadReceipt = (tx: TransactionReceiptItem) => {
    downloadPaymentReceiptPDF(tx, currentUser);
    showPdfNotice(`Recibo ${tx.receiptCode}.pdf baixado com sucesso.`);
  };

  const handleDownloadStatement = () => {
    if (txItems.length === 0) return;
    downloadFullStatementPDF(txItems, txSummary, currentUser);
    showPdfNotice('Extrato completo em PDF baixado com sucesso.');
  };

  const roleLabel =
    currentUser?.role === 'admin'
      ? 'Administrador Geral'
      : currentUser?.role?.startsWith('professional')
        ? 'Profissional Laços'
        : 'Cliente Verificado';

  return (
    <AnimatedModal
      isOpen={isOpen}
      onClose={onClose}
      maxWidthClass="max-w-3xl"
      paddingClass="p-0"
      transitionPreset="booking"
    >
      <div className="flex flex-col max-h-[88vh]">
        {/* Profile Header */}
        <div className="p-6 sm:p-7 pr-14 border-b border-[#263B32]/10 dark:border-white/10 bg-white/60 dark:bg-[#1E2E27] rounded-t-2xl space-y-5">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#263B32] dark:bg-[#A65B45] text-white flex items-center justify-center shrink-0">
              <User className="w-6 h-6" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#263B32] dark:text-white truncate">
                  {currentUser?.name || 'Mariana Ribeiro'}
                </h2>
                <MemberTierSeal tier={currentUser?.membershipTier || 'founding'} />
                <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700 dark:text-emerald-400 whitespace-nowrap">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  {roleLabel}
                </span>
              </div>
              <p className="text-xs text-[#263B32]/70 dark:text-[#E8BFA7]/80 mt-0.5 truncate">
                {currentUser?.email || 'mariana@example.com'} ·{' '}
                {activeProfileTab === 'history'
                  ? 'Histórico unificado de interações, chamadas e reservas'
                  : 'Extrato financeiro completo e comprovantes oficiais em PDF'}
              </p>
            </div>
          </div>

          {/* Top-level Profile Section Switcher */}
          <div
            className="flex items-center gap-1.5 p-1 rounded-xl bg-[#F5EFE6] dark:bg-[#15201B] border border-[#263B32]/10 dark:border-white/10 overflow-x-auto"
            role="tablist"
            aria-label="Seções do perfil do usuário"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeProfileTab === 'history'}
              onClick={() => setActiveProfileTab('history')}
              className={`flex-1 min-w-fit px-3.5 py-2 rounded-lg text-xs font-semibold transition flex items-center justify-center gap-2 whitespace-nowrap ${
                activeProfileTab === 'history'
                  ? 'bg-[#263B32] dark:bg-[#A65B45] text-white shadow-xs'
                  : 'text-[#263B32]/75 dark:text-[#E8BFA7]/80 hover:text-[#263B32] dark:hover:text-white'
              }`}
            >
              <History className="w-3.5 h-3.5 shrink-0" />
              <span>Histórico de Interações &amp; Chamadas</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeProfileTab === 'transactions'}
              onClick={() => setActiveProfileTab('transactions')}
              className={`flex-1 min-w-fit px-3.5 py-2 rounded-lg text-xs font-semibold transition flex items-center justify-center gap-2 whitespace-nowrap ${
                activeProfileTab === 'transactions'
                  ? 'bg-[#263B32] dark:bg-[#A65B45] text-white shadow-xs'
                  : 'text-[#263B32]/75 dark:text-[#E8BFA7]/80 hover:text-[#263B32] dark:hover:text-white'
              }`}
            >
              <FileText className="w-3.5 h-3.5 shrink-0" />
              <span>Extrato &amp; Recibos PDF</span>
            </button>
          </div>

          {activeProfileTab === 'history' ? (
            <>
              {/* Summary KPI Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 modal-content-stagger">
                <div className="bg-[#F5EFE6] dark:bg-[#15201B] px-3.5 py-2.5 rounded-xl border border-[#263B32]/10 dark:border-white/10">
                  <span className="text-[11px] text-[#263B32]/65 dark:text-[#E8BFA7]/70 block">Total</span>
                  <span className="text-lg font-bold text-[#263B32] dark:text-white tabular-nums">
                    {summary.totalInteractions}
                  </span>
                </div>
                <div className="bg-[#F5EFE6] dark:bg-[#15201B] px-3.5 py-2.5 rounded-xl border border-[#263B32]/10 dark:border-white/10">
                  <span className="text-[11px] text-[#263B32]/65 dark:text-[#E8BFA7]/70 block">Chamadas</span>
                  <span className="text-lg font-bold text-[#263B32] dark:text-white tabular-nums">
                    {summary.totalCalls}{' '}
                    <span className="text-[11px] font-medium text-[#263B32]/60 dark:text-[#E8BFA7]/65">
                      ({formatCallDuration(summary.totalCallMinutes)})
                    </span>
                  </span>
                </div>
                <div className="bg-[#F5EFE6] dark:bg-[#15201B] px-3.5 py-2.5 rounded-xl border border-[#263B32]/10 dark:border-white/10">
                  <span className="text-[11px] text-[#263B32]/65 dark:text-[#E8BFA7]/70 block">Conversas</span>
                  <span className="text-lg font-bold text-[#263B32] dark:text-white tabular-nums">
                    {summary.totalChats}
                  </span>
                </div>
                <div className="bg-[#F5EFE6] dark:bg-[#15201B] px-3.5 py-2.5 rounded-xl border border-[#263B32]/10 dark:border-white/10">
                  <span className="text-[11px] text-[#263B32]/65 dark:text-[#E8BFA7]/70 block">Reservas</span>
                  <span className="text-lg font-bold text-[#263B32] dark:text-white tabular-nums">
                    {summary.totalBookings}
                  </span>
                </div>
              </div>

              {/* Filter Tabs + Search */}
              <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
                <div
                  className="flex items-center gap-1 p-1 rounded-xl bg-[#F5EFE6] dark:bg-[#15201B] border border-[#263B32]/10 dark:border-white/10 overflow-x-auto"
                  role="tablist"
                  aria-label="Filtrar histórico de interações"
                >
                  {[
                    { id: 'all', label: 'Todas', count: summary.totalInteractions },
                    { id: 'calls', label: 'Chamadas', count: summary.totalCalls },
                    { id: 'chats', label: 'Conversas', count: summary.totalChats },
                    { id: 'bookings', label: 'Reservas', count: summary.totalBookings }
                  ].map((tab) => {
                    const active = filterType === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setFilterType(tab.id as typeof filterType)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium transition whitespace-nowrap shrink-0 flex items-center gap-1.5 ${
                          active
                            ? 'bg-[#A65B45] text-white shadow-xs'
                            : 'text-[#263B32]/75 dark:text-[#E8BFA7]/80 hover:text-[#263B32] dark:hover:text-white'
                        }`}
                      >
                        <span>{tab.label}</span>
                        <span className={`text-[10px] tabular-nums ${active ? 'text-white/85' : 'text-gray-400'}`}>
                          {tab.count}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="relative sm:w-56 shrink-0">
                  <Search className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Buscar profissional ou tema..."
                    className="w-full pl-8 pr-3 py-2 text-xs bg-[#F5EFE6] dark:bg-[#15201B] text-[#263B32] dark:text-white rounded-xl border border-[#263B32]/15 dark:border-white/15 focus:outline-none focus:border-[#A65B45]"
                  />
                </div>
              </div>
            </>
          ) : (
            <>
              {/* Transactions KPI Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 modal-content-stagger">
                <div className="bg-[#F5EFE6] dark:bg-[#15201B] px-3.5 py-2.5 rounded-xl border border-[#263B32]/10 dark:border-white/10">
                  <span className="text-[11px] text-[#263B32]/65 dark:text-[#E8BFA7]/70 block">Total Pago</span>
                  <span className="text-base sm:text-lg font-bold text-[#263B32] dark:text-white tabular-nums">
                    {formatPrice(txSummary.totalPaid)}
                  </span>
                </div>
                <div className="bg-[#F5EFE6] dark:bg-[#15201B] px-3.5 py-2.5 rounded-xl border border-[#263B32]/10 dark:border-white/10">
                  <span className="text-[11px] text-[#263B32]/65 dark:text-[#E8BFA7]/70 block">Gorjetas (100%)</span>
                  <span className="text-base sm:text-lg font-bold text-[#A65B45] dark:text-[#E8BFA7] tabular-nums">
                    {formatPrice(txSummary.totalTips)}
                  </span>
                </div>
                <div className="bg-[#F5EFE6] dark:bg-[#15201B] px-3.5 py-2.5 rounded-xl border border-[#263B32]/10 dark:border-white/10">
                  <span className="text-[11px] text-[#263B32]/65 dark:text-[#E8BFA7]/70 block">Recibos Pagos</span>
                  <span className="text-base sm:text-lg font-bold text-emerald-700 dark:text-emerald-400 tabular-nums">
                    {txSummary.settledCount}
                  </span>
                </div>
                <div className="bg-[#F5EFE6] dark:bg-[#15201B] px-3.5 py-2.5 rounded-xl border border-[#263B32]/10 dark:border-white/10">
                  <span className="text-[11px] text-[#263B32]/65 dark:text-[#E8BFA7]/70 block">Estornos</span>
                  <span className="text-base sm:text-lg font-bold text-[#263B32] dark:text-white tabular-nums">
                    {formatPrice(txSummary.refundedAmount)}
                  </span>
                </div>
              </div>

              {/* Filter Tabs + Search + Export Full Statement PDF */}
              <div className="flex flex-col gap-3">
                <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
                  <div
                    className="flex items-center gap-1 p-1 rounded-xl bg-[#F5EFE6] dark:bg-[#15201B] border border-[#263B32]/10 dark:border-white/10 overflow-x-auto"
                    role="tablist"
                    aria-label="Filtrar extrato de transações"
                  >
                    {[
                      { id: 'all', label: 'Todos' },
                      { id: 'payment', label: 'Pagamentos' },
                      { id: 'subscription', label: 'Assinaturas' },
                      { id: 'refund', label: 'Estornos' }
                    ].map((tab) => {
                      const active = txFilterType === tab.id;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => setTxFilterType(tab.id as typeof txFilterType)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-medium transition whitespace-nowrap shrink-0 ${
                            active
                              ? 'bg-[#A65B45] text-white shadow-xs'
                              : 'text-[#263B32]/75 dark:text-[#E8BFA7]/80 hover:text-[#263B32] dark:hover:text-white'
                          }`}
                        >
                          {tab.label}
                        </button>
                      );
                    })}
                  </div>

                  <div className="relative sm:w-56 shrink-0">
                    <Search className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={txSearchQuery}
                      onChange={(e) => setTxSearchQuery(e.target.value)}
                      placeholder="Buscar recibo ou serviço..."
                      className="w-full pl-8 pr-3 py-2 text-xs bg-[#F5EFE6] dark:bg-[#15201B] text-[#263B32] dark:text-white rounded-xl border border-[#263B32]/15 dark:border-white/15 focus:outline-none focus:border-[#A65B45]"
                    />
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="min-h-[20px]">
                    {pdfFeedback ? (
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-400">
                        <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                        {pdfFeedback}
                      </span>
                    ) : (
                      <span className="text-[11px] text-[#263B32]/65 dark:text-[#E8BFA7]/70 tabular-nums">
                        {txItems.length} lançamento(s) encontrado(s)
                      </span>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={handleDownloadStatement}
                    disabled={txItems.length === 0}
                    className="px-3.5 py-2 rounded-xl bg-[#A65B45] text-white hover:bg-[#A65B45]/90 disabled:opacity-45 disabled:cursor-not-allowed text-xs font-semibold transition flex items-center gap-2 whitespace-nowrap shadow-xs"
                  >
                    <Download className="w-3.5 h-3.5 shrink-0" />
                    Exportar Extrato Completo (PDF)
                  </button>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Main Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-7 space-y-3 bg-[#F5EFE6]/40 dark:bg-[#15201B]/60">
          {activeProfileTab === 'history' ? (
            loading ? (
            <div className="space-y-3">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="h-20 rounded-xl bg-white/80 dark:bg-white/5 skeleton-shimmer border border-[#263B32]/10 dark:border-white/10"
                />
              ))}
            </div>
          ) : items.length === 0 ? (
            <div className="py-12 text-center bg-white dark:bg-[#1E2E27] rounded-2xl border border-[#263B32]/10 dark:border-white/10">
              <p className="text-sm font-medium text-[#263B32] dark:text-white">
                Nenhuma interação encontrada para este filtro.
              </p>
              <button
                type="button"
                onClick={() => {
                  setFilterType('all');
                  setSearchQuery('');
                }}
                className="mt-3 px-4 py-2 text-xs font-medium bg-[#A65B45] text-white rounded-lg hover:bg-[#A65B45]/90 transition"
              >
                Limpar filtros
              </button>
            </div>
          ) : (
            items.map((item) => {
              const meta = TYPE_META[item.type];
              const Icon = meta.icon;
              const isExpanded = expandedId === item.id;
              return (
                <div
                  key={item.id}
                  className="bg-white dark:bg-[#1E2E27] rounded-xl border border-[#263B32]/10 dark:border-white/10 overflow-hidden transition hover:border-[#A65B45]/40"
                >
                  <button
                    type="button"
                    onClick={() => setExpandedId(isExpanded ? null : item.id)}
                    className="w-full p-4 flex items-center gap-3.5 text-left"
                    aria-expanded={isExpanded}
                  >
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${meta.accentClass}`}>
                      <Icon className="w-4 h-4" />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 text-[11px] text-[#263B32]/65 dark:text-[#E8BFA7]/70 flex-wrap">
                        <span className="font-semibold text-[#263B32]/85 dark:text-[#E8BFA7]">{meta.label}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{item.date} às {item.time}</span>
                        <span aria-hidden="true">·</span>
                        <span
                          className={`font-medium ${
                            item.status === 'em_andamento'
                              ? 'text-amber-700 dark:text-amber-400'
                              : item.status === 'cancelada'
                                ? 'text-red-700 dark:text-red-400'
                                : 'text-emerald-700 dark:text-emerald-400'
                          }`}
                        >
                          {STATUS_LABELS[item.status]}
                        </span>
                      </div>

                      <h3 className="text-sm font-serif font-bold text-[#263B32] dark:text-white mt-0.5 truncate">
                        {item.title}
                      </h3>
                      <p className="text-xs text-[#263B32]/70 dark:text-gray-300 truncate">
                        {item.professionalName} · {item.departmentLabel}
                      </p>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <div className="text-right hidden sm:block">
                        {(item.type === 'video_call' || item.type === 'audio_call') && (
                          <span className="text-xs font-semibold text-[#263B32] dark:text-white tabular-nums flex items-center justify-end gap-1">
                            <Clock className="w-3 h-3 text-[#A65B45]" />
                            {formatCallDuration(item.durationMinutes)}
                          </span>
                        )}
                        {item.messagesCount !== undefined && (
                          <span className="text-xs font-medium text-[#263B32]/70 dark:text-[#E8BFA7]/80 tabular-nums">
                            {item.messagesCount} msg
                          </span>
                        )}
                        {item.amount !== undefined && item.amount > 0 && (
                          <span className="text-[11px] text-gray-500 dark:text-gray-400 block tabular-nums">
                            {formatPrice(item.amount)}
                          </span>
                        )}
                      </div>
                      {isExpanded ? (
                        <ChevronUp className="w-4 h-4 text-gray-400" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-gray-400" />
                      )}
                    </div>
                  </button>

                  {isExpanded && (
                    <div className="px-4 pb-4 pt-3 border-t border-[#263B32]/10 dark:border-white/10 space-y-3 history-detail-enter">
                      <p className="text-xs text-[#263B32]/85 dark:text-gray-200 leading-relaxed">
                        {item.summary}
                      </p>
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-gray-500 dark:text-gray-400">
                        {item.roomName && <span className="tabular-nums">Sala: {item.roomName}</span>}
                        {item.durationMinutes !== undefined && (
                          <span className="tabular-nums">Duração: {formatCallDuration(item.durationMinutes)}</span>
                        )}
                        {item.messagesCount !== undefined && (
                          <span className="tabular-nums">Mensagens registradas: {item.messagesCount}</span>
                        )}
                        {item.notes && <span>{item.notes}</span>}
                      </div>

                      {item.professionalId && (
                        <div className="flex flex-wrap items-center gap-2 pt-1">
                          <button
                            type="button"
                            onClick={() => {
                              onClose();
                              onOpenChatWithProf(item.professionalId!);
                            }}
                            className="px-3 py-1.5 rounded-lg bg-[#435B50]/12 dark:bg-[#435B50]/40 text-[#263B32] dark:text-[#E8BFA7] hover:bg-[#435B50] hover:text-white text-xs font-medium transition flex items-center gap-1.5 whitespace-nowrap"
                          >
                            <MessageCircle className="w-3.5 h-3.5" />
                            Conversar novamente
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              onClose();
                              onBookWithProf(item.professionalId!);
                            }}
                            className="px-3 py-1.5 rounded-lg bg-[#A65B45] text-white hover:bg-[#A65B45]/90 text-xs font-medium transition flex items-center gap-1.5 whitespace-nowrap"
                          >
                            <Calendar className="w-3.5 h-3.5" />
                            Reservar novamente
                          </button>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })
          )
          ) : txLoading ? (
            <div className="space-y-3">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="h-24 rounded-xl bg-white/80 dark:bg-white/5 skeleton-shimmer border border-[#263B32]/10 dark:border-white/10"
                />
              ))}
            </div>
          ) : txItems.length === 0 ? (
            <div className="py-12 text-center bg-white dark:bg-[#1E2E27] rounded-2xl border border-[#263B32]/10 dark:border-white/10">
              <p className="text-sm font-medium text-[#263B32] dark:text-white">
                Nenhuma transação encontrada para este filtro.
              </p>
              <button
                type="button"
                onClick={() => {
                  setTxFilterType('all');
                  setTxSearchQuery('');
                }}
                className="mt-3 px-4 py-2 text-xs font-medium bg-[#A65B45] text-white rounded-lg hover:bg-[#A65B45]/90 transition"
              >
                Limpar filtros
              </button>
            </div>
          ) : (
            txItems.map((tx) => {
              const statusMeta = TX_STATUS_META[tx.status];
              const isSub = tx.type === 'subscription';
              const isRefund = tx.type === 'refund' || tx.status === 'estornado';
              return (
                <div
                  key={tx.id}
                  className="bg-white dark:bg-[#1E2E27] rounded-xl border border-[#263B32]/10 dark:border-white/10 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-[#A65B45]/40 transition"
                >
                  <div className="flex items-start gap-3.5 min-w-0 flex-1">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                        isRefund
                          ? 'bg-red-500/12 dark:bg-red-500/20 text-red-700 dark:text-red-300'
                          : isSub
                            ? 'bg-[#A65B45]/12 dark:bg-[#A65B45]/25 text-[#A65B45] dark:text-[#E8BFA7]'
                            : 'bg-emerald-500/12 dark:bg-emerald-500/20 text-emerald-800 dark:text-emerald-300'
                      }`}
                    >
                      {isSub ? (
                        <Repeat className="w-4 h-4" />
                      ) : isRefund ? (
                        <FileText className="w-4 h-4" />
                      ) : (
                        <CreditCard className="w-4 h-4" />
                      )}
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 text-[11px] text-[#263B32]/65 dark:text-[#E8BFA7]/70 flex-wrap">
                        <span className="font-semibold text-[#263B32] dark:text-white tabular-nums">
                          {tx.receiptCode}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">
                          {tx.date} às {tx.time}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className={`font-semibold ${statusMeta.className}`}>{statusMeta.label}</span>
                      </div>

                      <h3 className="text-sm font-serif font-bold text-[#263B32] dark:text-white mt-0.5 truncate">
                        {tx.serviceName}
                      </h3>
                      <p className="text-xs text-[#263B32]/70 dark:text-gray-300 truncate">
                        {tx.professionalName} · {PAYMENT_METHOD_LABEL[tx.paymentMethod]}
                      </p>
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5 mt-1 text-[11px] text-gray-500 dark:text-gray-400 tabular-nums">
                        <span>Base: {formatPrice(tx.baseAmount)}</span>
                        {tx.tipAmount > 0 && (
                          <span className="text-[#A65B45] dark:text-[#E8BFA7] font-medium">
                            + Gorjeta: {formatPrice(tx.tipAmount)} (100%)
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-[#263B32]/10 dark:border-white/10">
                    <span
                      className={`text-base font-bold tabular-nums ${
                        isRefund ? 'text-red-700 dark:text-red-400 line-through' : 'text-[#263B32] dark:text-white'
                      }`}
                    >
                      {formatPrice(tx.totalAmount)}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleDownloadReceipt(tx)}
                      className="px-3 py-1.5 rounded-lg bg-[#263B32]/8 dark:bg-white/10 text-[#263B32] dark:text-[#E8BFA7] hover:bg-[#A65B45] hover:text-white text-xs font-medium transition flex items-center gap-1.5 whitespace-nowrap"
                    >
                      <Download className="w-3.5 h-3.5 shrink-0" />
                      Recibo PDF
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-3.5 border-t border-[#263B32]/10 dark:border-white/10 bg-white/70 dark:bg-[#1E2E27] rounded-b-2xl flex items-center justify-between gap-3">
          <span className="text-[11px] text-gray-500 dark:text-gray-400">
            {activeProfileTab === 'history'
              ? 'Registro privado protegido conforme LGPD · Chamadas LiveKit não são gravadas.'
              : 'Comprovantes oficiais em PDF gerados localmente · Dados financeiros protegidos pela LGPD.'}
          </span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-medium bg-[#263B32]/10 dark:bg-white/10 text-[#263B32] dark:text-white hover:bg-[#263B32]/20 rounded-lg transition whitespace-nowrap shrink-0"
          >
            Fechar
          </button>
        </div>
      </div>
    </AnimatedModal>
  );
};
