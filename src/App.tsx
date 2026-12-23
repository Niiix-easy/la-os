/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import {
  Heart,
  Users,
  MessageSquare,
  Compass,
  Home,
  Calendar,
  Briefcase,
  Shield,
  Star,
  Search,
  CheckCircle,
  Lock,
  Phone,
  Video,
  AlertTriangle,
  Menu,
  X,
  SlidersHorizontal,
  DollarSign,
  Clock,
  MapPin,
  Check,
  UserCheck,
  Settings,
  HelpCircle,
  Download,
  WifiOff,
  User,
  LogOut,
  FileText,
  Activity,
  CreditCard,
  Mic,
  MicOff,
  VideoOff,
  Printer,
  Globe,
  Sun,
  Moon,
  Repeat,
  Send,
  MessageCircle,
  FileSpreadsheet,
  ChevronRight,
  TrendingUp,
  Calculator,
  Percent,
  BarChart3,
  Coins
} from 'lucide-react';
import confetti from 'canvas-confetti';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend
} from 'recharts';
import { PWAInstallButton } from './components/PWAInstallButton';
import { AnimatedModal } from './components/AnimatedModal';

type CurrencyCode = 'BRL' | 'USD' | 'EUR';

const CURRENCY_CONFIG: Record<CurrencyCode, { rate: number; symbol: string; label: string; flag: string; locale: string }> = {
  BRL: { rate: 1, symbol: 'R$', label: 'BRL', flag: '🇧🇷', locale: 'pt-BR' },
  USD: { rate: 5.75, symbol: 'US$', label: 'USD', flag: '🇺🇸', locale: 'en-US' },
  EUR: { rate: 6.15, symbol: '€', label: 'EUR', flag: '🇪🇺', locale: 'pt-BR' }
};

function useCachedModalValue<T>(value: T | null): T | null {
  const ref = React.useRef<T | null>(value);
  if (value !== null) {
    ref.current = value;
  }
  return value ?? ref.current;
}

interface Professional {
  id: string;
  userId: string;
  name: string;
  department: string;
  departmentLabel: string;
  avatar: string;
  rating: number;
  reviewCount: number;
  hourlyRate: number;
  bio: string;
  verified: boolean;
  internalStaff: boolean;
  location: string;
  languages: string[];
  services: string[];
  badge: string;
  responseTime: string;
}

interface Booking {
  id: string;
  clientId: string;
  clientName: string;
  professionalId: string;
  professionalName: string;
  serviceName: string;
  date: string;
  time: string;
  durationHours: number;
  totalAmount: number;
  recurrence?: string;
  status: string;
  hasReviewed?: boolean;
  createdAt: string;
}

export default function App() {
  const [currentTab, setCurrentTab] = useState<'home' | 'catalog' | 'favorites' | 'bookings' | 'safety' | 'call' | 'admin'>('home');
  const [professionals, setProfessionals] = useState<Professional[]>([]);
  const [departments, setDepartments] = useState<any[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [selectedDept, setSelectedDept] = useState('all');
  const [selectedLanguage, setSelectedLanguage] = useState('all');
  const [selectedIbgeCode, setSelectedIbgeCode] = useState('all');
  const [cities, setCities] = useState<any[]>([]);
  const [cityPickerOpen, setCityPickerOpen] = useState(false);
  const [citySearchQuery, setCitySearchQuery] = useState('');
  const [selectedRegionFilter, setSelectedRegionFilter] = useState('all');
  const [subscriptions, setSubscriptions] = useState<any[]>([]);
  const [selectedProfileDetails, setSelectedProfileDetails] = useState<any | null>(null);
  const [minPrice, setMinPrice] = useState<number>(0);
  const [maxPrice, setMaxPrice] = useState<number>(500);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);

  // Theme & Currency State
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [currency, setCurrency] = useState<CurrencyCode>('BRL');
  const [justFavoritedId, setJustFavoritedId] = useState<string | null>(null);
  const [gmvChartType, setGmvChartType] = useState<'area' | 'bar'>('area');
  const [gmvTimeframe, setGmvTimeframe] = useState<'6m' | '12m'>('12m');

  // Auth State
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [authModal, setAuthModal] = useState<'login' | 'register_client' | 'register_prof' | null>(null);
  const [authEmail, setAuthEmail] = useState('');
  const [authPassword, setAuthPassword] = useState('');
  const [authName, setAuthName] = useState('');
  const [authDept, setAuthDept] = useState('social');
  const [authRate, setAuthRate] = useState(150);

  // Booking Modal
  const [selectedProf, setSelectedProf] = useState<Professional | null>(null);
  const [bookingDate, setBookingDate] = useState('2026-12-28');
  const [bookingTime, setBookingTime] = useState('19:00');
  const [bookingHours, setBookingHours] = useState(2);
  const [bookingRecurrence, setBookingRecurrence] = useState('none');
  const [bookingError, setBookingError] = useState('');
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('pix');
  const [pixKeyInput, setPixKeyInput] = useState('');

  // Review Modal State
  const [reviewModalBooking, setReviewModalBooking] = useState<Booking | null>(null);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');

  // LiveKit Call State
  const [activeCallRoom, setActiveCallRoom] = useState<any>(null);
  const [isAudioMuted, setIsAudioMuted] = useState(false);
  const [isVideoMuted, setIsVideoMuted] = useState(false);
  const [callMessages, setCallMessages] = useState<any[]>([]);
  const [newMessage, setNewMessage] = useState('');

  // Floating Support Chat State
  const [supportOpen, setSupportOpen] = useState(false);
  const [supportMessages, setSupportMessages] = useState<any[]>([]);
  const [supportInput, setSupportInput] = useState('');

  // Admin Data
  const [adminStats, setAdminStats] = useState<any>(null);
  const [adminUsers, setAdminUsers] = useState<any[]>([]);
  const [adminLedger, setAdminLedger] = useState<any[]>([]);
  const [adminAudit, setAdminAudit] = useState<any[]>([]);

  // Financial Simulation State
  const [simMonthlyBookings, setSimMonthlyBookings] = useState(450);
  const [simAverageTicket, setSimAverageTicket] = useState(280);
  const [simCommissionRate, setSimCommissionRate] = useState(15);
  const [simRecurringPercentage, setSimRecurringPercentage] = useState(35);
  const [commissionSavedMsg, setCommissionSavedMsg] = useState('');

  // Mobile menu & Online Status
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isOnline, setIsOnline] = useState(typeof navigator !== 'undefined' ? navigator.onLine : true);

  const convertFromBRL = (brlAmount: number) => brlAmount / CURRENCY_CONFIG[currency].rate;

  const formatPrice = (brlAmount: number, decimals = 2) => {
    const cfg = CURRENCY_CONFIG[currency];
    const converted = brlAmount / cfg.rate;
    return `${cfg.symbol} ${converted.toLocaleString(cfg.locale, {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals
    })}`;
  };

  const formatCompactCurrency = (brlAmount: number) => {
    const cfg = CURRENCY_CONFIG[currency];
    const converted = brlAmount / cfg.rate;
    if (converted >= 1000) {
      return `${cfg.symbol} ${(converted / 1000).toFixed(0)}k`;
    }
    return `${cfg.symbol} ${Math.round(converted)}`;
  };

  const cachedReviewBooking = useCachedModalValue(reviewModalBooking);
  const cachedSelectedProf = useCachedModalValue(selectedProf);
  const cachedAuthModal = useCachedModalValue(authModal);
  const cachedProfileDetails = useCachedModalValue(selectedProfileDetails);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    // Request browser notification permissions for PWA / web push
    if (typeof window !== 'undefined' && 'Notification' in window) {
      if (Notification.permission === 'default') {
        Notification.requestPermission();
      }
    }

    fetchAllData();
    fetchSupportMessages();

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const sendBrowserNotification = (title: string, body: string) => {
    if (typeof window !== 'undefined' && 'Notification' in window && Notification.permission === 'granted') {
      try {
        new Notification(title, {
          body,
          icon: '/assets/aistudio/_cone_La_os__Abra_o_em_Cores_85c968ad.png'
        });
      } catch (err) {
        console.error('Push Notification error:', err);
      }
    }
  };

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
    if (!isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  const fetchAllData = async () => {
    try {
      setLoading(true);
      const [profRes, deptRes, bookRes, favRes, statsRes, usersRes, ledgerRes, auditRes, citiesRes, subsRes] = await Promise.all([
        fetch(`/api/professionals?department=${selectedDept}&language=${selectedLanguage}&ibgeCode=${selectedIbgeCode}`).then(r => r.json()),
        fetch('/api/departments').then(r => r.json()),
        fetch('/api/bookings').then(r => r.json()),
        fetch('/api/favorites').then(r => r.json()),
        fetch('/api/admin/stats').then(r => r.json()),
        fetch('/api/admin/users').then(r => r.json()),
        fetch('/api/admin/ledger').then(r => r.json()),
        fetch('/api/admin/audit-logs').then(r => r.json()),
        fetch('/api/cities').then(r => r.json()),
        fetch('/api/subscriptions').then(r => r.json()).catch(() => [])
      ]);
      setProfessionals(profRes);
      setDepartments(deptRes);
      setBookings(bookRes);
      setFavorites(favRes.map((p: Professional) => p.id));
      setAdminStats(statsRes);
      setAdminUsers(usersRes);
      setAdminLedger(ledgerRes);
      setAdminAudit(auditRes);
      setCities(citiesRes);
      setSubscriptions(subsRes || []);
    } catch (err) {
      console.error('Erro ao sincronizar com API:', err);
    } finally {
      setLoading(false);
    }
  };

  const fetchSupportMessages = async () => {
    try {
      const res = await fetch('/api/support/messages');
      const data = await res.json();
      setSupportMessages(data);
    } catch (err) {
      console.error(err);
    }
  };

  const sendSupportMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supportInput.trim()) return;
    try {
      const res = await fetch('/api/support/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: supportInput, sender: 'client' })
      });
      const data = await res.json();
      if (res.ok) {
        setSupportMessages(prev => [...prev, data]);
        setSupportInput('');
        sendBrowserNotification('Laços Suporte 24/7', 'Sua mensagem foi enviada ao moderador de plantão.');
        setTimeout(() => {
          fetchSupportMessages();
        }, 1200);
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchAllData();
  }, [selectedDept, selectedLanguage, selectedIbgeCode]);

  const toggleFavorite = async (profId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const originX = (rect.left + rect.width / 2) / window.innerWidth;
    const originY = (rect.top + rect.height / 2) / window.innerHeight;
    const willAdd = !favorites.includes(profId);

    try {
      const res = await fetch('/api/favorites/toggle', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ professionalId: profId })
      });
      const data = await res.json();
      if (res.ok) {
        setFavorites(data.favorites);
        if (data.status === 'added' || willAdd) {
          setJustFavoritedId(profId);
          setTimeout(() => {
            setJustFavoritedId((prev) => (prev === profId ? null : prev));
          }, 650);
          confetti({
            particleCount: 40,
            spread: 68,
            startVelocity: 24,
            scalar: 0.85,
            ticks: 90,
            origin: { x: originX, y: originY },
            colors: ['#A65B45', '#E8BFA7', '#435B50', '#F5EFE6', '#F59E0B'],
            disableForReducedMotion: true
          });
          confetti({
            particleCount: 16,
            spread: 110,
            startVelocity: 15,
            scalar: 0.65,
            ticks: 70,
            origin: { x: originX, y: originY },
            colors: ['#A65B45', '#E8BFA7', '#F43F5E'],
            disableForReducedMotion: true
          });
        }
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: authEmail, password: authPassword })
      });
      const data = await res.json();
      if (res.ok) {
        setCurrentUser(data.user);
        setAuthModal(null);
        alert(`Bem-vindo(a) de volta, ${data.user.name}!`);
      } else {
        alert(data.error || 'Erro ao autenticar.');
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleRegister = async (e: React.FormEvent, roleType: string) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: authName,
          email: authEmail,
          password: authPassword,
          role: roleType,
          department: authDept,
          hourlyRate: authRate
        })
      });
      const data = await res.json();
      if (res.ok) {
        alert('Cadastro realizado com sucesso! Faça login para continuar.');
        setAuthModal('login');
        fetchAllData();
      } else {
        alert(data.error || 'Erro no cadastro.');
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleCreateBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedProf) return;
    setBookingError('');

    try {
      await fetch('/api/payments/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          paymentMethod,
          amount: selectedProf.hourlyRate * bookingHours
        })
      });

      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          professionalId: selectedProf.id,
          serviceName: selectedProf.services[0] || 'Companhia Profissional',
          date: bookingDate,
          time: bookingTime,
          durationHours: bookingHours,
          recurrence: bookingRecurrence,
          paymentMethod,
          pixKey: pixKeyInput,
          clientId: currentUser?.id || 'usr-client1',
          clientName: currentUser?.name || 'Cliente Laços'
        })
      });

      const data = await res.json();
      if (res.ok) {
        setBookings([data, ...bookings]);
        setBookingSuccess(true);
        if (paymentMethod === 'pix_recorrente' || bookingRecurrence !== 'none') {
          sendBrowserNotification('Pix Automático Agendado!', `Sua assinatura recorrente com ${selectedProf.name} foi autorizada com sucesso via Pix Recorrente.`);
        } else {
          sendBrowserNotification('Reserva Confirmada!', `Sua companhia com ${selectedProf.name} foi agendada para ${bookingDate} às ${bookingTime}.`);
        }
        setTimeout(() => {
          setBookingSuccess(false);
          setSelectedProf(null);
          setCurrentTab('bookings');
          fetchAllData();
        }, 1500);
      } else {
        setBookingError(data.error || 'Conflito de horário detectado.');
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewModalBooking) return;
    try {
      const res = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          professionalId: reviewModalBooking.professionalId,
          bookingId: reviewModalBooking.id,
          rating: reviewRating,
          comment: reviewComment,
          clientName: currentUser?.name || reviewModalBooking.clientName
        })
      });
      if (res.ok) {
        alert('Avaliação enviada com sucesso! Obrigado pelo feedback.');
        setReviewModalBooking(null);
        setReviewComment('');
        setReviewRating(5);
        fetchAllData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const startLiveKitCall = async (booking: Booking) => {
    try {
      const res = await fetch('/api/livekit/token', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          roomName: `lacos-room-${booking.id}`,
          participantName: currentUser?.name || 'Participante Laços',
          bookingId: booking.id
        })
      });
      const data = await res.json();
      if (res.ok) {
        setActiveCallRoom(data);
        setCurrentTab('call');
        setCallMessages([
          { sender: 'Sistema', text: 'Sala segura conectada via LiveKit (Token emitido com segurança no backend). Sem gravação ativa.', time: new Date().toLocaleTimeString() }
        ]);
        sendBrowserNotification('Sala LiveKit Ativa', 'Sua chamada segura de áudio e vídeo foi iniciada.');
      }
    } catch (err) {
      console.error(err);
    }
  };

  const exportLedgerPDF = () => {
    const printWindow = window.open('', '_blank');
    if (!printWindow) return;
    const html = `
      <!DOCTYPE html>
      <html lang="pt-BR">
      <head>
        <meta charset="utf-8">
        <title>Laços - Relatório do Ledger Financeiro & Split</title>
        <style>
          body { font-family: Arial, sans-serif; padding: 40px; color: #263B32; }
          h1 { color: #A65B45; font-size: 24px; }
          table { width: 100%; border-collapse: collapse; margin-top: 20px; }
          th, td { border: 1px solid #ddd; padding: 10px; text-align: left; font-size: 12px; }
          th { background-color: #F5EFE6; }
          .footer { margin-top: 30px; font-size: 10px; color: #666; }
        </style>
      </head>
      <body>
        <h1>LAÇOS — Relatório Oficial do Ledger Financeiro</h1>
        <p>Data de Emissão: ${new Date().toLocaleString('pt-BR')} | Fuso: America/Sao_Paulo</p>
        <table>
          <thead>
            <tr>
              <th>ID Transação</th>
              <th>Tipo de Lançamento</th>
              <th>Valor (BRL)</th>
              <th>Gateway Transaction ID</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            ${adminLedger.map(l => `
              <tr>
                <td>${l.id}</td>
                <td>${l.entryType}</td>
                <td>R$ ${l.amount.toFixed(2)}</td>
                <td>${l.gatewayTransactionId}</td>
                <td>${l.status}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
        <div class="footer">Laços Brasil Ltda. · Documento gerado automaticamente pelo Painel Administrativo Enterprise.</div>
      </body>
      </html>
    `;
    printWindow.document.write(html);
    printWindow.document.close();
    printWindow.focus();
    setTimeout(() => {
      printWindow.print();
    }, 500);
  };

  const exportBookingsCSV = () => {
    const headers = [
      'ID Reserva',
      'Data',
      'Horario',
      'Cliente',
      'Profissional',
      'Servico',
      'Duracao (Horas)',
      'Valor Total (BRL)',
      'Comissao Plataforma (BRL)',
      'Repasse Profissional (BRL)',
      'Forma de Pagamento',
      'Recorrencia',
      'Status'
    ].join(';');

    const rate = adminStats?.commissionRate || 0.15;
    const rows = bookings.map(b => {
      const comm = (b.totalAmount * rate).toFixed(2);
      const payout = (b.totalAmount * (1 - rate)).toFixed(2);
      return [
        b.id,
        b.date,
        b.time,
        `"${b.clientName}"`,
        `"${b.professionalName}"`,
        `"${b.serviceName}"`,
        b.durationHours,
        `R$ ${b.totalAmount.toFixed(2)}`,
        `R$ ${comm}`,
        `R$ ${payout}`,
        (b as any).paymentMethod === 'pix_recorrente' ? 'Pix Recorrente (Pix Automático BCB)' : ((b as any).paymentMethod || 'PIX'),
        b.recurrence || 'none',
        b.status
      ].join(';');
    });

    const csvContent = '\uFEFF' + [headers, ...rows].join('\r\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `lacos_reservas_comissoes_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const filteredProfessionals = professionals.filter(p => {
    const matchesIbge = selectedIbgeCode === 'all' || (p as any).ibgeCode === selectedIbgeCode;
    const matchesPrice = p.hourlyRate >= minPrice && p.hourlyRate <= maxPrice;
    const matchesQuery = searchQuery === '' ||
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.bio.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.location.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesIbge && matchesPrice && matchesQuery;
  });

  const favoriteProfessionalsList = professionals.filter(p => favorites.includes(p.id));

  return (
    <div className="min-h-screen bg-[#F5EFE6] dark:bg-[#1A2621] text-[#263B32] dark:text-[#E8BFA7] flex flex-col font-sans transition-colors relative">
      {!isOnline && (
        <div className="bg-[#A65B45] text-white text-xs px-4 py-2 text-center flex items-center justify-center gap-2">
          <WifiOff className="w-4 h-4 animate-pulse" />
          Você está offline. Operando em modo de cache local.
        </div>
      )}

      {/* Top Bar Contract */}
      <header className="sticky top-0 z-40 bg-[#F5EFE6]/95 dark:bg-[#1A2621]/95 backdrop-blur-md border-b border-[#263B32]/10 dark:border-white/10 px-6 py-3.5 flex items-center justify-between gap-8 transition-colors">
        <button
          onClick={() => setCurrentTab('home')}
          className="text-xl font-bold tracking-tight text-[#263B32] dark:text-white whitespace-nowrap shrink-0 flex items-center gap-2.5 text-left group"
        >
          <img
            src="/assets/aistudio/_cone_La_os__Abra_o_em_Cores_85c968ad.png"
            alt="Laços Ícone"
            className="w-9 h-9 rounded-xl object-cover shadow-sm group-hover:scale-105 transition"
            referrerPolicy="no-referrer"
          />
          <div>
            <span className="font-serif tracking-wide text-lg">LAÇOS</span>
            <span className="block text-[9px] font-normal tracking-widest text-[#A65B45] dark:text-[#E8BFA7] uppercase">Ninguém precisa estar sozinho</span>
          </div>
        </button>

        <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#263B32]/80 dark:text-[#E8BFA7]/80">
          <button onClick={() => setCurrentTab('home')} className={`hover:text-[#A65B45] dark:hover:text-white transition whitespace-nowrap ${currentTab === 'home' ? 'text-[#A65B45] dark:text-white font-semibold' : ''}`}>
            Início
          </button>
          <button onClick={() => setCurrentTab('catalog')} className={`hover:text-[#A65B45] dark:hover:text-white transition whitespace-nowrap ${currentTab === 'catalog' ? 'text-[#A65B45] dark:text-white font-semibold' : ''}`}>
            Categorias & Catálogo
          </button>
          <button onClick={() => setCurrentTab('favorites')} className={`hover:text-[#A65B45] dark:hover:text-white transition whitespace-nowrap flex items-center gap-1 ${currentTab === 'favorites' ? 'text-[#A65B45] dark:text-white font-semibold' : ''}`}>
            <Heart className="w-3.5 h-3.5 fill-[#A65B45] text-[#A65B45]" /> Favoritos ({favorites.length})
          </button>
          <button onClick={() => setCurrentTab('bookings')} className={`hover:text-[#A65B45] dark:hover:text-white transition whitespace-nowrap ${currentTab === 'bookings' ? 'text-[#A65B45] dark:text-white font-semibold' : ''}`}>
            Minhas Reservas
          </button>
          <button onClick={() => setCurrentTab('safety')} className={`hover:text-[#A65B45] dark:hover:text-white transition whitespace-nowrap ${currentTab === 'safety' ? 'text-[#A65B45] dark:text-white font-semibold' : ''}`}>
            Segurança & LGPD
          </button>
          {currentUser?.role === 'admin' && (
            <button onClick={() => setCurrentTab('admin')} className={`hover:text-[#A65B45] dark:hover:text-white transition whitespace-nowrap flex items-center gap-1 text-[#A65B45] dark:text-white ${currentTab === 'admin' ? 'font-semibold' : ''}`}>
              <Shield className="w-3.5 h-3.5" /> Painel Admin
            </button>
          )}
        </nav>

        <div className="flex items-center gap-2.5 shrink-0">
          {/* Integrated International Currency Switcher */}
          <div
            className="flex items-center gap-1 bg-[#263B32]/8 dark:bg-white/10 p-1 rounded-xl border border-[#263B32]/10 dark:border-white/10"
            title="Conversor de Moeda para Clientes Internacionais"
          >
            <Coins className="w-3.5 h-3.5 text-[#A65B45] dark:text-[#E8BFA7] ml-1.5 hidden sm:block" />
            {(['BRL', 'USD', 'EUR'] as CurrencyCode[]).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setCurrency(code)}
                className={`px-2 py-1 rounded-lg text-[11px] font-semibold transition-all ${
                  currency === code
                    ? 'bg-[#A65B45] text-white shadow-xs'
                    : 'text-[#263B32]/75 dark:text-gray-300 hover:text-[#A65B45] dark:hover:text-white'
                }`}
              >
                <span className="hidden md:inline mr-1">{CURRENCY_CONFIG[code].flag}</span>
                {code}
              </button>
            ))}
          </div>

          <button
            onClick={toggleDarkMode}
            className="p-2 rounded-xl bg-[#263B32]/10 dark:bg-white/10 text-[#263B32] dark:text-white hover:bg-[#263B32]/20 dark:hover:bg-white/20 transition"
            title={isDarkMode ? 'Mudar para Modo Claro' : 'Mudar para Modo Escuro'}
          >
            {isDarkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-[#263B32]" />}
          </button>

          <PWAInstallButton />

          {currentUser ? (
            <div className="flex items-center gap-3">
              <span className="text-xs font-medium text-[#263B32] dark:text-white hidden sm:inline">Olá, {currentUser.name}</span>
              <button onClick={() => setCurrentUser(null)} className="p-2 text-[#A65B45] hover:bg-[#A65B45]/10 rounded-lg" title="Sair">
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <button onClick={() => setAuthModal('login')} className="px-3 py-2 text-xs font-medium text-[#263B32] dark:text-white hover:bg-[#263B32]/5 dark:hover:bg-white/10 rounded-lg whitespace-nowrap">
                Entrar
              </button>
              <button onClick={() => setAuthModal('register_client')} className="px-4 py-2 text-xs font-medium text-white bg-[#A65B45] rounded-lg hover:bg-[#A65B45]/90 transition whitespace-nowrap shadow-sm">
                Cadastrar
              </button>
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {currentTab === 'home' && (
          <div>
            <section className="px-6 lg:px-16 pt-8 pb-4 max-w-7xl mx-auto">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-[#263B32]/15 dark:border-white/10 bg-white dark:bg-[#263B32]">
                <img
                  src="/assets/aistudio/La_os__Conectando_Pessoas_e_Momentos_c1bc36a8.png"
                  alt="Banner Oficial Laços"
                  className="w-full h-auto object-cover max-h-[550px]"
                  referrerPolicy="no-referrer"
                />
              </div>
            </section>

            <section className="relative overflow-hidden px-6 lg:px-16 py-12 max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12">
              <div className="flex-1 space-y-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E8BFA7]/40 dark:bg-[#435B50]/40 text-[#263B32] dark:text-white text-xs font-medium">
                  <Heart className="w-3.5 h-3.5 text-[#A65B45]" />
                  <span>Rede Oficial de Companhia Humana · Maiores de 18 anos</span>
                </div>
                <h1 className="text-4xl lg:text-5xl font-serif font-bold text-[#263B32] dark:text-white tracking-tight leading-tight">
                  Ninguém precisa estar sozinho.
                </h1>
                <p className="text-base text-[#263B32]/80 dark:text-[#E8BFA7]/90 leading-relaxed max-w-xl">
                  Conecte-se com segurança a profissionais verificados para conversas estimulantes, companhia em eventos, passeios culturais e representação familiar com total sigilo.
                </p>
                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <button onClick={() => setCurrentTab('catalog')} className="px-6 py-3 bg-[#A65B45] text-white font-medium rounded-xl hover:bg-[#A65B45]/90 transition shadow-md flex items-center gap-2">
                    <Search className="w-4 h-4" /> Explorar as 6 Categorias
                  </button>
                  <button onClick={() => setAuthModal('register_prof')} className="px-6 py-3 bg-[#435B50]/10 dark:bg-white/10 text-[#435B50] dark:text-white font-medium rounded-xl hover:bg-[#435B50]/20 dark:hover:bg-white/20 transition flex items-center gap-2">
                    <UserCheck className="w-4 h-4" /> Seja Profissional Laços
                  </button>
                </div>
              </div>

              <div className="flex-1 w-full max-w-lg lg:max-w-none">
                <div className="relative rounded-2xl overflow-hidden shadow-xl border border-[#263B32]/10 dark:border-white/10 bg-[#E8BFA7]/30 dark:bg-[#263B32]/40 aspect-4/3">
                  <img
                    src="/assets/aistudio/La_os__Conex_es_que_Acolhem_9b4a2b07.png"
                    alt="Laços Conexões"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            </section>

            {/* 6 Categories Section */}
            <section className="bg-white/60 dark:bg-[#263B32]/50 py-16 px-6 lg:px-16 border-y border-[#263B32]/10 dark:border-white/10 transition-colors">
              <div className="max-w-7xl mx-auto">
                <div className="text-center max-w-2xl mx-auto mb-12">
                  <span className="text-xs font-semibold text-[#A65B45] dark:text-[#E8BFA7] uppercase tracking-wider">As 6 Categorias Oficiais</span>
                  <h2 className="text-3xl font-serif font-bold text-[#263B32] dark:text-white mt-1">Serviços especializados para cada momento da vida</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {[
                    { id: 'conversation', title: '01. Conversas por Áudio e Vídeo', desc: 'Trocas enriquecedoras, apoio amigável e escuta ativa com especialistas.', icon: MessageSquare, count: professionals.filter(p => p.department === 'conversation').length },
                    { id: 'social', title: '02. Companhia Social e Encontros', desc: 'Acompanhamento elegante para jantares, cinema, teatro e eventos culturais.', icon: Users, count: professionals.filter(p => p.department === 'social').length },
                    { id: 'friends', title: '03. Amigos para Passeios e Atividades', desc: 'Companhia para trilhas, museus, viagens curtas e prática de hobbies.', icon: Compass, count: professionals.filter(p => p.department === 'friends').length },
                    { id: 'family', title: '04. Representação Familiar por Adultos', desc: 'Adultos qualificados para atuar como figuras parentais em reuniões e almoços.', icon: Home, count: professionals.filter(p => p.department === 'family').length },
                    { id: 'events', title: '05. Convidados para Eventos', desc: 'Presença distinta para casamentos, festas, coquetéis e premiações.', icon: Calendar, count: professionals.filter(p => p.department === 'events').length },
                    { id: 'corporate', title: '06. Companhia Corporativa', desc: 'Networking, acompanhamento em feiras e recepção de clientes com elegância.', icon: Briefcase, count: professionals.filter(p => p.department === 'corporate').length }
                  ].map(cat => {
                    const IconComponent = cat.icon;
                    return (
                      <div
                        key={cat.id}
                        onClick={() => { setSelectedDept(cat.id); setCurrentTab('catalog'); }}
                        className="bg-[#F5EFE6] dark:bg-[#1A2621] p-6 rounded-2xl border border-[#263B32]/10 dark:border-white/10 hover:border-[#A65B45] transition cursor-pointer group shadow-sm hover:shadow-md"
                      >
                        <div className="w-12 h-12 rounded-xl bg-[#A65B45]/10 dark:bg-white/10 text-[#A65B45] dark:text-[#E8BFA7] flex items-center justify-center mb-4 group-hover:bg-[#A65B45] group-hover:text-white transition">
                          <IconComponent className="w-6 h-6" />
                        </div>
                        <h3 className="text-lg font-serif font-bold text-[#263B32] dark:text-white">{cat.title}</h3>
                        <p className="text-sm text-[#263B32]/70 dark:text-[#E8BFA7]/80 mt-2">{cat.desc}</p>
                        <div className="mt-4 pt-4 border-t border-[#263B32]/10 dark:border-white/10 flex items-center justify-between text-xs text-[#263B32]/60 dark:text-[#E8BFA7]/60">
                          <span>{cat.count} profissionais prontos</span>
                          <span className="text-[#A65B45] dark:text-[#E8BFA7] font-semibold group-hover:translate-x-1 transition">Ver catálogo →</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>
          </div>
        )}

        {currentTab === 'catalog' && (
          <div className="max-w-7xl mx-auto px-6 lg:px-16 py-12">
            <div className="mb-8">
              <h1 className="text-3xl font-serif font-bold text-[#263B32] dark:text-white">Catálogo e Serviços</h1>
              <p className="text-sm text-[#263B32]/70 dark:text-[#E8BFA7]/80 mt-1">Filtre por categoria oficial, idioma ou salve seus profissionais favoritos.</p>
            </div>

            <div className="flex flex-col lg:flex-row gap-4 items-center justify-between mb-8 bg-white dark:bg-[#263B32] p-4 rounded-2xl border border-[#263B32]/10 dark:border-white/10 shadow-sm transition-colors">
              <div className="relative w-full lg:w-80">
                <Search className="absolute left-3.5 top-3 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Pesquisar profissionais, cidades..."
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 text-sm bg-[#F5EFE6] dark:bg-[#1A2621] text-[#263B32] dark:text-white rounded-xl border border-transparent focus:border-[#A65B45] focus:outline-none"
                />
              </div>

              <div className="flex items-center gap-2 overflow-x-auto w-full lg:w-auto pb-2 lg:pb-0">
                <button
                  onClick={() => setSelectedDept('all')}
                  className={`px-3 py-1.5 text-xs font-medium rounded-lg whitespace-nowrap transition ${selectedDept === 'all' ? 'bg-[#A65B45] text-white' : 'bg-[#F5EFE6] dark:bg-[#1A2621] text-[#263B32] dark:text-[#E8BFA7]'}`}
                >
                  Todas as Categorias
                </button>
                {['conversation', 'social', 'friends', 'family', 'events', 'corporate'].map(dKey => (
                  <button
                    key={dKey}
                    onClick={() => setSelectedDept(dKey)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-lg whitespace-nowrap transition ${selectedDept === dKey ? 'bg-[#A65B45] text-white' : 'bg-[#F5EFE6] dark:bg-[#1A2621] text-[#263B32] dark:text-[#E8BFA7]'}`}
                  >
                    {dKey === 'conversation' ? 'Conversas' : dKey === 'social' ? 'Social' : dKey === 'friends' ? 'Amigos' : dKey === 'family' ? 'Família' : dKey === 'events' ? 'Eventos' : 'Corporativo'}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-3 w-full lg:w-auto justify-end flex-wrap">
                {selectedIbgeCode === 'all' ? (
                  <button
                    onClick={() => setCityPickerOpen(true)}
                    className="flex items-center gap-2 px-3.5 py-2 text-xs bg-[#F5EFE6] dark:bg-[#1A2621] text-[#263B32] dark:text-white rounded-xl border border-[#263B32]/20 dark:border-white/20 hover:border-[#A65B45] hover:bg-[#A65B45]/5 transition font-medium shadow-sm group"
                    title="Abrir Seletor Visual de Cidades & Regiões"
                  >
                    <MapPin className="w-4 h-4 text-[#A65B45] dark:text-[#E8BFA7] group-hover:scale-110 transition-transform" />
                    <span>Todas as Cidades (IBGE)</span>
                    <ChevronRight className="w-3.5 h-3.5 text-gray-400 group-hover:translate-x-0.5 transition-transform" />
                  </button>
                ) : (
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => setCityPickerOpen(true)}
                      className="flex items-center gap-2 px-3.5 py-2 text-xs bg-[#A65B45] text-white rounded-xl font-medium shadow-sm hover:bg-[#A65B45]/90 transition"
                      title="Alterar Localidade"
                    >
                      <MapPin className="w-3.5 h-3.5" />
                      <span>{cities.find(c => c.ibgeCode === selectedIbgeCode)?.name || 'Cidade'} · {cities.find(c => c.ibgeCode === selectedIbgeCode)?.state}</span>
                    </button>
                    <button
                      onClick={() => setSelectedIbgeCode('all')}
                      className="p-2 text-xs text-gray-500 hover:text-red-500 hover:bg-red-50 dark:hover:bg-white/10 rounded-lg transition"
                      title="Remover filtro de localidade"
                    >
                      ✕
                    </button>
                  </div>
                )}

                <div className="flex items-center gap-1.5">
                  <Globe className="w-4 h-4 text-[#A65B45] dark:text-[#E8BFA7]" />
                  <select
                    value={selectedLanguage}
                    onChange={e => setSelectedLanguage(e.target.value)}
                    className="px-3 py-2 text-xs bg-[#F5EFE6] dark:bg-[#1A2621] text-[#263B32] dark:text-white rounded-xl border border-[#263B32]/20 dark:border-white/20 font-medium focus:outline-none focus:border-[#A65B45]"
                  >
                    <option value="all">Todos os Idiomas</option>
                    <option value="Português">Português</option>
                    <option value="Inglês">Inglês</option>
                    <option value="Espanhol">Espanhol</option>
                    <option value="Francês">Francês</option>
                    <option value="Alemão">Alemão</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Secondary Filter: Faixa de Preço Mínima e Máxima (Orçamento) */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8 bg-white/70 dark:bg-[#263B32]/70 backdrop-blur-xs p-4 rounded-2xl border border-[#263B32]/10 dark:border-white/10 shadow-xs transition-colors">
              <div className="flex items-center gap-3 flex-wrap w-full sm:w-auto">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#A65B45] dark:text-[#E8BFA7]">
                  <DollarSign className="w-4 h-4" />
                  <span>Faixa de Preço por Hora:</span>
                </div>

                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1.5 bg-[#F5EFE6] dark:bg-[#1A2621] px-3 py-1.5 rounded-xl border border-[#263B32]/15 dark:border-white/15">
                    <span className="text-[11px] text-gray-400 font-medium">Mín R$</span>
                    <input
                      type="number"
                      min={0}
                      max={maxPrice}
                      step={10}
                      value={minPrice}
                      onChange={e => setMinPrice(Math.max(0, Number(e.target.value)))}
                      className="w-16 text-xs font-bold text-[#263B32] dark:text-white bg-transparent focus:outline-none"
                    />
                  </div>
                  <span className="text-gray-400 text-xs font-medium">até</span>
                  <div className="flex items-center gap-1.5 bg-[#F5EFE6] dark:bg-[#1A2621] px-3 py-1.5 rounded-xl border border-[#263B32]/15 dark:border-white/15">
                    <span className="text-[11px] text-gray-400 font-medium">Máx R$</span>
                    <input
                      type="number"
                      min={minPrice}
                      max={1000}
                      step={10}
                      value={maxPrice}
                      onChange={e => setMaxPrice(Math.max(minPrice, Number(e.target.value)))}
                      className="w-16 text-xs font-bold text-[#263B32] dark:text-white bg-transparent focus:outline-none"
                    />
                    <span className="text-[10px] text-gray-400">/h</span>
                  </div>
                </div>

                {/* Quick Budget Presets */}
                <div className="flex items-center gap-1.5 overflow-x-auto text-xs">
                  <button
                    onClick={() => { setMinPrice(0); setMaxPrice(120); }}
                    className={`px-3 py-1.5 rounded-xl transition font-medium text-[11px] ${minPrice === 0 && maxPrice === 120 ? 'bg-[#A65B45] text-white shadow-xs' : 'bg-[#F5EFE6] dark:bg-[#1A2621] text-gray-600 dark:text-gray-300 hover:text-[#A65B45]'}`}
                  >
                    Até R$ 120/h
                  </button>
                  <button
                    onClick={() => { setMinPrice(120); setMaxPrice(180); }}
                    className={`px-3 py-1.5 rounded-xl transition font-medium text-[11px] ${minPrice === 120 && maxPrice === 180 ? 'bg-[#A65B45] text-white shadow-xs' : 'bg-[#F5EFE6] dark:bg-[#1A2621] text-gray-600 dark:text-gray-300 hover:text-[#A65B45]'}`}
                  >
                    R$ 120 – R$ 180/h
                  </button>
                  <button
                    onClick={() => { setMinPrice(180); setMaxPrice(500); }}
                    className={`px-3 py-1.5 rounded-xl transition font-medium text-[11px] ${minPrice === 180 && maxPrice === 500 ? 'bg-[#A65B45] text-white shadow-xs' : 'bg-[#F5EFE6] dark:bg-[#1A2621] text-gray-600 dark:text-gray-300 hover:text-[#A65B45]'}`}
                  >
                    Acima de R$ 180/h
                  </button>
                </div>
              </div>

              {(minPrice > 0 || maxPrice < 500) && (
                <button
                  onClick={() => { setMinPrice(0); setMaxPrice(500); }}
                  className="text-xs text-[#A65B45] hover:underline font-semibold flex items-center gap-1 whitespace-nowrap self-end sm:self-auto"
                >
                  Resetar Orçamento
                </button>
              )}
            </div>

            {filteredProfessionals.length === 0 ? (
              <div className="text-center py-16 bg-white dark:bg-[#263B32] rounded-2xl border border-[#263B32]/10 dark:border-white/10">
                <p className="text-lg font-medium text-[#263B32] dark:text-white">Nenhum profissional encontrado para os filtros selecionados.</p>
                <button onClick={() => { setSelectedDept('all'); setSelectedLanguage('all'); setSelectedIbgeCode('all'); setMinPrice(0); setMaxPrice(500); setSearchQuery(''); }} className="mt-4 px-4 py-2 bg-[#A65B45] text-white text-xs font-medium rounded-lg">
                  Limpar Todos os Filtros
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredProfessionals.map(prof => {
                  const isFav = favorites.includes(prof.id);
                  return (
                    <div
                      key={prof.id}
                      className="group bg-white dark:bg-[#263B32] rounded-2xl overflow-hidden border border-[#263B32]/10 dark:border-white/10 shadow-sm hover:shadow-[0_22px_45px_-12px_rgba(166,91,69,0.22)] dark:hover:shadow-[0_22px_45px_-12px_rgba(0,0,0,0.7)] hover:border-[#A65B45]/50 hover:ring-2 hover:ring-[#A65B45]/15 transform hover:-translate-y-2.5 transition-all duration-300 ease-out flex flex-col relative"
                    >
                      <button
                        onClick={(e) => toggleFavorite(prof.id, e)}
                        className={`absolute top-3 right-3 z-10 p-2.5 rounded-full backdrop-blur-md shadow-md hover:scale-110 active:scale-95 transition-all ${isFav ? 'bg-[#A65B45] text-white shadow-[#A65B45]/30' : 'bg-white/85 dark:bg-black/65 text-gray-600 dark:text-gray-300 hover:text-[#A65B45]'}`}
                        title={isFav ? 'Remover dos favoritos' : 'Salvar nos favoritos'}
                      >
                        {justFavoritedId === prof.id && (
                          <span className="absolute inset-0 rounded-full border-2 border-[#A65B45] pointer-events-none heart-ring-burst" />
                        )}
                        <Heart className={`w-4 h-4 ${isFav ? 'fill-white' : ''} ${justFavoritedId === prof.id ? 'heart-pop-active' : ''}`} />
                      </button>

                      <div className="relative h-64 bg-gray-200 dark:bg-gray-800 overflow-hidden">
                        <img
                          src={prof.avatar}
                          alt={prof.name}
                          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-108 group-hover:brightness-[1.03]"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60 group-hover:opacity-30 transition-opacity duration-300 pointer-events-none" />
                        <div className="absolute top-3 left-3 bg-[#263B32]/85 backdrop-blur-md text-white text-xs px-2.5 py-1 rounded-full font-medium shadow-xs">
                          {prof.badge}
                        </div>
                        <div className="absolute bottom-3 right-3 bg-white/95 dark:bg-black/85 backdrop-blur-md text-[#263B32] dark:text-white text-xs px-2.5 py-1 rounded-full font-bold flex items-center gap-1 shadow-md">
                          <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                          <span>{prof.rating.toFixed(2)}</span>
                          <span className="text-gray-400 font-normal">({prof.reviewCount})</span>
                        </div>
                      </div>

                      <div className="p-6 flex-1 flex flex-col">
                        <h3 className="text-lg font-serif font-bold text-[#263B32] dark:text-white group-hover:text-[#A65B45] dark:group-hover:text-[#E8BFA7] transition-colors duration-200 flex items-center gap-1.5">
                          {prof.name}
                          {prof.verified && <span title="Verificado"><CheckCircle className="w-4 h-4 text-emerald-600 dark:text-emerald-400" /></span>}
                        </h3>
                        <p className="text-xs text-[#A65B45] dark:text-[#E8BFA7] font-medium mt-0.5">{prof.departmentLabel}</p>
                        <p className="text-sm text-[#263B32]/70 dark:text-[#E8BFA7]/80 mt-3 line-clamp-2">{prof.bio}</p>

                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {prof.languages.map((lang, idx) => (
                            <span key={idx} className="text-[10px] bg-[#E8BFA7]/30 dark:bg-white/10 text-[#263B32] dark:text-white px-2 py-0.5 rounded-md font-medium">
                              🌐 {lang}
                            </span>
                          ))}
                        </div>

                        <div className="mt-4 pt-4 border-t border-gray-100 dark:border-white/10 flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
                          <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" /> {prof.location}</span>
                          <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {prof.responseTime}</span>
                        </div>

                        <div className="mt-6 pt-4 border-t border-gray-100 dark:border-white/10 flex items-center justify-between">
                          <div>
                            <span className="text-xs text-gray-400 dark:text-gray-400 block">Tarifa horária</span>
                            <span className="text-base font-bold text-[#263B32] dark:text-white">{formatPrice(prof.hourlyRate)}</span>
                            {currency !== 'BRL' && (
                              <span className="block text-[10px] text-gray-400">≈ R$ {prof.hourlyRate},00</span>
                            )}
                          </div>
                          <div className="flex items-center gap-1.5">
                            <button
                              onClick={async () => {
                                const res = await fetch(`/api/professionals/${prof.id}`);
                                const data = await res.json();
                                setSelectedProfileDetails(data);
                              }}
                              className="px-3 py-2 bg-[#435B50]/10 dark:bg-white/10 text-[#435B50] dark:text-white text-xs font-medium rounded-lg hover:bg-[#435B50]/20 transition"
                            >
                              Estatísticas
                            </button>
                            <button
                              onClick={() => setSelectedProf(prof)}
                              className="px-4 py-2 bg-[#A65B45] text-white text-xs font-medium rounded-lg hover:bg-[#A65B45]/90 transition shadow-sm"
                            >
                              Reservar
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {currentTab === 'favorites' && (
          <div className="max-w-7xl mx-auto px-6 lg:px-16 py-12">
            <h1 className="text-3xl font-serif font-bold text-[#263B32] dark:text-white">Profissionais Favoritos</h1>
            <p className="text-sm text-[#263B32]/70 dark:text-[#E8BFA7]/80 mt-1">Sua lista dedicada de acompanhantes e especialistas salvos.</p>

            <div className="mt-8">
              {favoriteProfessionalsList.length === 0 ? (
                <div className="bg-white dark:bg-[#263B32] p-12 rounded-2xl text-center border border-[#263B32]/10 dark:border-white/10 space-y-4">
                  <Heart className="w-12 h-12 text-[#A65B45]/40 mx-auto" />
                  <p className="text-base font-medium text-[#263B32] dark:text-white">Você ainda não salvou nenhum profissional como favorito.</p>
                  <button onClick={() => setCurrentTab('catalog')} className="px-4 py-2 bg-[#A65B45] text-white text-xs font-medium rounded-lg">
                    Explorar Catálogo
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {favoriteProfessionalsList.map(prof => (
                    <div
                      key={prof.id}
                      className="group bg-white dark:bg-[#263B32] rounded-2xl overflow-hidden border border-[#263B32]/10 dark:border-white/10 shadow-sm hover:shadow-2xl hover:border-[#A65B45]/40 transform hover:-translate-y-2 transition-all duration-300 ease-out flex flex-col relative"
                    >
                      <button
                        onClick={(e) => toggleFavorite(prof.id, e)}
                        className="absolute top-3 right-3 z-10 p-2.5 rounded-full bg-[#A65B45] text-white backdrop-blur-md shadow-md hover:scale-105 transition"
                        title="Remover dos favoritos"
                      >
                        {justFavoritedId === prof.id && (
                          <span className="absolute inset-0 rounded-full border-2 border-[#A65B45] pointer-events-none heart-ring-burst" />
                        )}
                        <Heart className={`w-4 h-4 fill-white ${justFavoritedId === prof.id ? 'heart-pop-active' : ''}`} />
                      </button>

                      <div className="relative h-64 bg-gray-200 dark:bg-gray-800 overflow-hidden">
                        <img
                          src={prof.avatar}
                          alt={prof.name}
                          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute top-3 left-3 bg-[#263B32]/80 backdrop-blur-md text-white text-xs px-2.5 py-1 rounded-full font-medium">
                          {prof.badge}
                        </div>
                      </div>

                      <div className="p-6 flex-1 flex flex-col">
                        <h3 className="text-lg font-serif font-bold text-[#263B32] dark:text-white">{prof.name}</h3>
                        <p className="text-xs text-[#A65B45] dark:text-[#E8BFA7] font-medium mt-0.5">{prof.departmentLabel}</p>
                        <p className="text-sm text-[#263B32]/70 dark:text-[#E8BFA7]/80 mt-3 line-clamp-2">{prof.bio}</p>
                        <div className="mt-6 pt-4 border-t border-gray-100 dark:border-white/10 flex items-center justify-between">
                          <div>
                            <span className="text-lg font-bold text-[#263B32] dark:text-white">{formatPrice(prof.hourlyRate)}/h</span>
                            {currency !== 'BRL' && (
                              <span className="block text-[10px] text-gray-400">≈ R$ {prof.hourlyRate},00/h</span>
                            )}
                          </div>
                          <button
                            onClick={() => setSelectedProf(prof)}
                            className="px-4 py-2 bg-[#A65B45] text-white text-xs font-medium rounded-lg hover:bg-[#A65B45]/90 transition"
                          >
                            Reservar
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {currentTab === 'bookings' && (
          <div className="max-w-5xl mx-auto px-6 lg:px-16 py-12">
            <h1 className="text-3xl font-serif font-bold text-[#263B32] dark:text-white">Minhas Reservas & Avaliações</h1>
            <p className="text-sm text-[#263B32]/70 dark:text-[#E8BFA7]/80 mt-1">Acesse suas salas seguras LiveKit e envie avaliações após a conclusão.</p>

            <div className="mt-8 space-y-4">
              {bookings.length === 0 ? (
                <div className="bg-white dark:bg-[#263B32] p-8 rounded-2xl text-center border border-[#263B32]/10 dark:border-white/10">
                  <p className="text-gray-600 dark:text-gray-300">Nenhuma reserva realizada.</p>
                  <button onClick={() => setCurrentTab('catalog')} className="mt-4 px-4 py-2 bg-[#A65B45] text-white text-xs font-medium rounded-lg">
                    Explorar Catálogo
                  </button>
                </div>
              ) : (
                bookings.map(b => (
                  <div key={b.id} className="bg-white dark:bg-[#263B32] p-6 rounded-2xl border border-[#263B32]/10 dark:border-white/10 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4 transition-colors">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-900/60 text-emerald-800 dark:text-emerald-200 uppercase">
                          {b.status}
                        </span>
                        {b.recurrence && b.recurrence !== 'none' && (
                          <span className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-[#E8BFA7]/30 text-[#263B32] dark:text-white flex items-center gap-1">
                            <Repeat className="w-3 h-3" /> Recorrência: {b.recurrence === 'weekly' ? 'Semanal' : 'Mensal'}
                          </span>
                        )}
                        <span className="text-xs text-gray-400">ID: {b.id}</span>
                      </div>
                      <h3 className="text-lg font-serif font-bold text-[#263B32] dark:text-white mt-2">{b.serviceName}</h3>
                      <p className="text-sm text-[#263B32]/80 dark:text-gray-300">Profissional: <strong>{b.professionalName}</strong></p>
                      <div className="flex items-center gap-4 mt-2 text-xs text-gray-500 dark:text-gray-400">
                        <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> {b.date} às {b.time}</span>
                        <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {b.durationHours} hora(s)</span>
                      </div>
                    </div>

                    <div className="flex flex-col md:items-end gap-3 w-full md:w-auto pt-4 md:pt-0 border-t md:border-t-0 border-gray-100 dark:border-white/10">
                      <div>
                        <span className="text-xs text-gray-400 block md:text-right">Valor total</span>
                        <span className="text-xl font-bold text-[#263B32] dark:text-white">{formatPrice(b.totalAmount)}</span>
                        {currency !== 'BRL' && (
                          <span className="text-[10px] text-gray-400 block md:text-right">Base: R$ {b.totalAmount.toFixed(2)}</span>
                        )}
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => startLiveKitCall(b)}
                          className="px-4 py-2 bg-[#435B50] text-white text-xs font-medium rounded-lg hover:bg-[#435B50]/90 transition flex items-center gap-1.5 shadow-sm"
                        >
                          <Video className="w-4 h-4" /> Sala LiveKit
                        </button>
                        {b.hasReviewed ? (
                          <span className="px-3 py-2 bg-amber-50 dark:bg-amber-900/40 text-amber-800 dark:text-amber-200 text-xs font-medium rounded-lg flex items-center gap-1">
                            <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" /> Avaliado
                          </span>
                        ) : (
                          <button
                            onClick={() => setReviewModalBooking(b)}
                            className="px-4 py-2 bg-[#A65B45] text-white text-xs font-medium rounded-lg hover:bg-[#A65B45]/90 transition flex items-center gap-1.5 shadow-sm"
                          >
                            <Star className="w-4 h-4" /> Avaliar Serviço
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {currentTab === 'call' && activeCallRoom && (
          <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col h-[calc(100vh-100px)]">
            <div className="bg-[#263B32] text-white p-4 rounded-t-2xl flex items-center justify-between">
              <div>
                <h2 className="text-lg font-serif font-bold">Sala Segura Laços: {activeCallRoom.roomName}</h2>
                <p className="text-xs text-emerald-400">● Criptografado · Sem Gravação · Token emitido com segurança no backend</p>
              </div>
              <button onClick={() => setCurrentTab('bookings')} className="px-3 py-1.5 bg-[#A65B45] text-white text-xs font-medium rounded-lg">
                Sair da Sala
              </button>
            </div>

            <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 bg-gray-900 border-x border-b border-[#263B32]/10 rounded-b-2xl overflow-hidden">
              <div className="lg:col-span-2 relative flex items-center justify-center bg-black p-6">
                <div className="absolute inset-0 flex items-center justify-center opacity-40">
                  <Users className="w-32 h-32 text-gray-700" />
                </div>
                <div className="absolute bottom-6 left-6 bg-black/70 backdrop-blur-md px-4 py-2 rounded-xl text-white text-xs">
                  Participante: {activeCallRoom.participantName}
                </div>
                <div className="absolute bottom-6 flex items-center gap-4 bg-black/80 backdrop-blur-md px-6 py-3 rounded-2xl">
                  <button onClick={() => setIsAudioMuted(!isAudioMuted)} className={`p-3 rounded-full text-white ${isAudioMuted ? 'bg-red-600' : 'bg-gray-700 hover:bg-gray-600'}`}>
                    {isAudioMuted ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
                  </button>
                  <button onClick={() => setIsVideoMuted(!isVideoMuted)} className={`p-3 rounded-full text-white ${isVideoMuted ? 'bg-red-600' : 'bg-gray-700 hover:bg-gray-600'}`}>
                    {isVideoMuted ? <VideoOff className="w-5 h-5" /> : <Video className="w-5 h-5" />}
                  </button>
                  <button onClick={() => alert('Denúncia ou bloqueio acionado com sucesso.')} className="p-3 rounded-full bg-red-600 text-white hover:bg-red-700" title="Denunciar / Bloquear">
                    <AlertTriangle className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <div className="bg-white dark:bg-[#1A2621] flex flex-col border-l border-gray-200 dark:border-white/10 transition-colors">
                <div className="p-4 border-b border-gray-100 dark:border-white/10 font-bold text-sm text-[#263B32] dark:text-white">Chat da Sala Segura</div>
                <div className="flex-1 p-4 overflow-y-auto space-y-3">
                  {callMessages.map((m, idx) => (
                    <div key={idx} className="bg-[#F5EFE6] dark:bg-white/5 p-3 rounded-xl text-xs space-y-1">
                      <div className="flex justify-between font-bold text-[#A65B45] dark:text-[#E8BFA7]">
                        <span>{m.sender}</span>
                        <span className="text-gray-400 font-normal">{m.time}</span>
                      </div>
                      <p className="text-[#263B32] dark:text-gray-200">{m.text}</p>
                    </div>
                  ))}
                </div>
                <div className="p-4 border-t border-gray-100 dark:border-white/10 flex gap-2">
                  <input
                    type="text"
                    placeholder="Digite uma mensagem..."
                    value={newMessage}
                    onChange={e => setNewMessage(e.target.value)}
                    onKeyDown={e => {
                      if (e.key === 'Enter' && newMessage) {
                        setCallMessages([...callMessages, { sender: currentUser?.name || 'Você', text: newMessage, time: new Date().toLocaleTimeString() }]);
                        setNewMessage('');
                      }
                    }}
                    className="flex-1 px-3 py-2 bg-gray-100 dark:bg-white/10 text-[#263B32] dark:text-white rounded-lg text-xs focus:outline-none"
                  />
                  <button onClick={() => {
                    if (newMessage) {
                      setCallMessages([...callMessages, { sender: currentUser?.name || 'Você', text: newMessage, time: new Date().toLocaleTimeString() }]);
                      setNewMessage('');
                    }
                  }} className="px-4 py-2 bg-[#A65B45] text-white text-xs font-medium rounded-lg">
                    Enviar
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {currentTab === 'safety' && (
          <div className="max-w-4xl mx-auto px-6 lg:px-16 py-12 space-y-8">
            <div>
              <span className="text-xs font-semibold text-[#A65B45] uppercase tracking-wider">Governança & Conformidade</span>
              <h1 className="text-3xl font-serif font-bold text-[#263B32] dark:text-white mt-1">Segurança, Privacidade e LGPD</h1>
              <p className="text-sm text-[#263B32]/70 dark:text-[#E8BFA7]/80 mt-2">O Laços adota padrões rígidos de compliance, proteção de dados e verificação de identidade.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white dark:bg-[#263B32] p-6 rounded-2xl border border-[#263B32]/10 dark:border-white/10 shadow-sm space-y-3 transition-colors">
                <Shield className="w-6 h-6 text-[#A65B45]" />
                <h3 className="text-lg font-serif font-bold text-[#263B32] dark:text-white">Verificação de Identidade (KYC)</h3>
                <p className="text-sm text-[#263B32]/70 dark:text-[#E8BFA7]/80">Checagem documental completa de antecedentes e validação biométrica de profissionais antes da ativação.</p>
              </div>
              <div className="bg-white dark:bg-[#263B32] p-6 rounded-2xl border border-[#263B32]/10 dark:border-white/10 shadow-sm space-y-3 transition-colors">
                <Lock className="w-6 h-6 text-[#435B50]" />
                <h3 className="text-lg font-serif font-bold text-[#263B32] dark:text-white">Proteção de Dados (LGPD)</h3>
                <p className="text-sm text-[#263B32]/70 dark:text-[#E8BFA7]/80">Criptografia de ponta a ponta, sigilo absoluto e conformidade total com a Lei Geral de Proteção de Dados.</p>
              </div>
            </div>
          </div>
        )}

        {currentTab === 'admin' && (
          <div className="max-w-7xl mx-auto px-6 lg:px-16 py-12 space-y-8">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs font-semibold text-[#A65B45] uppercase tracking-wider">Painel Administrativo Enterprise</span>
                <h1 className="text-3xl font-serif font-bold text-[#263B32] dark:text-white mt-1">Gestão Completa do Laços</h1>
              </div>
              <div className="flex items-center gap-3 flex-wrap">
                <button
                  onClick={exportBookingsCSV}
                  className="px-4 py-2 bg-[#A65B45] text-white text-xs font-medium rounded-lg hover:bg-[#A65B45]/90 transition flex items-center gap-1.5 shadow-sm"
                  title="Exportar reservas e comissões em formato CSV"
                >
                  <FileSpreadsheet className="w-4 h-4" /> Exportar CSV (Reservas & Comissões)
                </button>
                <button
                  onClick={exportLedgerPDF}
                  className="px-4 py-2 bg-[#435B50] text-white text-xs font-medium rounded-lg hover:bg-[#435B50]/90 transition flex items-center gap-1.5 shadow-sm"
                >
                  <Printer className="w-4 h-4" /> Exportar Ledger (PDF)
                </button>
                <span className="text-xs bg-[#435B50]/10 text-[#435B50] dark:text-white px-3 py-1 rounded-full font-medium">MFA Ativo</span>
              </div>
            </div>

            {adminStats && (
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-white dark:bg-[#263B32] p-6 rounded-2xl border border-[#263B32]/10 dark:border-white/10 shadow-sm transition-colors">
                  <span className="text-xs text-gray-400">Total de Usuários</span>
                  <p className="text-2xl font-serif font-bold text-[#263B32] dark:text-white mt-1">{adminStats.totalUsers}</p>
                </div>
                <div className="bg-white dark:bg-[#263B32] p-6 rounded-2xl border border-[#263B32]/10 dark:border-white/10 shadow-sm transition-colors">
                  <span className="text-xs text-gray-400">Profissionais Ativos</span>
                  <p className="text-2xl font-serif font-bold text-[#263B32] dark:text-white mt-1">{adminStats.activeProfessionals}</p>
                </div>
                <div className="bg-white dark:bg-[#263B32] p-6 rounded-2xl border border-[#263B32]/10 dark:border-white/10 shadow-sm transition-colors">
                  <span className="text-xs text-gray-400">Reservas Mensais</span>
                  <p className="text-2xl font-serif font-bold text-[#263B32] dark:text-white mt-1">{adminStats.monthlyBookings}</p>
                </div>
                <div className="bg-white dark:bg-[#263B32] p-6 rounded-2xl border border-[#263B32]/10 dark:border-white/10 shadow-sm transition-colors">
                  <span className="text-xs text-gray-400">Volume Transacionado ({currency})</span>
                  <p className="text-2xl font-serif font-bold text-[#A65B45] mt-1">
                    {currency === 'BRL'
                      ? adminStats.totalRevenue
                      : formatPrice(Number(String(adminStats.totalRevenue).replace(/[^0-9,]/g, '').replace(',', '.')) || 126000)}
                  </p>
                </div>
              </div>
            )}

            {/* Interactive Monthly Revenue & GMV Growth Chart (Recharts) */}
            {(() => {
              const rate = simCommissionRate / 100;
              const liveBookingsTotal = bookings.reduce((acc, b) => acc + (b.totalAmount || 0), 0);
              const currentGmvBRL = Math.max(simMonthlyBookings * simAverageTicket, liveBookingsTotal + 124500);
              const baseTrajectory = [
                { month: 'Jan', factor: 0.44, bookingsCount: 185 },
                { month: 'Fev', factor: 0.49, bookingsCount: 210 },
                { month: 'Mar', factor: 0.56, bookingsCount: 245 },
                { month: 'Abr', factor: 0.61, bookingsCount: 270 },
                { month: 'Mai', factor: 0.68, bookingsCount: 305 },
                { month: 'Jun', factor: 0.72, bookingsCount: 325 },
                { month: 'Jul', factor: 0.77, bookingsCount: 350 },
                { month: 'Ago', factor: 0.83, bookingsCount: 378 },
                { month: 'Set', factor: 0.87, bookingsCount: 396 },
                { month: 'Out', factor: 0.91, bookingsCount: 418 },
                { month: 'Nov', factor: 0.96, bookingsCount: 438 },
                { month: 'Dez', factor: 1.0, bookingsCount: Math.max(simMonthlyBookings, bookings.length + 445) }
              ];
              const fullChartData = baseTrajectory.map((item) => {
                const gmvBRL = Math.round(currentGmvBRL * item.factor);
                const receitaBRL = Math.round(gmvBRL * rate);
                const repasseBRL = gmvBRL - receitaBRL;
                return {
                  month: item.month,
                  gmvBRL,
                  receitaBRL,
                  repasseBRL,
                  gmv: Number(convertFromBRL(gmvBRL).toFixed(2)),
                  receita: Number(convertFromBRL(receitaBRL).toFixed(2)),
                  repasse: Number(convertFromBRL(repasseBRL).toFixed(2)),
                  reservas: item.bookingsCount
                };
              });
              const chartData = gmvTimeframe === '6m' ? fullChartData.slice(6) : fullChartData;
              const prevMonth = fullChartData[fullChartData.length - 2];
              const currMonth = fullChartData[fullChartData.length - 1];
              const momGrowth = (((currMonth.gmvBRL - prevMonth.gmvBRL) / prevMonth.gmvBRL) * 100).toFixed(1);
              const annualGmvBRL = fullChartData.reduce((acc, m) => acc + m.gmvBRL, 0);
              const annualNetBRL = fullChartData.reduce((acc, m) => acc + m.receitaBRL, 0);

              return (
                <div className="bg-white dark:bg-[#263B32] rounded-2xl border border-[#263B32]/10 dark:border-white/10 p-6 sm:p-8 shadow-sm space-y-6 transition-colors">
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2 text-xs font-semibold text-[#A65B45] dark:text-[#E8BFA7] uppercase tracking-wider">
                        <TrendingUp className="w-4 h-4" />
                        <span>Analytics Financeiro & Evolução de GMV</span>
                      </div>
                      <h3 className="text-xl font-serif font-bold text-[#263B32] dark:text-white mt-1">
                        Crescimento Mensal de Receitas & Volume Transacionado ({currency})
                      </h3>
                      <p className="text-xs text-[#263B32]/70 dark:text-[#E8BFA7]/80 mt-1">
                        Acompanhe o desempenho histórico de GMV bruto, comissão retida ({simCommissionRate}%) e repasses aos profissionais.
                      </p>
                    </div>

                    <div className="flex items-center gap-2 flex-wrap">
                      <div className="flex items-center bg-[#F5EFE6] dark:bg-[#1A2621] p-1 rounded-xl border border-[#263B32]/10 dark:border-white/10">
                        <button
                          type="button"
                          onClick={() => setGmvTimeframe('6m')}
                          className={`px-3 py-1.5 text-xs font-medium rounded-lg transition ${gmvTimeframe === '6m' ? 'bg-[#A65B45] text-white shadow-xs' : 'text-gray-500 dark:text-gray-300'}`}
                        >
                          6 Meses
                        </button>
                        <button
                          type="button"
                          onClick={() => setGmvTimeframe('12m')}
                          className={`px-3 py-1.5 text-xs font-medium rounded-lg transition ${gmvTimeframe === '12m' ? 'bg-[#A65B45] text-white shadow-xs' : 'text-gray-500 dark:text-gray-300'}`}
                        >
                          12 Meses
                        </button>
                      </div>

                      <div className="flex items-center bg-[#F5EFE6] dark:bg-[#1A2621] p-1 rounded-xl border border-[#263B32]/10 dark:border-white/10">
                        <button
                          type="button"
                          onClick={() => setGmvChartType('area')}
                          className={`px-3 py-1.5 text-xs font-medium rounded-lg flex items-center gap-1 transition ${gmvChartType === 'area' ? 'bg-[#435B50] text-white shadow-xs' : 'text-gray-500 dark:text-gray-300'}`}
                        >
                          <TrendingUp className="w-3.5 h-3.5" /> Área
                        </button>
                        <button
                          type="button"
                          onClick={() => setGmvChartType('bar')}
                          className={`px-3 py-1.5 text-xs font-medium rounded-lg flex items-center gap-1 transition ${gmvChartType === 'bar' ? 'bg-[#435B50] text-white shadow-xs' : 'text-gray-500 dark:text-gray-300'}`}
                        >
                          <BarChart3 className="w-3.5 h-3.5" /> Barras
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Quick Highlight Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="bg-[#F5EFE6]/70 dark:bg-white/5 p-4 rounded-xl border border-[#263B32]/10 dark:border-white/10 flex items-center justify-between">
                      <div>
                        <span className="text-[10px] uppercase tracking-wider text-gray-500 dark:text-gray-400 block">GMV Acumulado (2026)</span>
                        <span className="text-lg font-serif font-bold text-[#263B32] dark:text-white">{formatPrice(annualGmvBRL, 0)}</span>
                      </div>
                      <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-300">
                        +{momGrowth}% MoM
                      </span>
                    </div>
                    <div className="bg-[#F5EFE6]/70 dark:bg-white/5 p-4 rounded-xl border border-[#263B32]/10 dark:border-white/10 flex items-center justify-between">
                      <div>
                        <span className="text-[10px] uppercase tracking-wider text-gray-500 dark:text-gray-400 block">Receita Líquida Laços (Ano)</span>
                        <span className="text-lg font-serif font-bold text-emerald-600 dark:text-emerald-400">{formatPrice(annualNetBRL, 0)}</span>
                      </div>
                      <span className="text-[11px] font-semibold text-[#A65B45] dark:text-[#E8BFA7]">
                        Take Rate {simCommissionRate}%
                      </span>
                    </div>
                    <div className="bg-[#F5EFE6]/70 dark:bg-white/5 p-4 rounded-xl border border-[#263B32]/10 dark:border-white/10 flex items-center justify-between">
                      <div>
                        <span className="text-[10px] uppercase tracking-wider text-gray-500 dark:text-gray-400 block">GMV Atual (Dezembro)</span>
                        <span className="text-lg font-serif font-bold text-[#A65B45]">{formatPrice(currMonth.gmvBRL, 0)}</span>
                      </div>
                      <span className="text-[11px] text-gray-500 dark:text-gray-400">
                        {currMonth.reservas} reservas
                      </span>
                    </div>
                  </div>

                  {/* Recharts Visualization */}
                  <div className="h-80 w-full pt-2">
                    <ResponsiveContainer width="100%" height="100%">
                      {gmvChartType === 'area' ? (
                        <AreaChart data={chartData} margin={{ top: 10, right: 16, left: 4, bottom: 0 }}>
                          <defs>
                            <linearGradient id="lacosGmvGrad" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#A65B45" stopOpacity={0.4} />
                              <stop offset="95%" stopColor="#A65B45" stopOpacity={0.02} />
                            </linearGradient>
                            <linearGradient id="lacosRepasseGrad" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#435B50" stopOpacity={0.32} />
                              <stop offset="95%" stopColor="#435B50" stopOpacity={0.02} />
                            </linearGradient>
                            <linearGradient id="lacosReceitaGrad" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#10B981" stopOpacity={0.45} />
                              <stop offset="95%" stopColor="#10B981" stopOpacity={0.05} />
                            </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" stroke={isDarkMode ? 'rgba(255,255,255,0.08)' : 'rgba(38,59,50,0.08)'} />
                          <XAxis
                            dataKey="month"
                            tick={{ fill: isDarkMode ? '#E8BFA7' : '#263B32', fontSize: 12 }}
                            axisLine={false}
                            tickLine={false}
                          />
                          <YAxis
                            tickFormatter={(val) => formatCompactCurrency(val * CURRENCY_CONFIG[currency].rate)}
                            tick={{ fill: isDarkMode ? '#9CA3AF' : '#6B7280', fontSize: 11 }}
                            axisLine={false}
                            tickLine={false}
                            width={68}
                          />
                          <Tooltip
                            content={({ active, payload, label }) => {
                              if (!active || !payload || !payload.length) return null;
                              const row = payload[0].payload;
                              return (
                                <div className="bg-[#F5EFE6] dark:bg-[#1A2621] p-3.5 rounded-xl shadow-xl border border-[#263B32]/15 dark:border-white/15 text-xs space-y-1.5">
                                  <div className="font-serif font-bold text-sm text-[#263B32] dark:text-white border-b border-[#263B32]/10 dark:border-white/10 pb-1 flex items-center justify-between gap-4">
                                    <span>{label} / 2026</span>
                                    <span className="text-[10px] font-sans text-gray-500">{row.reservas} reservas</span>
                                  </div>
                                  <div className="flex items-center justify-between gap-5">
                                    <span className="flex items-center gap-1.5 text-[#A65B45] font-medium">
                                      <span className="w-2 h-2 rounded-full bg-[#A65B45]" /> GMV Bruto:
                                    </span>
                                    <span className="font-bold text-[#263B32] dark:text-white">{formatPrice(row.gmvBRL, 0)}</span>
                                  </div>
                                  <div className="flex items-center justify-between gap-5">
                                    <span className="flex items-center gap-1.5 text-[#435B50] dark:text-[#E8BFA7] font-medium">
                                      <span className="w-2 h-2 rounded-full bg-[#435B50]" /> Repasse Profissionais:
                                    </span>
                                    <span className="font-semibold text-[#263B32] dark:text-white">{formatPrice(row.repasseBRL, 0)}</span>
                                  </div>
                                  <div className="flex items-center justify-between gap-5">
                                    <span className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 font-medium">
                                      <span className="w-2 h-2 rounded-full bg-emerald-500" /> Receita Laços:
                                    </span>
                                    <span className="font-bold text-emerald-600 dark:text-emerald-400">{formatPrice(row.receitaBRL, 0)}</span>
                                  </div>
                                </div>
                              );
                            }}
                          />
                          <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '12px' }} />
                          <Area
                            type="monotone"
                            dataKey="gmv"
                            name={`GMV Bruto (${currency})`}
                            stroke="#A65B45"
                            strokeWidth={2.5}
                            fillOpacity={1}
                            fill="url(#lacosGmvGrad)"
                          />
                          <Area
                            type="monotone"
                            dataKey="repasse"
                            name={`Repasse Profissionais (${currency})`}
                            stroke="#435B50"
                            strokeWidth={2}
                            fillOpacity={1}
                            fill="url(#lacosRepasseGrad)"
                          />
                          <Area
                            type="monotone"
                            dataKey="receita"
                            name={`Receita Laços (${currency})`}
                            stroke="#10B981"
                            strokeWidth={2.5}
                            fillOpacity={1}
                            fill="url(#lacosReceitaGrad)"
                          />
                        </AreaChart>
                      ) : (
                        <BarChart data={chartData} margin={{ top: 10, right: 16, left: 4, bottom: 0 }}>
                          <CartesianGrid strokeDasharray="3 3" stroke={isDarkMode ? 'rgba(255,255,255,0.08)' : 'rgba(38,59,50,0.08)'} />
                          <XAxis
                            dataKey="month"
                            tick={{ fill: isDarkMode ? '#E8BFA7' : '#263B32', fontSize: 12 }}
                            axisLine={false}
                            tickLine={false}
                          />
                          <YAxis
                            tickFormatter={(val) => formatCompactCurrency(val * CURRENCY_CONFIG[currency].rate)}
                            tick={{ fill: isDarkMode ? '#9CA3AF' : '#6B7280', fontSize: 11 }}
                            axisLine={false}
                            tickLine={false}
                            width={68}
                          />
                          <Tooltip
                            content={({ active, payload, label }) => {
                              if (!active || !payload || !payload.length) return null;
                              const row = payload[0].payload;
                              return (
                                <div className="bg-[#F5EFE6] dark:bg-[#1A2621] p-3.5 rounded-xl shadow-xl border border-[#263B32]/15 dark:border-white/15 text-xs space-y-1.5">
                                  <div className="font-serif font-bold text-sm text-[#263B32] dark:text-white border-b border-[#263B32]/10 dark:border-white/10 pb-1 flex items-center justify-between gap-4">
                                    <span>{label} / 2026</span>
                                    <span className="text-[10px] font-sans text-gray-500">{row.reservas} reservas</span>
                                  </div>
                                  <div className="flex items-center justify-between gap-5">
                                    <span className="text-[#A65B45] font-medium">GMV Bruto:</span>
                                    <span className="font-bold text-[#263B32] dark:text-white">{formatPrice(row.gmvBRL, 0)}</span>
                                  </div>
                                  <div className="flex items-center justify-between gap-5">
                                    <span className="text-[#435B50] dark:text-[#E8BFA7] font-medium">Repasse Profissionais:</span>
                                    <span className="font-semibold text-[#263B32] dark:text-white">{formatPrice(row.repasseBRL, 0)}</span>
                                  </div>
                                  <div className="flex items-center justify-between gap-5">
                                    <span className="text-emerald-600 dark:text-emerald-400 font-medium">Receita Laços:</span>
                                    <span className="font-bold text-emerald-600 dark:text-emerald-400">{formatPrice(row.receitaBRL, 0)}</span>
                                  </div>
                                </div>
                              );
                            }}
                          />
                          <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '12px' }} />
                          <Bar dataKey="gmv" name={`GMV Bruto (${currency})`} fill="#A65B45" radius={[6, 6, 0, 0]} />
                          <Bar dataKey="repasse" name={`Repasse Profissionais (${currency})`} fill="#435B50" radius={[6, 6, 0, 0]} />
                          <Bar dataKey="receita" name={`Receita Laços (${currency})`} fill="#10B981" radius={[6, 6, 0, 0]} />
                        </BarChart>
                      )}
                    </ResponsiveContainer>
                  </div>
                </div>
              );
            })()}

            {/* Interactive Financial Simulation Calculator */}
            <div className="bg-white dark:bg-[#263B32] rounded-2xl border border-[#263B32]/10 dark:border-white/10 p-6 sm:p-8 shadow-sm space-y-6 transition-colors">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#A65B45] dark:text-[#E8BFA7] uppercase tracking-wider">
                    <Calculator className="w-4 h-4" />
                    <span>Simulação & Modelagem de Negócios</span>
                  </div>
                  <h3 className="text-xl font-serif font-bold text-[#263B32] dark:text-white mt-1">
                    Calculadora de Projeção Financeira & Take Rate
                  </h3>
                  <p className="text-xs text-[#263B32]/70 dark:text-[#E8BFA7]/80 mt-1">
                    Projete receitas mensais e anuais ajustando o volume de reservas, ticket médio e taxa de comissão.
                  </p>
                </div>

                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-xs text-gray-400 font-medium">Cenários:</span>
                  <button
                    onClick={() => {
                      setSimMonthlyBookings(250);
                      setSimAverageTicket(220);
                      setSimCommissionRate(12);
                      setSimRecurringPercentage(25);
                    }}
                    className="px-2.5 py-1 text-xs rounded-lg bg-gray-100 dark:bg-white/10 hover:bg-[#A65B45]/15 text-[#263B32] dark:text-white transition"
                  >
                    Conservador
                  </button>
                  <button
                    onClick={() => {
                      setSimMonthlyBookings(450);
                      setSimAverageTicket(280);
                      setSimCommissionRate(15);
                      setSimRecurringPercentage(35);
                    }}
                    className="px-2.5 py-1 text-xs rounded-lg bg-[#A65B45]/15 text-[#A65B45] dark:text-[#E8BFA7] font-semibold transition"
                  >
                    Atual (15%)
                  </button>
                  <button
                    onClick={() => {
                      setSimMonthlyBookings(2500);
                      setSimAverageTicket(350);
                      setSimCommissionRate(18);
                      setSimRecurringPercentage(60);
                    }}
                    className="px-2.5 py-1 text-xs rounded-lg bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 font-semibold transition"
                  >
                    Escala Brasil
                  </button>
                </div>
              </div>

              {/* Sliders & Inputs Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 pt-2">
                {/* 1. Volume de Reservas */}
                <div className="bg-[#F5EFE6]/60 dark:bg-white/5 p-4 rounded-xl border border-[#263B32]/10 dark:border-white/10 space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-[#263B32] dark:text-white">Reservas / Mês</span>
                    <span className="font-bold text-[#A65B45] text-sm">{simMonthlyBookings}</span>
                  </div>
                  <input
                    type="range"
                    min="50"
                    max="5000"
                    step="25"
                    value={simMonthlyBookings}
                    onChange={e => setSimMonthlyBookings(Number(e.target.value))}
                    className="w-full accent-[#A65B45] cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-gray-400">
                    <span>50 res.</span>
                    <span>5.000 res.</span>
                  </div>
                </div>

                {/* 2. Ticket Médio */}
                <div className="bg-[#F5EFE6]/60 dark:bg-white/5 p-4 rounded-xl border border-[#263B32]/10 dark:border-white/10 space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-[#263B32] dark:text-white">Ticket Médio (BRL)</span>
                    <span className="font-bold text-[#A65B45] text-sm">R$ {simAverageTicket}</span>
                  </div>
                  <input
                    type="range"
                    min="80"
                    max="1000"
                    step="10"
                    value={simAverageTicket}
                    onChange={e => setSimAverageTicket(Number(e.target.value))}
                    className="w-full accent-[#A65B45] cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-gray-400">
                    <span>R$ 80</span>
                    <span>R$ 1.000</span>
                  </div>
                </div>

                {/* 3. Taxa de Comissão */}
                <div className="bg-[#F5EFE6]/60 dark:bg-white/5 p-4 rounded-xl border border-[#263B32]/10 dark:border-white/10 space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-[#263B32] dark:text-white">Comissão da Plataforma</span>
                    <span className="font-bold text-[#A65B45] text-sm">{simCommissionRate}%</span>
                  </div>
                  <input
                    type="range"
                    min="5"
                    max="30"
                    step="1"
                    value={simCommissionRate}
                    onChange={e => setSimCommissionRate(Number(e.target.value))}
                    className="w-full accent-[#A65B45] cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-gray-400">
                    <span>5%</span>
                    <span>30%</span>
                  </div>
                </div>

                {/* 4. Recorrência Pix Automático */}
                <div className="bg-[#F5EFE6]/60 dark:bg-white/5 p-4 rounded-xl border border-[#263B32]/10 dark:border-white/10 space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-[#263B32] dark:text-white">Adesão Pix Recorrente</span>
                    <span className="font-bold text-emerald-600 text-sm">{simRecurringPercentage}%</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="90"
                    step="5"
                    value={simRecurringPercentage}
                    onChange={e => setSimRecurringPercentage(Number(e.target.value))}
                    className="w-full accent-emerald-600 cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-gray-400">
                    <span>0%</span>
                    <span>90%</span>
                  </div>
                </div>
              </div>

              {/* Calculated Outputs Cards */}
              {(() => {
                const gmvMensal = simMonthlyBookings * simAverageTicket;
                const receitaMensal = gmvMensal * (simCommissionRate / 100);
                const repasseProfissionais = gmvMensal - receitaMensal;
                const gmvAnual = gmvMensal * 12;
                const receitaAnual = receitaMensal * 12;
                const recorrenteMensal = Math.round(simMonthlyBookings * (simRecurringPercentage / 100));

                return (
                  <div className="space-y-4 pt-2">
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                      <div className="bg-white dark:bg-white/5 p-4 rounded-xl border border-[#263B32]/10 dark:border-white/10">
                        <span className="text-[10px] uppercase tracking-wider text-gray-400 block">GMV Mensal (Transacionado)</span>
                        <p className="text-xl font-serif font-bold text-[#263B32] dark:text-white mt-1">
                          R$ {gmvMensal.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </p>
                        <span className="text-[10px] text-gray-400">Anual: R$ {(gmvAnual / 1000000).toFixed(2)}M</span>
                      </div>

                      <div className="bg-white dark:bg-white/5 p-4 rounded-xl border border-emerald-300 dark:border-emerald-800 bg-emerald-50/50 dark:bg-emerald-950/20">
                        <span className="text-[10px] uppercase tracking-wider text-emerald-800 dark:text-emerald-300 font-semibold block">
                          Receita Laços ({simCommissionRate}% Take Rate)
                        </span>
                        <p className="text-xl font-serif font-bold text-emerald-600 dark:text-emerald-400 mt-1">
                          R$ {receitaMensal.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </p>
                        <span className="text-[10px] text-emerald-700 dark:text-emerald-300">
                          R$ {receitaAnual.toLocaleString('pt-BR', { minimumFractionDigits: 0 })} / ano
                        </span>
                      </div>

                      <div className="bg-white dark:bg-white/5 p-4 rounded-xl border border-[#263B32]/10 dark:border-white/10">
                        <span className="text-[10px] uppercase tracking-wider text-gray-400 block">
                          Repasse aos Profissionais ({100 - simCommissionRate}%)
                        </span>
                        <p className="text-xl font-serif font-bold text-[#A65B45] mt-1">
                          R$ {repasseProfissionais.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </p>
                        <span className="text-[10px] text-gray-400">Economia real distribuída</span>
                      </div>

                      <div className="bg-white dark:bg-white/5 p-4 rounded-xl border border-[#263B32]/10 dark:border-white/10">
                        <span className="text-[10px] uppercase tracking-wider text-gray-400 block">Receita Recorrente (MRR)</span>
                        <p className="text-xl font-serif font-bold text-[#263B32] dark:text-white mt-1">
                          {recorrenteMensal} clientes
                        </p>
                        <span className="text-[10px] text-emerald-600 font-medium flex items-center gap-1">
                          <Repeat className="w-3 h-3" /> Pix Automático Ativo
                        </span>
                      </div>
                    </div>

                    {/* Split Distribution Bar */}
                    <div className="bg-[#F5EFE6]/50 dark:bg-white/5 p-4 rounded-xl border border-[#263B32]/10 dark:border-white/10 space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-gray-600 dark:text-gray-300">
                          Distribuição do Split: {100 - simCommissionRate}% Profissionais · {simCommissionRate}% Plataforma Laços
                        </span>
                        <span className="font-mono text-[11px] text-[#A65B45]">
                          Relação {100 - simCommissionRate}:{simCommissionRate}
                        </span>
                      </div>
                      <div className="w-full h-3 rounded-full bg-gray-200 dark:bg-gray-700 overflow-hidden flex">
                        <div
                          style={{ width: `${100 - simCommissionRate}%` }}
                          className="bg-[#435B50] h-full transition-all duration-300"
                          title={`Repasse Profissionais: ${100 - simCommissionRate}%`}
                        />
                        <div
                          style={{ width: `${simCommissionRate}%` }}
                          className="bg-[#A65B45] h-full transition-all duration-300"
                          title={`Comissão Laços: ${simCommissionRate}%`}
                        />
                      </div>
                      <div className="flex items-center justify-between text-[10px] text-gray-500">
                        <span className="flex items-center gap-1">
                          <span className="w-2.5 h-2.5 rounded-sm bg-[#435B50] inline-block" /> Repasse Profissionais
                        </span>
                        <span className="flex items-center gap-1">
                          <span className="w-2.5 h-2.5 rounded-sm bg-[#A65B45] inline-block" /> Comissão Laços
                        </span>
                      </div>
                    </div>

                    {/* Action to update platform live commission */}
                    <div className="flex items-center justify-between pt-2 flex-wrap gap-3">
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        Deseja aplicar a taxa simulada de <strong>{simCommissionRate}%</strong> para novas reservas no sistema?
                      </p>
                      <div className="flex items-center gap-3">
                        {commissionSavedMsg && (
                          <span className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-1 animate-in fade-in">
                            <Check className="w-3.5 h-3.5" /> {commissionSavedMsg}
                          </span>
                        )}
                        <button
                          onClick={async () => {
                            try {
                              const res = await fetch('/api/admin/commission', {
                                method: 'POST',
                                headers: { 'Content-Type': 'application/json' },
                                body: JSON.stringify({ rate: simCommissionRate / 100 })
                              });
                              if (res.ok) {
                                setCommissionSavedMsg(`Taxa de ${simCommissionRate}% aplicada à plataforma!`);
                                fetchAllData();
                                setTimeout(() => setCommissionSavedMsg(''), 4000);
                              }
                            } catch (err) {
                              console.error(err);
                            }
                          }}
                          className="px-4 py-2 bg-[#A65B45] text-white text-xs font-medium rounded-lg hover:bg-[#A65B45]/90 transition shadow-sm"
                        >
                          Aplicar Taxa de {simCommissionRate}% na Plataforma
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })()}
            </div>

            {/* Users Management Section */}
            <div className="bg-white dark:bg-[#263B32] rounded-2xl border border-[#263B32]/10 dark:border-white/10 p-6 shadow-sm space-y-4 transition-colors">
              <h3 className="text-lg font-serif font-bold text-[#263B32] dark:text-white">Gestão de Usuários da Plataforma</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-gray-100 dark:border-white/10 text-gray-400 font-medium">
                      <th className="pb-3">Nome</th>
                      <th className="pb-3">E-mail</th>
                      <th className="pb-3">Papel (Role)</th>
                      <th className="pb-3">Verificado</th>
                      <th className="pb-3">Data de Cadastro</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 dark:divide-white/10">
                    {adminUsers.map(u => (
                      <tr key={u.id} className="hover:bg-gray-50 dark:hover:bg-white/5">
                        <td className="py-3 font-medium text-[#263B32] dark:text-white">{u.name}</td>
                        <td className="py-3 text-gray-600 dark:text-gray-300">{u.email}</td>
                        <td className="py-3">
                          <span className="text-xs bg-[#E8BFA7]/40 dark:bg-white/10 text-[#263B32] dark:text-white px-2.5 py-0.5 rounded-full font-medium">
                            {u.role}
                          </span>
                        </td>
                        <td className="py-3">
                          {u.isVerified ? (
                            <span className="text-xs bg-emerald-100 text-emerald-800 px-2.5 py-0.5 rounded-full">Sim</span>
                          ) : (
                            <span className="text-xs bg-amber-100 text-amber-800 px-2.5 py-0.5 rounded-full">Não</span>
                          )}
                        </td>
                        <td className="py-3 text-gray-500 dark:text-gray-400 text-xs">{u.createdAt || '2026-01-01'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Ledger & Financial Split Table */}
            <div className="bg-white dark:bg-[#263B32] rounded-2xl border border-[#263B32]/10 dark:border-white/10 p-6 shadow-sm space-y-4 transition-colors">
              <h3 className="text-lg font-serif font-bold text-[#263B32] dark:text-white">Ledger Financeiro & Split (Gateway Sandbox)</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-gray-100 dark:border-white/10 text-gray-400 font-medium">
                      <th className="pb-3">ID Transação</th>
                      <th className="pb-3">Tipo de Lançamento</th>
                      <th className="pb-3">Valor</th>
                      <th className="pb-3">Gateway ID</th>
                      <th className="pb-3">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 dark:divide-white/10">
                    {adminLedger.map(l => (
                      <tr key={l.id} className="hover:bg-gray-50 dark:hover:bg-white/5">
                        <td className="py-3 font-mono text-xs">{l.id}</td>
                        <td className="py-3 font-medium text-[#263B32] dark:text-white">{l.entryType}</td>
                        <td className="py-3 font-bold text-[#A65B45]">R$ {l.amount.toFixed(2)}</td>
                        <td className="py-3 text-gray-500 dark:text-gray-400 font-mono text-xs">{l.gatewayTransactionId}</td>
                        <td className="py-3">
                          <span className="text-xs bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full">{l.status}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Pix Recorrente Subscriptions Management */}
            <div className="bg-white dark:bg-[#263B32] rounded-2xl border border-[#263B32]/10 dark:border-white/10 p-6 shadow-sm space-y-4 transition-colors">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div>
                  <h3 className="text-lg font-serif font-bold text-[#263B32] dark:text-white flex items-center gap-2">
                    <Repeat className="w-5 h-5 text-emerald-600" />
                    Assinaturas & Cobrança Automática (Pix Recorrente BCB)
                  </h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Contratos mensais com agendamento de débito automático</p>
                </div>
                <span className="text-xs bg-emerald-100 text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-200 px-3 py-1 rounded-full font-medium">
                  {subscriptions.length} Assinaturas Ativas
                </span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-gray-100 dark:border-white/10 text-gray-400 font-medium">
                      <th className="pb-3">ID Contrato</th>
                      <th className="pb-3">Cliente</th>
                      <th className="pb-3">Profissional / Serviço</th>
                      <th className="pb-3">Valor</th>
                      <th className="pb-3">Chave Pix Autorizada</th>
                      <th className="pb-3">Próxima Cobrança</th>
                      <th className="pb-3">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 dark:divide-white/10">
                    {subscriptions.map(s => (
                      <tr key={s.id} className="hover:bg-gray-50 dark:hover:bg-white/5">
                        <td className="py-3 font-mono text-xs text-[#A65B45] font-bold">{s.id}</td>
                        <td className="py-3 font-medium text-[#263B32] dark:text-white">{s.clientName}</td>
                        <td className="py-3 text-gray-600 dark:text-gray-300">
                          <div>{s.professionalName}</div>
                          <div className="text-[10px] text-gray-400">{s.serviceName}</div>
                        </td>
                        <td className="py-3 font-bold text-emerald-600 dark:text-emerald-400">R$ {Number(s.amount).toFixed(2)}/mês</td>
                        <td className="py-3 font-mono text-xs text-gray-500 dark:text-gray-400">{s.pixKey}</td>
                        <td className="py-3 text-xs text-gray-500 dark:text-gray-400">{s.nextBillingDate}</td>
                        <td className="py-3">
                          <span className="text-xs bg-emerald-100 text-emerald-800 px-2.5 py-0.5 rounded-full font-medium">
                            {s.status} (Débito Autorizado)
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Audit Logs */}
            <div className="bg-white dark:bg-[#263B32] rounded-2xl border border-[#263B32]/10 dark:border-white/10 p-6 shadow-sm space-y-4 transition-colors">
              <h3 className="text-lg font-serif font-bold text-[#263B32] dark:text-white">Trilha de Auditoria & Segurança</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-gray-100 dark:border-white/10 text-gray-400 font-medium">
                      <th className="pb-3">Ação</th>
                      <th className="pb-3">Detalhes</th>
                      <th className="pb-3">IP</th>
                      <th className="pb-3">Data/Hora</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 dark:divide-white/10">
                    {adminAudit.map(a => (
                      <tr key={a.id} className="hover:bg-gray-50 dark:hover:bg-white/5">
                        <td className="py-3 font-mono text-xs font-bold text-[#A65B45] dark:text-[#E8BFA7]">{a.action}</td>
                        <td className="py-3 text-[#263B32] dark:text-white">{a.details}</td>
                        <td className="py-3 text-gray-500 dark:text-gray-400 font-mono text-xs">{a.ipAddress}</td>
                        <td className="py-3 text-gray-400 text-xs">{new Date(a.createdAt).toLocaleString('pt-BR')}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Floating 24/7 Live Support Chat Widget */}
      <div className="fixed bottom-6 right-6 z-50">
        {!supportOpen ? (
          <button
            onClick={() => setSupportOpen(true)}
            className="flex items-center gap-2 px-5 py-3.5 bg-[#A65B45] text-white rounded-full shadow-2xl hover:bg-[#A65B45]/90 transition transform hover:scale-105"
            title="Abrir Chat de Suporte 24/7"
          >
            <MessageCircle className="w-5 h-5 fill-white" />
            <span className="text-xs font-bold tracking-wide">Suporte 24/7</span>
          </button>
        ) : (
          <div className="bg-white dark:bg-[#1A2621] w-80 sm:w-96 rounded-2xl shadow-2xl border border-[#263B32]/20 dark:border-white/20 flex flex-col h-[480px] overflow-hidden animate-in slide-in-from-bottom-5 duration-200">
            <div className="bg-[#263B32] text-white p-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse" />
                <div>
                  <h4 className="text-sm font-serif font-bold">Suporte & Moderação Laços</h4>
                  <p className="text-[10px] text-emerald-300">Atendimento 24/7 com Moderadores</p>
                </div>
              </div>
              <button onClick={() => setSupportOpen(false)} className="p-1.5 hover:bg-white/10 rounded-lg text-white">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-[#F5EFE6]/50 dark:bg-black/20">
              {supportMessages.map((m, idx) => (
                <div key={idx} className={`flex ${m.sender === 'client' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] p-3 rounded-xl text-xs space-y-1 ${m.sender === 'client' ? 'bg-[#A65B45] text-white' : 'bg-white dark:bg-white/10 text-[#263B32] dark:text-white border border-[#263B32]/10 dark:border-white/10'}`}>
                    <div className="flex justify-between font-bold text-[10px] opacity-80">
                      <span>{m.sender === 'client' ? 'Você' : 'Beatriz (Moderadora)'}</span>
                      <span>{m.time}</span>
                    </div>
                    <p>{m.text}</p>
                  </div>
                </div>
              ))}
            </div>

            <form onSubmit={sendSupportMessage} className="p-3 border-t border-[#263B32]/10 dark:border-white/10 bg-white dark:bg-[#1A2621] flex gap-2">
              <input
                type="text"
                placeholder="Digite sua dúvida para o moderador..."
                value={supportInput}
                onChange={e => setSupportInput(e.target.value)}
                className="flex-1 px-3 py-2 bg-gray-100 dark:bg-white/10 text-[#263B32] dark:text-white rounded-xl text-xs focus:outline-none"
              />
              <button type="submit" className="px-4 py-2 bg-[#A65B45] text-white rounded-xl hover:bg-[#A65B45]/90 transition">
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        )}
      </div>

      {/* Review Submission Modal */}
      <AnimatedModal
        isOpen={Boolean(reviewModalBooking)}
        onClose={() => setReviewModalBooking(null)}
        maxWidthClass="max-w-md"
        paddingClass="p-8"
      >
        {cachedReviewBooking && (
          <form onSubmit={handleSubmitReview} className="space-y-6">
            <div>
              <span className="text-xs font-semibold text-[#A65B45] uppercase tracking-wider">Avaliação Laços</span>
              <h2 className="text-2xl font-serif font-bold text-[#263B32] dark:text-white mt-1">Avaliar {cachedReviewBooking.professionalName}</h2>
              <p className="text-xs text-[#263B32]/70 dark:text-gray-300 mt-1">Serviço: {cachedReviewBooking.serviceName}</p>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#263B32] dark:text-white mb-2">Classificação por Estrelas</label>
              <div className="flex items-center gap-2">
                {[1, 2, 3, 4, 5].map(star => (
                  <button
                    type="button"
                    key={star}
                    onClick={() => setReviewRating(star)}
                    className="p-1 focus:outline-none"
                  >
                    <Star className={`w-8 h-8 ${star <= reviewRating ? 'fill-amber-500 text-amber-500' : 'text-gray-300'}`} />
                  </button>
                ))}
                <span className="ml-2 text-sm font-bold text-[#263B32] dark:text-white">{reviewRating}.0 / 5.0</span>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#263B32] dark:text-white mb-1">Seu Depoimento / Feedback</label>
              <textarea
                rows={4}
                value={reviewComment}
                onChange={e => setReviewComment(e.target.value)}
                required
                placeholder="Conte como foi sua experiência com o profissional..."
                className="w-full p-3 bg-white dark:bg-white/10 text-[#263B32] dark:text-white rounded-xl border border-[#263B32]/20 dark:border-white/20 text-sm focus:outline-none focus:border-[#A65B45]"
              />
            </div>

            <div className="flex gap-4">
              <button type="button" onClick={() => setReviewModalBooking(null)} className="flex-1 px-4 py-3 bg-gray-200 dark:bg-white/10 text-[#263B32] dark:text-white text-xs font-medium rounded-xl">
                Cancelar
              </button>
              <button type="submit" className="flex-1 px-4 py-3 bg-[#A65B45] text-white text-xs font-medium rounded-xl hover:bg-[#A65B45]/90 transition shadow-md">
                Enviar Avaliação
              </button>
            </div>
          </form>
        )}
      </AnimatedModal>

      {/* Booking Modal */}
      <AnimatedModal
        isOpen={Boolean(selectedProf)}
        onClose={() => setSelectedProf(null)}
        maxWidthClass="max-w-lg"
        paddingClass="p-8"
      >
        {cachedSelectedProf && (
          bookingSuccess ? (
            <div className="text-center py-12 space-y-4">
              <div className="w-16 h-16 bg-emerald-600 text-white rounded-full flex items-center justify-center mx-auto shadow-lg">
                <Check className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-serif font-bold text-[#263B32] dark:text-white">Reserva & Pagamento Aprovados!</h3>
              <p className="text-sm text-[#263B32]/70 dark:text-gray-300">Redirecionando para suas reservas...</p>
            </div>
          ) : (
            <form onSubmit={handleCreateBooking} className="space-y-6">
              <div>
                <span className="text-xs font-semibold text-[#A65B45] uppercase tracking-wider">Checkout Seguro Laços</span>
                <h2 className="text-2xl font-serif font-bold text-[#263B32] dark:text-white mt-1">Reservar com {cachedSelectedProf.name}</h2>
                <p className="text-xs text-[#263B32]/70 dark:text-gray-300 mt-1">
                  {cachedSelectedProf.departmentLabel} · {formatPrice(cachedSelectedProf.hourlyRate)}/hora
                  {currency !== 'BRL' && ` (R$ ${cachedSelectedProf.hourlyRate},00)`}
                </p>
              </div>

              {bookingError && (
                <div className="p-3 bg-red-100 text-red-700 text-xs rounded-xl flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 shrink-0" />
                  <span>{bookingError}</span>
                </div>
              )}

              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-[#263B32] dark:text-white mb-1">Data</label>
                    <input
                      type="date"
                      value={bookingDate}
                      onChange={e => setBookingDate(e.target.value)}
                      required
                      className="w-full px-4 py-2.5 bg-white dark:bg-white/10 text-[#263B32] dark:text-white rounded-xl border border-[#263B32]/20 dark:border-white/20 text-sm focus:outline-none focus:border-[#A65B45]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#263B32] dark:text-white mb-1">Horário</label>
                    <input
                      type="time"
                      value={bookingTime}
                      onChange={e => setBookingTime(e.target.value)}
                      required
                      className="w-full px-4 py-2.5 bg-white dark:bg-white/10 text-[#263B32] dark:text-white rounded-xl border border-[#263B32]/20 dark:border-white/20 text-sm focus:outline-none focus:border-[#A65B45]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-[#263B32] dark:text-white mb-1">Duração</label>
                    <select
                      value={bookingHours}
                      onChange={e => setBookingHours(Number(e.target.value))}
                      className="w-full px-4 py-2.5 bg-white dark:bg-white/10 text-[#263B32] dark:text-white rounded-xl border border-[#263B32]/20 dark:border-white/20 text-sm focus:outline-none focus:border-[#A65B45]"
                    >
                      <option value={1} className="dark:bg-[#1A2621]">1 hora ({formatPrice(cachedSelectedProf.hourlyRate)})</option>
                      <option value={2} className="dark:bg-[#1A2621]">2 horas ({formatPrice(cachedSelectedProf.hourlyRate * 2)})</option>
                      <option value={3} className="dark:bg-[#1A2621]">3 horas ({formatPrice(cachedSelectedProf.hourlyRate * 3)})</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#263B32] dark:text-white mb-1">Recorrência</label>
                    <select
                      value={bookingRecurrence}
                      onChange={e => setBookingRecurrence(e.target.value)}
                      className="w-full px-4 py-2.5 bg-white dark:bg-white/10 text-[#263B32] dark:text-white rounded-xl border border-[#263B32]/20 dark:border-white/20 text-sm focus:outline-none focus:border-[#A65B45]"
                    >
                      <option value="none" className="dark:bg-[#1A2621]">Apenas esta vez</option>
                      <option value="weekly" className="dark:bg-[#1A2621]">Recorrência Semanal</option>
                      <option value="monthly" className="dark:bg-[#1A2621]">Recorrência Mensal</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#263B32] dark:text-white mb-1">Forma de Pagamento (Gateway Sandbox)</label>
                  <select
                    value={paymentMethod}
                    onChange={e => {
                      const val = e.target.value;
                      setPaymentMethod(val);
                      if (val === 'pix_recorrente' && bookingRecurrence === 'none') {
                        setBookingRecurrence('monthly');
                      }
                    }}
                    className="w-full px-4 py-2.5 bg-white dark:bg-white/10 text-[#263B32] dark:text-white rounded-xl border border-[#263B32]/20 dark:border-white/20 text-sm focus:outline-none focus:border-[#A65B45]"
                  >
                    <option value="pix" className="dark:bg-[#1A2621]">PIX Único (Aprovação Instantânea)</option>
                    <option value="pix_recorrente" className="dark:bg-[#1A2621]">⭐ Pix Recorrente / Pix Automático (Banco Central do Brasil)</option>
                    <option value="credit_card" className="dark:bg-[#1A2621]">Cartão de Crédito</option>
                  </select>
                </div>

                {paymentMethod === 'pix_recorrente' && (
                  <div className="p-4 bg-emerald-50 dark:bg-emerald-950/40 rounded-xl border border-emerald-300 dark:border-emerald-800 space-y-3">
                    <div className="flex items-center gap-2 text-emerald-800 dark:text-emerald-300 font-bold text-xs">
                      <Repeat className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                      <span>Pix Automático — Cobrança Recorrente Autorizada</span>
                    </div>
                    <p className="text-[11px] text-emerald-900/80 dark:text-emerald-200/80 leading-relaxed">
                      Sua assinatura com {cachedSelectedProf.name} será agendada automaticamente. O débito mensal ocorrerá via Pix Automático sem interrupções e sem necessidade de escanear QR Code todo mês.
                    </p>
                    <div>
                      <label className="block text-[11px] font-semibold text-emerald-900 dark:text-emerald-200 mb-1">
                        Sua Chave Pix para Débito Automático (CPF, Celular, E-mail ou Aleatória):
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="ex: 123.456.789-00 ou seu-pix@banco.com.br"
                        value={pixKeyInput}
                        onChange={e => setPixKeyInput(e.target.value)}
                        className="w-full px-3 py-2 bg-white dark:bg-[#1A2621] text-[#263B32] dark:text-white rounded-lg border border-emerald-300 dark:border-emerald-700 text-xs focus:outline-none"
                      />
                    </div>
                    <div className="text-[10px] text-emerald-700 dark:text-emerald-400 flex items-center gap-1.5">
                      <CheckCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>Mandato de débito automático em conformidade com as regras do Banco Central do Brasil.</span>
                    </div>
                  </div>
                )}
              </div>

              <div className="bg-white/80 dark:bg-white/5 p-4 rounded-xl border border-[#263B32]/10 dark:border-white/10 flex items-center justify-between">
                <div>
                  <span className="text-sm font-medium text-[#263B32] dark:text-white block">Total com Split:</span>
                  {currency !== 'BRL' && (
                    <span className="text-[10px] text-gray-500">Liquidação em BRL: R$ {(cachedSelectedProf.hourlyRate * bookingHours).toFixed(2)}</span>
                  )}
                </div>
                <span className="text-xl font-serif font-bold text-[#A65B45]">
                  {formatPrice(cachedSelectedProf.hourlyRate * bookingHours)}
                </span>
              </div>

              <div className="flex gap-4">
                <button type="button" onClick={() => setSelectedProf(null)} className="flex-1 px-4 py-3 bg-gray-200 dark:bg-white/10 text-[#263B32] dark:text-white text-xs font-medium rounded-xl">
                  Cancelar
                </button>
                <button type="submit" className="flex-1 px-4 py-3 bg-[#A65B45] text-white text-xs font-medium rounded-xl hover:bg-[#A65B45]/90 transition shadow-md">
                  Confirmar & Pagar
                </button>
              </div>
            </form>
          )
        )}
      </AnimatedModal>

      {/* Auth Modal */}
      <AnimatedModal
        isOpen={Boolean(authModal)}
        onClose={() => setAuthModal(null)}
        maxWidthClass="max-w-md"
        paddingClass="p-8"
      >
        {cachedAuthModal === 'login' ? (
          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <span className="text-xs font-semibold text-[#A65B45] uppercase tracking-wider">Acesso ao Laços</span>
              <h2 className="text-2xl font-serif font-bold text-[#263B32] dark:text-white mt-1">Entrar na sua Conta</h2>
            </div>
            <div>
              <label className="block text-xs font-medium text-[#263B32] dark:text-white mb-1">E-mail</label>
              <input
                type="email"
                value={authEmail}
                onChange={e => setAuthEmail(e.target.value)}
                required
                placeholder="seu.email@exemplo.com"
                className="w-full px-4 py-2.5 bg-white dark:bg-white/10 text-[#263B32] dark:text-white rounded-xl border border-[#263B32]/20 dark:border-white/20 text-sm focus:outline-none focus:border-[#A65B45]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#263B32] dark:text-white mb-1">Senha</label>
              <input
                type="password"
                value={authPassword}
                onChange={e => setAuthPassword(e.target.value)}
                required
                placeholder="••••••••"
                className="w-full px-4 py-2.5 bg-white dark:bg-white/10 text-[#263B32] dark:text-white rounded-xl border border-[#263B32]/20 dark:border-white/20 text-sm focus:outline-none focus:border-[#A65B45]"
              />
            </div>
            <button type="submit" className="w-full py-3 bg-[#A65B45] text-white text-xs font-medium rounded-xl hover:bg-[#A65B45]/90 transition shadow-md">
              Entrar
            </button>
          </form>
        ) : cachedAuthModal ? (
          <form onSubmit={e => handleRegister(e, cachedAuthModal === 'register_prof' ? 'professional_autonomous' : 'client')} className="space-y-4">
            <div>
              <span className="text-xs font-semibold text-[#A65B45] uppercase tracking-wider">Cadastro Laços</span>
              <h2 className="text-2xl font-serif font-bold text-[#263B32] dark:text-white mt-1">
                {cachedAuthModal === 'register_prof' ? 'Cadastro de Profissional' : 'Cadastro de Cliente'}
              </h2>
            </div>
            <div>
              <label className="block text-xs font-medium text-[#263B32] dark:text-white mb-1">Nome Completo</label>
              <input
                type="text"
                value={authName}
                onChange={e => setAuthName(e.target.value)}
                required
                className="w-full px-4 py-2 bg-white dark:bg-white/10 text-[#263B32] dark:text-white rounded-xl border border-[#263B32]/20 dark:border-white/20 text-sm focus:outline-none focus:border-[#A65B45]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#263B32] dark:text-white mb-1">E-mail</label>
              <input
                type="email"
                value={authEmail}
                onChange={e => setAuthEmail(e.target.value)}
                required
                className="w-full px-4 py-2 bg-white dark:bg-white/10 text-[#263B32] dark:text-white rounded-xl border border-[#263B32]/20 dark:border-white/20 text-sm focus:outline-none focus:border-[#A65B45]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#263B32] dark:text-white mb-1">Senha (Mínimo 8 caracteres)</label>
              <input
                type="password"
                value={authPassword}
                onChange={e => setAuthPassword(e.target.value)}
                required
                minLength={8}
                className="w-full px-4 py-2 bg-white dark:bg-white/10 text-[#263B32] dark:text-white rounded-xl border border-[#263B32]/20 dark:border-white/20 text-sm focus:outline-none focus:border-[#A65B45]"
              />
            </div>

            {cachedAuthModal === 'register_prof' && (
              <>
                <div>
                  <label className="block text-xs font-medium text-[#263B32] dark:text-white mb-1">Categoria Principal</label>
                  <select
                    value={authDept}
                    onChange={e => setAuthDept(e.target.value)}
                    className="w-full px-4 py-2 bg-white dark:bg-white/10 text-[#263B32] dark:text-white rounded-xl border border-[#263B32]/20 dark:border-white/20 text-sm focus:outline-none focus:border-[#A65B45]"
                  >
                    <option value="conversation" className="dark:bg-[#1A2621]">Conversas por Áudio e Vídeo</option>
                    <option value="social" className="dark:bg-[#1A2621]">Companhia Social e Encontros</option>
                    <option value="friends" className="dark:bg-[#1A2621]">Amigos para Passeios</option>
                    <option value="family" className="dark:bg-[#1A2621]">Representação Familiar</option>
                    <option value="events" className="dark:bg-[#1A2621]">Convidados para Eventos</option>
                    <option value="corporate" className="dark:bg-[#1A2621]">Companhia Corporativa</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#263B32] dark:text-white mb-1">Tarifa por Hora (R$)</label>
                  <input
                    type="number"
                    value={authRate}
                    onChange={e => setAuthRate(Number(e.target.value))}
                    required
                    min={50}
                    className="w-full px-4 py-2 bg-white dark:bg-white/10 text-[#263B32] dark:text-white rounded-xl border border-[#263B32]/20 dark:border-white/20 text-sm focus:outline-none focus:border-[#A65B45]"
                  />
                </div>
              </>
            )}

            <button type="submit" className="w-full py-3 bg-[#A65B45] text-white text-xs font-medium rounded-xl hover:bg-[#A65B45]/90 transition shadow-md">
              Concluir Cadastro (Maiores de 18 anos)
            </button>
          </form>
        ) : null}
      </AnimatedModal>

      {/* Professional Profile & Detailed Statistics Modal */}
      <AnimatedModal
        isOpen={Boolean(selectedProfileDetails)}
        onClose={() => setSelectedProfileDetails(null)}
        maxWidthClass="max-w-2xl"
        paddingClass="p-8"
      >
        {cachedProfileDetails && (
          <>
            <div className="flex flex-col sm:flex-row gap-6 items-start">
              <img
                src={cachedProfileDetails.avatar}
                alt={cachedProfileDetails.name}
                className="w-28 h-28 rounded-2xl object-cover shadow-md shrink-0 border-2 border-[#A65B45]"
                referrerPolicy="no-referrer"
              />
              <div className="space-y-1 flex-1 pr-8">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-xs bg-[#A65B45] text-white px-2.5 py-0.5 rounded-full font-medium">
                    {cachedProfileDetails.badge}
                  </span>
                  {cachedProfileDetails.verified && (
                    <span className="text-xs bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-200 px-2.5 py-0.5 rounded-full flex items-center gap-1">
                      <CheckCircle className="w-3.5 h-3.5" /> Identidade Verificada
                    </span>
                  )}
                </div>
                <h2 className="text-2xl font-serif font-bold text-[#263B32] dark:text-white mt-1">
                  {cachedProfileDetails.name}
                </h2>
                <p className="text-xs text-[#A65B45] dark:text-[#E8BFA7] font-semibold">{cachedProfileDetails.departmentLabel}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1 mt-1">
                  <MapPin className="w-3.5 h-3.5" /> {cachedProfileDetails.location}
                </p>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-[#263B32]/10 dark:border-white/10 space-y-6">
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#263B32]/60 dark:text-[#E8BFA7]/70 mb-2">Sobre o Profissional</h4>
                <p className="text-sm text-[#263B32]/80 dark:text-gray-200 leading-relaxed">{cachedProfileDetails.bio}</p>
              </div>

              {/* DETAILED STATS PANEL */}
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#263B32]/60 dark:text-[#E8BFA7]/70 mb-3">Painel de Estatísticas de Desempenho</h4>
                <div className="grid grid-cols-3 gap-4">
                  <div className="bg-white dark:bg-white/5 p-4 rounded-xl border border-[#263B32]/10 dark:border-white/10 text-center">
                    <span className="text-[10px] text-gray-400 uppercase tracking-wider block">Taxa de Conclusão</span>
                    <p className="text-xl font-serif font-bold text-emerald-600 dark:text-emerald-400 mt-1">
                      {cachedProfileDetails.completionRate || '99.4%'}
                    </p>
                  </div>
                  <div className="bg-white dark:bg-white/5 p-4 rounded-xl border border-[#263B32]/10 dark:border-white/10 text-center">
                    <span className="text-[10px] text-gray-400 uppercase tracking-wider block">Tempo de Resposta</span>
                    <p className="text-xl font-serif font-bold text-[#A65B45] dark:text-[#E8BFA7] mt-1">
                      {cachedProfileDetails.responseTime || 'Média de 10 min'}
                    </p>
                  </div>
                  <div className="bg-white dark:bg-white/5 p-4 rounded-xl border border-[#263B32]/10 dark:border-white/10 text-center">
                    <span className="text-[10px] text-gray-400 uppercase tracking-wider block">Avaliação Média</span>
                    <p className="text-xl font-serif font-bold text-amber-500 mt-1 flex items-center justify-center gap-1">
                      <Star className="w-4 h-4 fill-amber-500" /> {cachedProfileDetails.rating?.toFixed(2)}
                    </p>
                  </div>
                </div>
              </div>

              {/* RECENT REVIEWS */}
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#263B32]/60 dark:text-[#E8BFA7]/70 mb-3">Avaliações Recentes de Clientes</h4>
                <div className="space-y-3 max-h-48 overflow-y-auto">
                  {cachedProfileDetails.reviews && cachedProfileDetails.reviews.length > 0 ? (
                    cachedProfileDetails.reviews.map((r: any) => (
                      <div key={r.id} className="bg-white dark:bg-white/5 p-3 rounded-xl border border-[#263B32]/10 dark:border-white/10 space-y-1">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-bold text-[#263B32] dark:text-white">{r.clientName}</span>
                          <span className="flex items-center gap-1 text-amber-500 font-bold">
                            <Star className="w-3.5 h-3.5 fill-amber-500" /> {r.rating}.0
                          </span>
                        </div>
                        <p className="text-xs text-[#263B32]/80 dark:text-gray-300">{r.comment}</p>
                      </div>
                    ))
                  ) : (
                    <div className="bg-white dark:bg-white/5 p-4 rounded-xl text-center text-xs text-gray-500">
                      Nenhuma avaliação registrada recentemente.
                    </div>
                  )}
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-[#263B32]/10 dark:border-white/10">
                <div>
                  <span className="text-xs text-gray-400 block">Tarifa por Hora</span>
                  <span className="text-2xl font-serif font-bold text-[#263B32] dark:text-white">{formatPrice(cachedProfileDetails.hourlyRate)}</span>
                  {currency !== 'BRL' && (
                    <span className="block text-[10px] text-gray-400">≈ R$ {cachedProfileDetails.hourlyRate},00</span>
                  )}
                </div>
                <div className="flex gap-3">
                  <button onClick={() => setSelectedProfileDetails(null)} className="px-4 py-2.5 bg-gray-200 dark:bg-white/10 text-[#263B32] dark:text-white text-xs font-medium rounded-xl">
                    Fechar
                  </button>
                  <button
                    onClick={() => {
                      const p = cachedProfileDetails;
                      setSelectedProfileDetails(null);
                      setSelectedProf(p);
                    }}
                    className="px-6 py-2.5 bg-[#A65B45] text-white text-xs font-medium rounded-xl hover:bg-[#A65B45]/90 transition shadow-md"
                  >
                    Reservar com {cachedProfileDetails.name}
                  </button>
                </div>
              </div>
            </div>
          </>
        )}
      </AnimatedModal>

      {/* Dedicated State and Municipality Visual Selector Modal (IBGE Coverage) */}
      <AnimatedModal
        isOpen={cityPickerOpen}
        onClose={() => {
          setCityPickerOpen(false);
          setCitySearchQuery('');
        }}
        maxWidthClass="max-w-3xl"
        paddingClass="p-6 sm:p-8"
      >
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-[#A65B45] uppercase tracking-wider">
            <MapPin className="w-4 h-4" />
            <span>Cobertura Territorial & IBGE</span>
          </div>
          <h2 className="text-2xl font-serif font-bold text-[#263B32] dark:text-white mt-1">
            Seletor de Estados & Municípios
          </h2>
          <p className="text-xs text-[#263B32]/70 dark:text-[#E8BFA7]/80 mt-1">
            Encontre profissionais com disponibilidade imediata para acompanhamento presencial em sua cidade.
          </p>
        </div>

        {/* Instant Search Bar */}
        <div className="mt-6 relative">
          <Search className="absolute left-4 top-3.5 w-4 h-4 text-gray-400" />
          <input
            type="text"
            autoFocus
            placeholder="Buscar por município, estado (SP, RJ, PR...), região ou código IBGE..."
            value={citySearchQuery}
            onChange={e => setCitySearchQuery(e.target.value)}
            className="w-full pl-11 pr-10 py-3 bg-white dark:bg-white/10 text-[#263B32] dark:text-white text-sm rounded-xl border border-[#263B32]/20 dark:border-white/20 focus:outline-none focus:border-[#A65B45] shadow-inner"
          />
          {citySearchQuery && (
            <button
              onClick={() => setCitySearchQuery('')}
              className="absolute right-3.5 top-3 text-xs text-gray-400 hover:text-gray-600"
            >
              ✕
            </button>
          )}
        </div>

        {/* Macro Region Filter Tabs */}
        <div className="mt-4 flex items-center gap-2 overflow-x-auto pb-1 text-xs">
          <span className="text-gray-400 font-medium whitespace-nowrap mr-1">Região:</span>
          {['all', 'Sudeste', 'Sul', 'Nordeste', 'Centro-Oeste'].map(reg => (
            <button
              key={reg}
              onClick={() => setSelectedRegionFilter(reg)}
              className={`px-3 py-1.5 rounded-lg font-medium whitespace-nowrap transition ${
                selectedRegionFilter === reg
                  ? 'bg-[#A65B45] text-white shadow-xs'
                  : 'bg-white dark:bg-white/5 text-[#263B32] dark:text-[#E8BFA7] hover:bg-[#A65B45]/10'
              }`}
            >
              {reg === 'all' ? 'Todas as Regiões' : reg}
            </button>
          ))}
        </div>

        {/* Cities Grid */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5 max-h-[380px] overflow-y-auto pr-1">
          {cities
            .filter(c => {
              const matchesRegion = selectedRegionFilter === 'all' || c.region === selectedRegionFilter;
              const q = citySearchQuery.toLowerCase();
              const matchesQuery = !q ||
                c.name.toLowerCase().includes(q) ||
                c.state.toLowerCase().includes(q) ||
                (c.region && c.region.toLowerCase().includes(q)) ||
                c.ibgeCode.includes(q);
              return matchesRegion && matchesQuery;
            })
            .map(city => {
              const isSelected = selectedIbgeCode === city.ibgeCode;
              return (
                <div
                  key={city.id}
                  onClick={() => {
                    setSelectedIbgeCode(city.ibgeCode);
                    setCityPickerOpen(false);
                    setCitySearchQuery('');
                  }}
                  className={`p-4 rounded-xl border transition-all cursor-pointer flex flex-col justify-between group ${
                    isSelected
                      ? 'border-[#A65B45] bg-[#A65B45]/10 dark:bg-[#A65B45]/20 shadow-sm'
                      : 'border-[#263B32]/10 dark:border-white/10 bg-white dark:bg-white/5 hover:border-[#A65B45] hover:shadow-md'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-serif font-bold text-base text-[#263B32] dark:text-white">
                          {city.name}
                        </span>
                        <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-[#263B32]/10 dark:bg-white/15 text-[#263B32] dark:text-white">
                          {city.state}
                        </span>
                      </div>
                      <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-0.5">
                        Região {city.region} · IBGE: {city.ibgeCode}
                      </p>
                    </div>
                    {isSelected && (
                      <span className="w-5 h-5 rounded-full bg-[#A65B45] text-white flex items-center justify-center shrink-0">
                        <Check className="w-3.5 h-3.5" />
                      </span>
                    )}
                  </div>

                  <div className="mt-3 pt-3 border-t border-[#263B32]/5 dark:border-white/10 flex items-center justify-between text-xs">
                    <span className="text-emerald-600 dark:text-emerald-400 font-medium flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                      {city.professionalsCount} profissionais disponíveis
                    </span>
                    <span className="text-[#A65B45] dark:text-[#E8BFA7] font-semibold text-[11px] group-hover:translate-x-1 transition-transform">
                      {isSelected ? 'Selecionado' : 'Selecionar →'}
                    </span>
                  </div>
                </div>
              );
            })}
        </div>

        {/* Modal Actions */}
        <div className="mt-6 pt-4 border-t border-[#263B32]/10 dark:border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => {
              setSelectedIbgeCode('all');
              setCityPickerOpen(false);
              setCitySearchQuery('');
            }}
            className="w-full sm:w-auto px-4 py-2.5 text-xs font-semibold text-[#A65B45] dark:text-[#E8BFA7] hover:bg-[#A65B45]/10 rounded-xl transition flex items-center justify-center gap-1.5"
          >
            <Globe className="w-3.5 h-3.5" /> Exibir Todo o Brasil (Remover Filtro de Cidade)
          </button>

          <button
            type="button"
            onClick={() => {
              setCityPickerOpen(false);
              setCitySearchQuery('');
            }}
            className="w-full sm:w-auto px-6 py-2.5 bg-[#435B50] text-white text-xs font-medium rounded-xl hover:bg-[#435B50]/90 transition"
          >
            Concluir
          </button>
        </div>
      </AnimatedModal>

      {/* Footer */}
      <footer className="bg-[#263B32] dark:bg-[#151F1B] text-[#F5EFE6] dark:text-[#E8BFA7] py-12 px-6 lg:px-16 mt-auto transition-colors">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <img
                src="/assets/aistudio/_cone_La_os__Abra_o_em_Cores_85c968ad.png"
                alt="Laços Ícone"
                className="w-8 h-8 rounded-lg object-cover"
                referrerPolicy="no-referrer"
              />
              <h3 className="text-xl font-serif font-bold tracking-wide">LAÇOS</h3>
            </div>
            <p className="text-xs text-[#F5EFE6]/70 dark:text-[#E8BFA7]/70 leading-relaxed">
              Ninguém precisa estar sozinho. Plataforma profissional de companhia humana, amizade e experiências sociais.
            </p>
            <p className="text-[10px] text-[#F5EFE6]/50">© 2026 Laços Brasil Ltda. Todos os direitos reservados.</p>
          </div>
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-[#E8BFA7] mb-3">6 Categorias Oficiais</h4>
            <ul className="space-y-2 text-xs text-[#F5EFE6]/80 dark:text-[#E8BFA7]/80">
              <li><button onClick={() => setCurrentTab('catalog')} className="hover:text-white">Conversas por Áudio/Vídeo</button></li>
              <li><button onClick={() => setCurrentTab('catalog')} className="hover:text-white">Companhia Social</button></li>
              <li><button onClick={() => setCurrentTab('catalog')} className="hover:text-white">Amigos para Passeios</button></li>
              <li><button onClick={() => setCurrentTab('catalog')} className="hover:text-white">Representação Familiar</button></li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-[#E8BFA7] mb-3">Governança</h4>
            <ul className="space-y-2 text-xs text-[#F5EFE6]/80 dark:text-[#E8BFA7]/80">
              <li><button onClick={() => setCurrentTab('safety')} className="hover:text-white">Verificação KYC</button></li>
              <li><button onClick={() => setCurrentTab('safety')} className="hover:text-white">Conformidade LGPD</button></li>
              <li><button onClick={() => setCurrentTab('admin')} className="hover:text-white">Painel Enterprise</button></li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-[#E8BFA7] mb-3">Suporte & Contato</h4>
            <p className="text-xs text-[#F5EFE6]/80 dark:text-[#E8BFA7]/80 leading-relaxed">
              Moderação 24/7.<br />
              suporte@lacos.com.br<br />
              São Paulo, SP · Brasil
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
