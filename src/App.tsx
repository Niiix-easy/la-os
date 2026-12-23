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
  BarChart2,
  Scale,
  Award,
  Gift,
  History,
  Sunrise,
  Coffee,
  UtensilsCrossed,
  Trees,
  Landmark,
  Ticket,
  Wine,
  LocateFixed,
  Navigation,
  Loader2,
  Ruler
} from 'lucide-react';
import confetti from 'canvas-confetti';

const formatHeightM = (cm?: number) => {
  if (!cm || !Number.isFinite(cm)) return '';
  return `${(cm / 100).toFixed(2).replace('.', ',')} m`;
};

let cachedStarShapes: confetti.Shape[] | null = null;
const getCustomStarShapes = (): confetti.Shape[] => {
  if (cachedStarShapes) return cachedStarShapes;
  try {
    if (typeof confetti.shapeFromPath === 'function') {
      const star5 = confetti.shapeFromPath({
        path: 'M12 0.8l3.35 6.82 7.52 1.09-5.44 5.3 1.28 7.49L12 17.96 5.29 21.5l1.28-7.49-5.44-5.3 7.52-1.09z'
      });
      const star4 = confetti.shapeFromPath({
        path: 'M12 0.5l2.85 8.65L23.5 12l-8.65 2.85L12 23.5l-2.85-8.65L0.5 12l8.65-2.85z'
      });
      cachedStarShapes = [star5, star4];
      return cachedStarShapes;
    }
  } catch {
    // Fallback to built-in star shape
  }
  return ['star'];
};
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
import { AvailabilityCalendar } from './components/AvailabilityCalendar';
import { CompareModal } from './components/CompareModal';
import { FavoritesTab, FavoriteProfessional } from './components/FavoritesTab';
import { CatalogSkeletons } from './components/CatalogSkeletons';
import { LanguageMultiSelect, LanguageOption, FluencyLevel, FLUENCY_OPTIONS } from './components/LanguageMultiSelect';

const FLUENCY_LABEL_MAP: Record<string, string> = {
  basico: 'Básico',
  intermediario: 'Intermediário',
  avancado: 'Avançado',
  nativo: 'Nativo'
};
import { CurrencyConverter, CurrencyCode, CURRENCY_CONFIG } from './components/CurrencyConverter';
import { VerifiedIdentitySeal } from './components/VerifiedIdentitySeal';
import { PreBookingChatModal, ChatTargetProfessional } from './components/PreBookingChatModal';
import { UserHistoryModal } from './components/UserHistoryModal';
import { SuperhostBadge, isSuperhost } from './components/SuperhostBadge';
import { SuperAnfitriaoBadge, isSuperAnfitriao } from './components/SuperAnfitriaoBadge';
import { SafetyFAQ } from './components/SafetyFAQ';
import { MemberTierSeal, MembershipTier } from './components/MemberTierSeal';
import { FavoriteHeartButton } from './components/FavoriteHeartButton';
import festiveBannerImg from './assets/images/banner_festivo_lacos_brasil_1797991123791.jpg';

const ENCOUNTER_THEME_OPTIONS = [
  { id: 'cafe', label: 'Café', fullLabel: 'Café & Conversa', icon: Coffee },
  { id: 'jantar_executivo', label: 'Jantar Executivo', fullLabel: 'Jantar Executivo', icon: UtensilsCrossed },
  { id: 'caminhada', label: 'Caminhada', fullLabel: 'Caminhada ao Ar Livre', icon: Trees },
  { id: 'museu', label: 'Museu', fullLabel: 'Museu & Arte', icon: Landmark },
  { id: 'teatro_cultura', label: 'Teatro & Cultura', fullLabel: 'Teatro & Cultura', icon: Ticket },
  { id: 'eventos_sociais', label: 'Eventos Sociais', fullLabel: 'Eventos & Coquetéis', icon: Wine }
] as const;

const ENCOUNTER_THEME_LABEL: Record<string, string> = Object.fromEntries(
  ENCOUNTER_THEME_OPTIONS.map((t) => [t.id, t.label])
);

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
  fiveStarReviews?: number;
  completedSessions?: number;
  hourlyRate: number;
  bio: string;
  verified: boolean;
  internalStaff: boolean;
  location: string;
  latitude?: number;
  longitude?: number;
  distanceKm?: number;
  age?: number;
  heightCm?: number;
  gender?: 'female' | 'male' | 'non_binary';
  onlineStatus?: 'online' | 'offline';
  availablePeriods?: ('morning' | 'afternoon' | 'evening')[];
  encounterThemes?: string[];
  languages: string[];
  languageProficiency?: Record<string, 'basico' | 'intermediario' | 'avancado' | 'nativo'>;
  services: string[];
  badge: string;
  responseTime: string;
  responseTimeMinutes?: number;
}

const TAB_ORDER = ['home', 'catalog', 'favorites', 'bookings', 'safety', 'call', 'admin'] as const;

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
  baseAmount?: number;
  tipAmount?: number;
  totalAmount: number;
  recurrence?: string;
  status: string;
  hasReviewed?: boolean;
  createdAt: string;
}

export default function App() {
  const [currentTab, setCurrentTab] = useState<'home' | 'catalog' | 'favorites' | 'bookings' | 'safety' | 'call' | 'admin'>('home');
  const [tabAnimClass, setTabAnimClass] = useState<'tab-enter-fade' | 'tab-enter-forward' | 'tab-enter-backward'>('tab-enter-fade');
  const [professionals, setProfessionals] = useState<Professional[]>([]);
  const [departments, setDepartments] = useState<any[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [favoriteProfessionals, setFavoriteProfessionals] = useState<FavoriteProfessional[]>([]);
  const [selectedDept, setSelectedDept] = useState('all');
  const [selectedGender, setSelectedGender] = useState<'all' | 'female' | 'male'>('all');
  const [selectedOnlineStatus, setSelectedOnlineStatus] = useState<'all' | 'online' | 'offline'>('all');
  const [selectedPeriod, setSelectedPeriod] = useState<'all' | 'morning' | 'afternoon' | 'evening'>('all');
  const [selectedAgeRange, setSelectedAgeRange] = useState<'all' | '20-30' | '30-45' | '45+'>('all');
  const [selectedHeightRange, setSelectedHeightRange] = useState<'all' | 'under168' | '168-179' | '180+'>('all');
  const [selectedThemes, setSelectedThemes] = useState<string[]>([]);
  const [userCoords, setUserCoords] = useState<{ lat: number; lng: number; label: string; source: 'gps' | 'city' } | null>(null);
  const [geoLoading, setGeoLoading] = useState(false);
  const [geoError, setGeoError] = useState('');
  const [maxRadiusKm, setMaxRadiusKm] = useState<number>(0);
  const [selectedLanguages, setSelectedLanguages] = useState<string[]>([]);
  const [languageMatchMode, setLanguageMatchMode] = useState<'all' | 'any'>('all');
  const [minFluency, setMinFluency] = useState<FluencyLevel>('all');
  const [bilingualOnly, setBilingualOnly] = useState(false);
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
  const [catalogLoading, setCatalogLoading] = useState(true);
  const [allCatalogProfessionals, setAllCatalogProfessionals] = useState<Professional[]>([]);
  const catalogReqIdRef = React.useRef(0);
  const catalogMountedRef = React.useRef(false);

  // Theme & Currency State
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    try {
      const saved = localStorage.getItem('lacos_theme');
      if (saved === 'dark') return true;
      if (saved === 'light') return false;
    } catch {
      // Ignore storage access errors
    }
    return window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false;
  });
  const [currency, setCurrency] = useState<CurrencyCode>('BRL');
  const [bannerImgError, setBannerImgError] = useState(false);
  const [justFavoritedId, setJustFavoritedId] = useState<string | null>(null);
  const [gmvChartType, setGmvChartType] = useState<'area' | 'bar'>('area');
  const [gmvTimeframe, setGmvTimeframe] = useState<'6m' | '12m'>('12m');

  // Side-by-Side Comparison State (up to 3 professionals)
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [compareModalOpen, setCompareModalOpen] = useState(false);
  const [compareNotice, setCompareNotice] = useState('');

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
  const [bookingTipMode, setBookingTipMode] = useState<'none' | 'percent_10' | 'percent_15' | 'percent_20' | 'custom'>('none');
  const [bookingCustomTip, setBookingCustomTip] = useState('');
  const [availabilityRefreshKey, setAvailabilityRefreshKey] = useState(0);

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

  // Quick Pre-Booking Chat Modal State
  const [chatProf, setChatProf] = useState<ChatTargetProfessional | null>(null);
  const [userHistoryOpen, setUserHistoryOpen] = useState(false);
  const [userModalTab, setUserModalTab] = useState<'history' | 'transactions'>('history');
  const callStartedAtRef = React.useRef<number | null>(null);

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
    setBookingTipMode('none');
    setBookingCustomTip('');
  }, [selectedProf?.id]);

  const computeBookingTipBRL = (baseBRL: number) => {
    if (bookingTipMode === 'percent_10') return Number((baseBRL * 0.1).toFixed(2));
    if (bookingTipMode === 'percent_15') return Number((baseBRL * 0.15).toFixed(2));
    if (bookingTipMode === 'percent_20') return Number((baseBRL * 0.2).toFixed(2));
    if (bookingTipMode === 'custom') {
      const raw = parseFloat(bookingCustomTip.replace(',', '.'));
      if (!Number.isFinite(raw) || raw <= 0) return 0;
      const inBRL = raw * CURRENCY_CONFIG[currency].rate;
      return Number(Math.min(10000, inBRL).toFixed(2));
    }
    return 0;
  };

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

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.classList.toggle('dark', isDarkMode);
    }
  }, [isDarkMode]);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const handleSystemThemeChange = (e: MediaQueryListEvent) => {
      try {
        if (!localStorage.getItem('lacos_theme')) {
          setIsDarkMode(e.matches);
        }
      } catch {
        setIsDarkMode(e.matches);
      }
    };
    mq.addEventListener('change', handleSystemThemeChange);
    return () => mq.removeEventListener('change', handleSystemThemeChange);
  }, []);

  const toggleDarkMode = () => {
    setIsDarkMode((prev) => {
      const next = !prev;
      try {
        localStorage.setItem('lacos_theme', next ? 'dark' : 'light');
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  const navigateTab = (nextTab: typeof currentTab) => {
    if (nextTab === currentTab) return;
    const currIdx = TAB_ORDER.indexOf(currentTab);
    const nextIdx = TAB_ORDER.indexOf(nextTab);
    setTabAnimClass(nextIdx > currIdx ? 'tab-enter-forward' : 'tab-enter-backward');
    setCurrentTab(nextTab);
    if (typeof window !== 'undefined' && window.scrollY > 120) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const buildProfessionalsUrl = () => {
    const params = new URLSearchParams();
    if (selectedDept && selectedDept !== 'all') params.set('department', selectedDept);
    if (selectedGender && selectedGender !== 'all') params.set('gender', selectedGender);
    if (selectedOnlineStatus && selectedOnlineStatus !== 'all') params.set('status', selectedOnlineStatus);
    if (selectedPeriod && selectedPeriod !== 'all') params.set('period', selectedPeriod);
    if (selectedAgeRange && selectedAgeRange !== 'all') params.set('ageRange', selectedAgeRange);
    if (selectedHeightRange && selectedHeightRange !== 'all') params.set('heightRange', selectedHeightRange);
    if (selectedThemes.length > 0) params.set('themes', selectedThemes.join(','));
    if (selectedLanguages.length > 0) {
      params.set('languages', selectedLanguages.join(','));
      params.set('languageMode', languageMatchMode);
    }
    if (minFluency !== 'all') params.set('minFluency', minFluency);
    if (bilingualOnly) params.set('bilingualOnly', 'true');
    if (selectedIbgeCode && selectedIbgeCode !== 'all') params.set('ibgeCode', selectedIbgeCode);
    if (userCoords) {
      params.set('userLat', String(userCoords.lat));
      params.set('userLng', String(userCoords.lng));
      if (maxRadiusKm > 0) params.set('maxRadiusKm', String(maxRadiusKm));
    }
    if (searchQuery.trim()) params.set('search', searchQuery.trim());
    const qs = params.toString();
    return qs ? `/api/professionals?${qs}` : '/api/professionals';
  };

  const handleUseCurrentLocation = () => {
    setGeoError('');
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      setGeoError('Geolocalização não disponível neste navegador. Escolha uma cidade de referência abaixo.');
      return;
    }
    setGeoLoading(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setUserCoords({
          lat: Number(pos.coords.latitude.toFixed(5)),
          lng: Number(pos.coords.longitude.toFixed(5)),
          label: 'Sua localização atual (GPS)',
          source: 'gps'
        });
        setGeoLoading(false);
      },
      () => {
        setGeoLoading(false);
        setGeoError('Permissão de GPS negada ou indisponível. Selecione uma cidade de referência abaixo para calcular o raio em km.');
      },
      { enableHighAccuracy: false, timeout: 6000, maximumAge: 60000 }
    );
  };

  const handleSelectReferenceCity = (city: any) => {
    const lat = Number(city?.latitude);
    const lng = Number(city?.longitude);
    if (!Number.isFinite(lat) || !Number.isFinite(lng)) return;
    setGeoError('');
    setUserCoords({
      lat,
      lng,
      label: `${city.name}, ${city.state}`,
      source: 'city'
    });
  };

  const fetchAllData = async () => {
    try {
      setLoading(true);
      setCatalogLoading(true);
      const [profRes, allProfRes, deptRes, bookRes, favRes, statsRes, usersRes, ledgerRes, auditRes, citiesRes, subsRes] = await Promise.all([
        fetch(buildProfessionalsUrl()).then(r => r.json()),
        fetch('/api/professionals').then(r => r.json()),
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
      setAllCatalogProfessionals(Array.isArray(allProfRes) ? allProfRes : []);
      setDepartments(deptRes);
      setBookings(bookRes);
      const favList = Array.isArray(favRes) ? favRes : [];
      setFavoriteProfessionals(favList);
      setFavorites(favList.map((p: Professional) => p.id));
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
      setCatalogLoading(false);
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
    if (!catalogMountedRef.current) {
      catalogMountedRef.current = true;
      return;
    }

    setCatalogLoading(true);
    const reqId = ++catalogReqIdRef.current;
    const delay = searchQuery.trim() ? 240 : 80;

    const timer = setTimeout(async () => {
      const startedAt = Date.now();
      try {
        const res = await fetch(buildProfessionalsUrl());
        const data = await res.json();
        const elapsed = Date.now() - startedAt;
        const minShimmerMs = 260;
        if (elapsed < minShimmerMs) {
          await new Promise((resolve) => setTimeout(resolve, minShimmerMs - elapsed));
        }
        if (reqId === catalogReqIdRef.current) {
          setProfessionals(Array.isArray(data) ? data : []);
          setCatalogLoading(false);
        }
      } catch (err) {
        console.error('Erro ao filtrar catálogo:', err);
        if (reqId === catalogReqIdRef.current) {
          setCatalogLoading(false);
        }
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [selectedDept, selectedGender, selectedOnlineStatus, selectedPeriod, selectedAgeRange, selectedHeightRange, selectedThemes, selectedLanguages, languageMatchMode, minFluency, bilingualOnly, selectedIbgeCode, userCoords, maxRadiusKm, searchQuery]);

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
        fetch('/api/favorites')
          .then((r) => r.json())
          .then((list) => {
            if (Array.isArray(list)) setFavoriteProfessionals(list);
          })
          .catch(() => {});
        if (data.status === 'added' || willAdd) {
          setJustFavoritedId(profId);
          setTimeout(() => {
            setJustFavoritedId((prev) => (prev === profId ? null : prev));
          }, 1450);
          const customStars = getCustomStarShapes();
          confetti({
            particleCount: 34,
            spread: 88,
            startVelocity: 29,
            scalar: 0.92,
            ticks: 108,
            gravity: 0.78,
            origin: { x: originX, y: originY },
            colors: ['#FF6B6B', '#F59E0B', '#10B981', '#3B82F6', '#EC4899', '#A65B45', '#FCD34D'],
            shapes: ['square', 'circle'],
            disableForReducedMotion: true
          });
          confetti({
            particleCount: 24,
            spread: 112,
            startVelocity: 24,
            scalar: 1.12,
            ticks: 102,
            gravity: 0.62,
            drift: 0.1,
            origin: { x: originX, y: originY },
            colors: ['#F59E0B', '#FCD34D', '#A65B45', '#E8BFA7', '#F43F5E'],
            shapes: customStars,
            disableForReducedMotion: true
          });
          confetti({
            particleCount: 16,
            spread: 150,
            startVelocity: 14,
            gravity: 0.46,
            scalar: 0.76,
            ticks: 84,
            origin: { x: originX, y: originY },
            colors: ['#10B981', '#3B82F6', '#EC4899', '#FDE68A', '#FFFFFF'],
            shapes: ['circle', ...customStars],
            disableForReducedMotion: true
          });
        }
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleClearAllFavorites = async () => {
    try {
      const res = await fetch('/api/favorites/clear', { method: 'POST' });
      if (res.ok) {
        setFavorites([]);
        setFavoriteProfessionals([]);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleSaveFavoriteNote = async (profId: string, note: string) => {
    try {
      const res = await fetch(`/api/favorites/${profId}/note`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ note })
      });
      const data = await res.json();
      if (res.ok) {
        setFavoriteProfessionals((prev) =>
          prev.map((p) => (p.id === profId ? { ...p, favoriteNote: data.note } : p))
        );
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleCompareAllFavorites = () => {
    if (favoriteProfessionals.length < 2) return;
    setCompareIds(favoriteProfessionals.slice(0, 3).map((p) => p.id));
    setCompareNotice('');
    setCompareModalOpen(true);
  };

  const handleQuickBook = (
    prof: FavoriteProfessional,
    date: string,
    time: string,
    hours: number
  ) => {
    setBookingDate(date);
    setBookingTime(time);
    setBookingHours(hours);
    setBookingError('');
    setSelectedProf(prof);
  };

  const toggleCompare = (profId: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setCompareIds((prev) => {
      if (prev.includes(profId)) {
        setCompareNotice('');
        return prev.filter((id) => id !== profId);
      }
      if (prev.length >= 3) {
        setCompareNotice('Você pode comparar no máximo 3 profissionais simultaneamente.');
        setTimeout(() => setCompareNotice(''), 3200);
        return prev;
      }
      setCompareNotice('');
      return [...prev, profId];
    });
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
      const baseAmountBRL = selectedProf.hourlyRate * bookingHours;
      const tipAmountBRL = computeBookingTipBRL(baseAmountBRL);
      const totalWithTipBRL = Number((baseAmountBRL + tipAmountBRL).toFixed(2));

      await fetch('/api/payments/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          paymentMethod,
          amount: totalWithTipBRL,
          tipAmount: tipAmountBRL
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
          tipAmount: tipAmountBRL,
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
        setAvailabilityRefreshKey((k) => k + 1);
        if (paymentMethod === 'pix_recorrente' || bookingRecurrence !== 'none') {
          sendBrowserNotification('Pix Automático Agendado!', `Sua assinatura recorrente com ${selectedProf.name} foi autorizada com sucesso via Pix Recorrente.`);
        } else {
          sendBrowserNotification('Reserva Confirmada!', `Sua companhia com ${selectedProf.name} foi agendada para ${bookingDate} às ${bookingTime}.`);
        }
        setTimeout(() => {
          setBookingSuccess(false);
          setSelectedProf(null);
          navigateTab('bookings');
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
        callStartedAtRef.current = Date.now();
        setActiveCallRoom(data);
        navigateTab('call');
        setCallMessages([
          { sender: 'Sistema', text: 'Sala segura conectada via LiveKit (Token emitido com segurança no backend). Sem gravação ativa.', time: new Date().toLocaleTimeString() }
        ]);
        sendBrowserNotification('Sala LiveKit Ativa', 'Sua chamada segura de áudio e vídeo foi iniciada.');
      }
    } catch (err) {
      console.error(err);
    }
  };

  const leaveLiveKitCall = async () => {
    const interactionId = activeCallRoom?.interactionId;
    const elapsedMinutes = callStartedAtRef.current
      ? Math.max(1, Math.round((Date.now() - callStartedAtRef.current) / 60000))
      : 1;
    callStartedAtRef.current = null;
    if (interactionId) {
      try {
        await fetch(`/api/interactions/${interactionId}/complete`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ durationMinutes: elapsedMinutes })
        });
      } catch (err) {
        console.error(err);
      }
    }
    navigateTab('bookings');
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

  const languageOptions = React.useMemo<LanguageOption[]>(() => {
    const baseMeta: { name: string; code: string; nativeLabel: string }[] = [
      { name: 'Português', code: 'PT', nativeLabel: 'Português' },
      { name: 'Inglês', code: 'EN', nativeLabel: 'English' },
      { name: 'Espanhol', code: 'ES', nativeLabel: 'Español' },
      { name: 'Francês', code: 'FR', nativeLabel: 'Français' },
      { name: 'Alemão', code: 'DE', nativeLabel: 'Deutsch' }
    ];
    const source = allCatalogProfessionals.length > 0 ? allCatalogProfessionals : professionals;
    return baseMeta.map((item) => ({
      ...item,
      count: source.filter((p) => p.languages.includes(item.name)).length
    }));
  }, [allCatalogProfessionals, professionals]);

  const allKnownProfessionals = React.useMemo(() => {
    const map = new Map<string, Professional>();
    allCatalogProfessionals.forEach((p) => map.set(p.id, p));
    professionals.forEach((p) => map.set(p.id, p));
    favoriteProfessionals.forEach((p) => {
      if (!map.has(p.id)) map.set(p.id, p);
    });
    return Array.from(map.values());
  }, [allCatalogProfessionals, professionals, favoriteProfessionals]);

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
          onClick={() => navigateTab('home')}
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
          <button
            onClick={() => navigateTab('home')}
            className={`relative py-1.5 hover:text-[#A65B45] dark:hover:text-white transition-colors whitespace-nowrap after:content-[''] after:absolute after:left-0 after:right-0 after:bottom-0 after:h-0.5 after:rounded-full after:bg-[#A65B45] after:transition-transform after:duration-200 ${
              currentTab === 'home' ? 'text-[#A65B45] dark:text-white font-semibold after:scale-x-100' : 'after:scale-x-0'
            }`}
          >
            Início
          </button>
          <button
            onClick={() => navigateTab('catalog')}
            className={`relative py-1.5 hover:text-[#A65B45] dark:hover:text-white transition-colors whitespace-nowrap after:content-[''] after:absolute after:left-0 after:right-0 after:bottom-0 after:h-0.5 after:rounded-full after:bg-[#A65B45] after:transition-transform after:duration-200 ${
              currentTab === 'catalog' ? 'text-[#A65B45] dark:text-white font-semibold after:scale-x-100' : 'after:scale-x-0'
            }`}
          >
            Categorias & Catálogo
          </button>
          <button
            onClick={() => navigateTab('favorites')}
            className={`relative py-1.5 hover:text-[#A65B45] dark:hover:text-white transition-colors whitespace-nowrap flex items-center gap-1 after:content-[''] after:absolute after:left-0 after:right-0 after:bottom-0 after:h-0.5 after:rounded-full after:bg-[#A65B45] after:transition-transform after:duration-200 ${
              currentTab === 'favorites' ? 'text-[#A65B45] dark:text-white font-semibold after:scale-x-100' : 'after:scale-x-0'
            }`}
          >
            <Heart className="w-3.5 h-3.5 fill-[#A65B45] text-[#A65B45]" /> Favoritos ({favorites.length})
          </button>
          <button
            onClick={() => navigateTab('bookings')}
            className={`relative py-1.5 hover:text-[#A65B45] dark:hover:text-white transition-colors whitespace-nowrap after:content-[''] after:absolute after:left-0 after:right-0 after:bottom-0 after:h-0.5 after:rounded-full after:bg-[#A65B45] after:transition-transform after:duration-200 ${
              currentTab === 'bookings' ? 'text-[#A65B45] dark:text-white font-semibold after:scale-x-100' : 'after:scale-x-0'
            }`}
          >
            Minhas Reservas
          </button>
          <button
            onClick={() => navigateTab('safety')}
            className={`relative py-1.5 hover:text-[#A65B45] dark:hover:text-white transition-colors whitespace-nowrap after:content-[''] after:absolute after:left-0 after:right-0 after:bottom-0 after:h-0.5 after:rounded-full after:bg-[#A65B45] after:transition-transform after:duration-200 ${
              currentTab === 'safety' ? 'text-[#A65B45] dark:text-white font-semibold after:scale-x-100' : 'after:scale-x-0'
            }`}
          >
            Segurança & LGPD
          </button>
          {currentUser?.role === 'admin' && (
            <button
              onClick={() => navigateTab('admin')}
              className={`relative py-1.5 hover:text-[#A65B45] dark:hover:text-white transition-colors whitespace-nowrap flex items-center gap-1 text-[#A65B45] dark:text-white after:content-[''] after:absolute after:left-0 after:right-0 after:bottom-0 after:h-0.5 after:rounded-full after:bg-[#A65B45] after:transition-transform after:duration-200 ${
                currentTab === 'admin' ? 'font-semibold after:scale-x-100' : 'after:scale-x-0'
              }`}
            >
              <Shield className="w-3.5 h-3.5" /> Painel Admin
            </button>
          )}
        </nav>

        <div className="flex items-center gap-2.5 shrink-0">
          {/* Integrated International Currency Switcher & Oscillation Chart */}
          <CurrencyConverter
            currency={currency}
            onChangeCurrency={setCurrency}
            isDarkMode={isDarkMode}
          />

          <button
            onClick={toggleDarkMode}
            className="p-2 rounded-xl bg-[#263B32]/10 dark:bg-white/10 text-[#263B32] dark:text-white hover:bg-[#263B32]/20 dark:hover:bg-white/20 transition"
            title={isDarkMode ? 'Mudar para Modo Claro' : 'Mudar para Modo Escuro'}
          >
            {isDarkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-[#263B32]" />}
          </button>

          <PWAInstallButton />

          {currentUser ? (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setUserModalTab('history');
                  setUserHistoryOpen(true);
                }}
                className="px-2.5 py-1.5 rounded-xl bg-[#263B32]/8 dark:bg-white/10 hover:bg-[#263B32]/15 dark:hover:bg-white/20 text-xs font-medium text-[#263B32] dark:text-white transition flex items-center gap-1.5 whitespace-nowrap"
                title="Abrir perfil e histórico detalhado de interações e chamadas"
              >
                <User className="w-3.5 h-3.5 text-[#A65B45] dark:text-[#E8BFA7] shrink-0" />
                <span className="hidden sm:inline">{currentUser.name}</span>
                <MemberTierSeal
                  tier={(currentUser.membershipTier as MembershipTier) || 'founding'}
                  compact
                />
              </button>
              <button onClick={() => setCurrentUser(null)} className="p-2 text-[#A65B45] hover:bg-[#A65B45]/10 rounded-lg" title="Sair">
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setUserModalTab('history');
                  setUserHistoryOpen(true);
                }}
                className="px-2 py-1.5 rounded-xl bg-[#263B32]/8 dark:bg-white/10 text-[#263B32] dark:text-white hover:bg-[#263B32]/15 dark:hover:bg-white/20 transition flex items-center gap-1.5 whitespace-nowrap"
                title="Meu Perfil · Membro Fundador e Histórico de Interações"
                aria-label="Abrir perfil Membro Fundador e histórico de interações e chamadas"
              >
                <MemberTierSeal tier="founding" compact />
                <History className="w-4 h-4 shrink-0" />
              </button>
              <button onClick={() => setAuthModal('login')} className="px-3 py-2 text-xs font-medium text-[#263B32] dark:text-white hover:bg-[#263B32]/5 dark:hover:bg-white/10 rounded-lg whitespace-nowrap hidden sm:inline-flex">
                Entrar
              </button>
              <button onClick={() => setAuthModal('register_client')} className="px-4 py-2 text-xs font-medium text-white bg-[#A65B45] rounded-lg hover:bg-[#A65B45]/90 transition whitespace-nowrap shadow-sm">
                Cadastrar
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden p-2 rounded-xl bg-[#263B32]/10 dark:bg-white/10 text-[#263B32] dark:text-white hover:bg-[#263B32]/20 transition"
            aria-label="Abrir menu de navegação"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {mobileMenuOpen && (
        <div className="lg:hidden sticky top-[65px] z-30 bg-[#F5EFE6]/98 dark:bg-[#1A2621]/98 backdrop-blur-md border-b border-[#263B32]/10 dark:border-white/10 px-6 py-3 flex flex-wrap gap-2 shadow-sm">
          {[
            { id: 'home', label: 'Início' },
            { id: 'catalog', label: 'Catálogo' },
            { id: 'favorites', label: `Favoritos (${favorites.length})` },
            { id: 'bookings', label: 'Reservas' },
            { id: 'safety', label: 'Segurança' },
            ...(currentUser?.role === 'admin' ? [{ id: 'admin', label: 'Painel Admin' }] : [])
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                navigateTab(item.id as any);
                setMobileMenuOpen(false);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition flex items-center gap-1.5 ${
                currentTab === item.id
                  ? 'bg-[#A65B45] text-white'
                  : 'bg-white/80 dark:bg-[#263B32] text-[#263B32] dark:text-[#E8BFA7]'
              }`}
            >
              {item.id === 'favorites' && (
                <Heart className={`w-3.5 h-3.5 ${currentTab === 'favorites' ? 'fill-white text-white' : 'fill-[#A65B45] text-[#A65B45]'}`} />
              )}
              {item.label}
            </button>
          ))}
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 overflow-x-hidden">
        <div key={currentTab} className={tabAnimClass}>
        {currentTab === 'home' && (
          <div>
            <section className="px-6 lg:px-16 pt-8 pb-4 max-w-7xl mx-auto">
              <div className="relative rounded-3xl overflow-hidden shadow-xl border border-[#263B32]/15 dark:border-white/10 bg-[#263B32] min-h-[340px] sm:min-h-[420px] lg:aspect-video lg:max-h-[540px] w-full flex flex-col justify-end">
                {!bannerImgError ? (
                  <img
                    src={festiveBannerImg}
                    alt="Banner promocional festivo Laços destacando encontros e amizades no Brasil"
                    className="absolute inset-0 w-full h-full object-cover object-center"
                    referrerPolicy="no-referrer"
                    onError={() => setBannerImgError(true)}
                  />
                ) : (
                  <div className="absolute inset-0 w-full h-full bg-gradient-to-br from-[#263B32] via-[#435B50] to-[#A65B45] flex items-center justify-center">
                    <Users className="w-16 h-16 text-[#E8BFA7]/40" />
                  </div>
                )}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/15"
                />
                <div className="relative z-10 p-6 sm:p-8 lg:p-10 flex flex-col lg:flex-row lg:items-end justify-between gap-5 text-white">
                  <div className="max-w-2xl space-y-2">
                    <p className="text-xs sm:text-sm font-medium text-[#E8BFA7] tracking-wide">
                      Temporada Festiva · Encontros &amp; Amizades no Brasil
                    </p>
                    <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold leading-tight text-balance">
                      Brinde às conexões reais em todo o Brasil.
                    </h2>
                    <p className="text-sm sm:text-base text-white/85 leading-relaxed max-w-xl">
                      De jantares especiais a passeios culturais e celebrações entre amigos, encontre companhia verificada para viver momentos inesquecíveis.
                    </p>
                  </div>
                  <div className="shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedDept('social');
                        navigateTab('catalog');
                      }}
                      className="px-5 py-3 bg-[#A65B45] hover:bg-[#b8674f] text-white text-sm font-semibold rounded-xl transition shadow-lg inline-flex items-center gap-2 whitespace-nowrap shrink-0"
                    >
                      <Users className="w-4 h-4" />
                      Explorar Encontros no Catálogo
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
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
                  <button onClick={() => navigateTab('catalog')} className="px-6 py-3 bg-[#A65B45] text-white font-medium rounded-xl hover:bg-[#A65B45]/90 transition shadow-md flex items-center gap-2">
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
                    { id: 'conversation', title: '01. Conversas por Áudio e Vídeo', desc: 'Trocas enriquecedoras, apoio amigável e escuta ativa com especialistas.', icon: MessageSquare, count: (allCatalogProfessionals.length > 0 ? allCatalogProfessionals : professionals).filter(p => p.department === 'conversation').length },
                    { id: 'social', title: '02. Companhia Social e Encontros', desc: 'Acompanhamento elegante para jantares, cinema, teatro e eventos culturais.', icon: Users, count: (allCatalogProfessionals.length > 0 ? allCatalogProfessionals : professionals).filter(p => p.department === 'social').length },
                    { id: 'friends', title: '03. Amigos para Passeios e Atividades', desc: 'Companhia para trilhas, museus, viagens curtas e prática de hobbies.', icon: Compass, count: (allCatalogProfessionals.length > 0 ? allCatalogProfessionals : professionals).filter(p => p.department === 'friends').length },
                    { id: 'family', title: '04. Representação Familiar por Adultos', desc: 'Adultos qualificados para atuar como figuras parentais em reuniões e almoços.', icon: Home, count: (allCatalogProfessionals.length > 0 ? allCatalogProfessionals : professionals).filter(p => p.department === 'family').length },
                    { id: 'events', title: '05. Convidados para Eventos', desc: 'Presença distinta para casamentos, festas, coquetéis e premiações.', icon: Calendar, count: (allCatalogProfessionals.length > 0 ? allCatalogProfessionals : professionals).filter(p => p.department === 'events').length },
                    { id: 'corporate', title: '06. Companhia Corporativa', desc: 'Networking, acompanhamento em feiras e recepção de clientes com elegância.', icon: Briefcase, count: (allCatalogProfessionals.length > 0 ? allCatalogProfessionals : professionals).filter(p => p.department === 'corporate').length }
                  ].map(cat => {
                    const IconComponent = cat.icon;
                    return (
                      <div
                        key={cat.id}
                        onClick={() => { setSelectedDept(cat.id); navigateTab('catalog'); }}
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

            <div className="mb-8 bg-white dark:bg-[#263B32] p-4 rounded-2xl border border-[#263B32]/10 dark:border-white/10 shadow-sm transition-colors space-y-3.5">
              {/* Row 1: Search, Gender Preference, IBGE City & Multi-Language Filter */}
              <div className="flex flex-col xl:flex-row gap-3 items-stretch xl:items-center justify-between">
                <div className="relative flex-1 min-w-[220px] xl:max-w-sm">
                  <Search className="absolute left-3.5 top-3 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Pesquisar profissionais, cidades..."
                    value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 text-sm bg-[#F5EFE6] dark:bg-[#1A2621] text-[#263B32] dark:text-white rounded-xl border border-transparent focus:border-[#A65B45] focus:outline-none"
                  />
                </div>

                <div className="flex items-center gap-2.5 flex-wrap justify-between xl:justify-end">
                  {/* Preferred Gender Segmented Filter */}
                  <div
                    className="flex items-center gap-1 bg-[#F5EFE6] dark:bg-[#1A2621] p-1 rounded-xl border border-[#263B32]/15 dark:border-white/15"
                    role="group"
                    aria-label="Filtro por gênero de preferência"
                  >
                    <span className="text-[11px] font-semibold text-[#263B32]/65 dark:text-[#E8BFA7]/75 px-2 hidden sm:inline whitespace-nowrap">
                      Gênero:
                    </span>
                    {[
                      { id: 'all', label: 'Todos' },
                      { id: 'female', label: 'Feminino' },
                      { id: 'male', label: 'Masculino' }
                    ].map((opt) => {
                      const source = allCatalogProfessionals.length > 0 ? allCatalogProfessionals : professionals;
                      const count = opt.id === 'all'
                        ? source.length
                        : source.filter((p) => p.gender === opt.id).length;
                      const active = selectedGender === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setSelectedGender(opt.id as 'all' | 'female' | 'male')}
                          className={`px-2.5 py-1.5 rounded-lg text-xs font-medium transition whitespace-nowrap flex items-center gap-1 ${
                            active
                              ? 'bg-[#A65B45] text-white shadow-xs'
                              : 'text-[#263B32] dark:text-[#E8BFA7] hover:text-[#A65B45] dark:hover:text-white'
                          }`}
                        >
                          <span>{opt.label}</span>
                          <span className={`text-[10px] tabular-nums ${active ? 'text-white/80' : 'text-gray-400'}`}>
                            ({count})
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {selectedIbgeCode === 'all' ? (
                    <button
                      onClick={() => setCityPickerOpen(true)}
                      className="flex items-center gap-2 px-3.5 py-2 text-xs bg-[#F5EFE6] dark:bg-[#1A2621] text-[#263B32] dark:text-white rounded-xl border border-[#263B32]/20 dark:border-white/20 hover:border-[#A65B45] hover:bg-[#A65B45]/5 transition font-medium shadow-sm group whitespace-nowrap"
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
                        className="flex items-center gap-2 px-3.5 py-2 text-xs bg-[#A65B45] text-white rounded-xl font-medium shadow-sm hover:bg-[#A65B45]/90 transition whitespace-nowrap"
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

                  <LanguageMultiSelect
                    options={languageOptions}
                    selectedLanguages={selectedLanguages}
                    onChangeSelected={setSelectedLanguages}
                    matchMode={languageMatchMode}
                    onChangeMatchMode={setLanguageMatchMode}
                    bilingualOnly={bilingualOnly}
                    onChangeBilingualOnly={setBilingualOnly}
                    minFluency={minFluency}
                    onChangeMinFluency={setMinFluency}
                  />
                </div>
              </div>

              {/* Row 2: Official Category Filter Pills + Quick Online/Offline Availability Filter */}
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pt-2 border-t border-[#263B32]/8 dark:border-white/10">
                <div className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0">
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

                {/* Quick Online / Offline Status Filter */}
                <div
                  className="flex items-center gap-1 bg-[#F5EFE6] dark:bg-[#1A2621] p-1 rounded-xl border border-[#263B32]/15 dark:border-white/15 self-start lg:self-auto shrink-0"
                  role="group"
                  aria-label="Filtro rápido de status online ou offline"
                >
                  <span className="text-[11px] font-semibold text-[#263B32]/65 dark:text-[#E8BFA7]/75 px-2 whitespace-nowrap">
                    Atendimento:
                  </span>
                  {[
                    { id: 'all', label: 'Todos' },
                    { id: 'online', label: 'Online Agora' },
                    { id: 'offline', label: 'Offline' }
                  ].map((opt) => {
                    const source = allCatalogProfessionals.length > 0 ? allCatalogProfessionals : professionals;
                    const count = opt.id === 'all'
                      ? source.length
                      : source.filter((p) => (p.onlineStatus || 'online') === opt.id).length;
                    const active = selectedOnlineStatus === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setSelectedOnlineStatus(opt.id as 'all' | 'online' | 'offline')}
                        className={`px-2.5 py-1.5 rounded-lg text-xs font-medium transition whitespace-nowrap flex items-center gap-1 ${
                          active
                            ? opt.id === 'online'
                              ? 'bg-emerald-600 text-white shadow-xs'
                              : 'bg-[#435B50] text-white shadow-xs'
                            : 'text-[#263B32] dark:text-[#E8BFA7] hover:text-[#A65B45] dark:hover:text-white'
                        }`}
                      >
                        <span>{opt.label}</span>
                        <span className={`text-[10px] tabular-nums ${active ? 'text-white/85' : 'text-gray-400'}`}>
                          ({count})
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Row 3: Quick Time-of-Day, Age Range & Height Filters */}
              <div className="pt-3 border-t border-[#263B32]/10 dark:border-white/10 flex flex-wrap items-center justify-between gap-2.5">
                <div
                  className="flex items-center gap-1 bg-[#F5EFE6] dark:bg-[#1A2621] p-1 rounded-xl border border-[#263B32]/15 dark:border-white/15 overflow-x-auto"
                  role="group"
                  aria-label="Filtro rápido por período do dia"
                >
                  <span className="text-[11px] font-semibold text-[#263B32]/65 dark:text-[#E8BFA7]/75 px-2 whitespace-nowrap">
                    Período:
                  </span>
                  {[
                    { id: 'all', label: 'Todos', hint: '', icon: Clock },
                    { id: 'morning', label: 'Manhã', hint: '08h–12h', icon: Sunrise },
                    { id: 'afternoon', label: 'Tarde', hint: '12h–18h', icon: Sun },
                    { id: 'evening', label: 'Noite', hint: '18h–22h', icon: Moon }
                  ].map((opt) => {
                    const source = allCatalogProfessionals.length > 0 ? allCatalogProfessionals : professionals;
                    const count = opt.id === 'all'
                      ? source.length
                      : source.filter((p) => (p.availablePeriods || ['morning', 'afternoon', 'evening']).includes(opt.id as 'morning' | 'afternoon' | 'evening')).length;
                    const active = selectedPeriod === opt.id;
                    const Icon = opt.icon;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setSelectedPeriod(opt.id as 'all' | 'morning' | 'afternoon' | 'evening')}
                        className={`px-2.5 py-1.5 rounded-lg text-xs font-medium transition whitespace-nowrap flex items-center gap-1.5 shrink-0 ${
                          active
                            ? 'bg-[#A65B45] text-white shadow-xs'
                            : 'text-[#263B32] dark:text-[#E8BFA7] hover:text-[#A65B45] dark:hover:text-white'
                        }`}
                        title={opt.hint ? `${opt.label} (${opt.hint})` : 'Qualquer período do dia'}
                      >
                        <Icon className="w-3.5 h-3.5 shrink-0" />
                        <span>{opt.label}</span>
                        <span className={`text-[10px] tabular-nums ${active ? 'text-white/85' : 'text-gray-400'}`}>
                          ({count})
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div
                  className="flex items-center gap-1 bg-[#F5EFE6] dark:bg-[#1A2621] p-1 rounded-xl border border-[#263B32]/15 dark:border-white/15 overflow-x-auto"
                  role="group"
                  aria-label="Filtro rápido por faixa etária"
                >
                  <span className="text-[11px] font-semibold text-[#263B32]/65 dark:text-[#E8BFA7]/75 px-2 whitespace-nowrap">
                    Faixa Etária:
                  </span>
                  {[
                    { id: 'all', label: 'Todas' },
                    { id: '20-30', label: '20–30' },
                    { id: '30-45', label: '30–45' },
                    { id: '45+', label: '45+ anos' }
                  ].map((opt) => {
                    const source = allCatalogProfessionals.length > 0 ? allCatalogProfessionals : professionals;
                    const count = opt.id === 'all'
                      ? source.length
                      : source.filter((p) => {
                          const age = p.age ?? 32;
                          if (opt.id === '20-30') return age >= 20 && age <= 30;
                          if (opt.id === '30-45') return age > 30 && age <= 45;
                          return age > 45;
                        }).length;
                    const active = selectedAgeRange === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setSelectedAgeRange(opt.id as 'all' | '20-30' | '30-45' | '45+')}
                        className={`px-2.5 py-1.5 rounded-lg text-xs font-medium transition whitespace-nowrap flex items-center gap-1.5 shrink-0 ${
                          active
                            ? 'bg-[#263B32] dark:bg-[#A65B45] text-white shadow-xs'
                            : 'text-[#263B32] dark:text-[#E8BFA7] hover:text-[#A65B45] dark:hover:text-white'
                        }`}
                      >
                        <span>{opt.label}</span>
                        <span className={`text-[10px] tabular-nums ${active ? 'text-white/85' : 'text-gray-400'}`}>
                          ({count})
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div
                  className="flex items-center gap-1 bg-[#F5EFE6] dark:bg-[#1A2621] p-1 rounded-xl border border-[#263B32]/15 dark:border-white/15 overflow-x-auto"
                  role="group"
                  aria-label="Filtro rápido por faixa de altura"
                >
                  <span className="text-[11px] font-semibold text-[#263B32]/65 dark:text-[#E8BFA7]/75 px-2 whitespace-nowrap flex items-center gap-1">
                    <Ruler className="w-3 h-3 shrink-0 text-[#A65B45] dark:text-[#E8BFA7]" />
                    Altura:
                  </span>
                  {[
                    { id: 'all', label: 'Todas' },
                    { id: 'under168', label: 'Até 1,67m' },
                    { id: '168-179', label: '1,68–1,79m' },
                    { id: '180+', label: '1,80m+' }
                  ].map((opt) => {
                    const source = allCatalogProfessionals.length > 0 ? allCatalogProfessionals : professionals;
                    const count = opt.id === 'all'
                      ? source.length
                      : source.filter((p) => {
                          const h = p.heightCm ?? 170;
                          if (opt.id === 'under168') return h < 168;
                          if (opt.id === '168-179') return h >= 168 && h <= 179;
                          return h >= 180;
                        }).length;
                    const active = selectedHeightRange === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setSelectedHeightRange(opt.id as 'all' | 'under168' | '168-179' | '180+')}
                        className={`px-2.5 py-1.5 rounded-lg text-xs font-medium transition whitespace-nowrap flex items-center gap-1.5 shrink-0 ${
                          active
                            ? 'bg-[#435B50] dark:bg-[#A65B45] text-white shadow-xs'
                            : 'text-[#263B32] dark:text-[#E8BFA7] hover:text-[#A65B45] dark:hover:text-white'
                        }`}
                      >
                        <span>{opt.label}</span>
                        <span className={`text-[10px] tabular-nums ${active ? 'text-white/85' : 'text-gray-400'}`}>
                          ({count})
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Row 4: Thematic Encounter Preference Selector */}
              <div className="pt-3 border-t border-[#263B32]/10 dark:border-white/10 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold text-[#263B32]/70 dark:text-[#E8BFA7]/80">
                    Preferências temáticas de encontro:
                  </span>
                  {selectedThemes.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setSelectedThemes([])}
                      className="text-[11px] font-semibold text-[#A65B45] dark:text-[#E8BFA7] hover:underline flex items-center gap-1 whitespace-nowrap"
                    >
                      <X className="w-3 h-3" />
                      Limpar temas ({selectedThemes.length})
                    </button>
                  )}
                </div>
                <div
                  className="flex items-center gap-2 overflow-x-auto pb-0.5"
                  role="group"
                  aria-label="Seletor de preferências temáticas de encontro"
                >
                  {ENCOUNTER_THEME_OPTIONS.map((theme) => {
                    const source = allCatalogProfessionals.length > 0 ? allCatalogProfessionals : professionals;
                    const count = source.filter(
                      (p) => Array.isArray(p.encounterThemes) && p.encounterThemes.includes(theme.id)
                    ).length;
                    const active = selectedThemes.includes(theme.id);
                    const Icon = theme.icon;
                    return (
                      <button
                        key={theme.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() =>
                          setSelectedThemes((prev) =>
                            prev.includes(theme.id)
                              ? prev.filter((id) => id !== theme.id)
                              : [...prev, theme.id]
                          )
                        }
                        title={theme.fullLabel}
                        className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition-all whitespace-nowrap shrink-0 flex items-center gap-1.5 ${
                          active
                            ? 'bg-[#A65B45] border-[#A65B45] text-white shadow-xs'
                            : 'bg-[#F5EFE6] dark:bg-[#1A2621] border-[#263B32]/15 dark:border-white/15 text-[#263B32] dark:text-[#E8BFA7] hover:border-[#A65B45]/60 hover:text-[#A65B45] dark:hover:text-white'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5 shrink-0" />
                        <span>{theme.label}</span>
                        <span className={`text-[10px] tabular-nums ${active ? 'text-white/85' : 'text-gray-400'}`}>
                          ({count})
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Row 5: Geographic Radius Filter (km from user location) */}
              <div className="pt-3 border-t border-[#263B32]/10 dark:border-white/10 space-y-2.5">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-2.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[11px] font-semibold text-[#263B32]/70 dark:text-[#E8BFA7]/80 flex items-center gap-1.5 whitespace-nowrap">
                      <Navigation className="w-3.5 h-3.5 text-[#A65B45] dark:text-[#E8BFA7]" />
                      Raio geográfico (km):
                    </span>
                    <button
                      type="button"
                      onClick={handleUseCurrentLocation}
                      disabled={geoLoading}
                      className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition flex items-center gap-1.5 whitespace-nowrap disabled:opacity-60 ${
                        userCoords?.source === 'gps'
                          ? 'bg-[#263B32] border-[#263B32] text-white dark:bg-[#A65B45] dark:border-[#A65B45]'
                          : 'bg-[#F5EFE6] dark:bg-[#1A2621] border-[#263B32]/15 dark:border-white/15 text-[#263B32] dark:text-[#E8BFA7] hover:border-[#A65B45]'
                      }`}
                    >
                      {geoLoading ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin shrink-0" />
                      ) : (
                        <LocateFixed className="w-3.5 h-3.5 shrink-0" />
                      )}
                      {geoLoading ? 'Obtendo localização...' : 'Usar minha localização'}
                    </button>

                    {userCoords && (
                      <button
                        type="button"
                        onClick={() => {
                          setUserCoords(null);
                          setMaxRadiusKm(0);
                          setGeoError('');
                        }}
                        className="text-[11px] font-semibold text-[#A65B45] dark:text-[#E8BFA7] hover:underline flex items-center gap-1 whitespace-nowrap"
                      >
                        <X className="w-3 h-3" />
                        Limpar ({userCoords.label})
                      </button>
                    )}
                  </div>

                  {/* Quick Reference City Origins */}
                  <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
                    <span className="text-[10px] font-medium text-[#263B32]/55 dark:text-[#E8BFA7]/60 whitespace-nowrap">
                      Referência:
                    </span>
                    {cities.slice(0, 5).map((city) => {
                      const active = userCoords?.source === 'city' && userCoords.label === `${city.name}, ${city.state}`;
                      return (
                        <button
                          key={city.id}
                          type="button"
                          onClick={() => handleSelectReferenceCity(city)}
                          className={`px-2 py-1 rounded-lg text-[11px] font-medium border transition whitespace-nowrap shrink-0 ${
                            active
                              ? 'bg-[#263B32] border-[#263B32] text-white dark:bg-[#A65B45] dark:border-[#A65B45]'
                              : 'bg-white/70 dark:bg-[#1A2621] border-[#263B32]/12 dark:border-white/12 text-[#263B32]/80 dark:text-[#E8BFA7]/85 hover:border-[#A65B45]/60'
                          }`}
                        >
                          {city.name}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {geoError && (
                  <p className="text-[11px] text-amber-800 dark:text-amber-300 bg-amber-50/80 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-700/50 rounded-lg px-3 py-1.5">
                    {geoError}
                  </p>
                )}

                {userCoords && (
                  <div className="flex flex-col sm:flex-row sm:items-center gap-3 pt-1">
                    <div
                      className="flex items-center gap-1 bg-[#F5EFE6] dark:bg-[#1A2621] p-1 rounded-xl border border-[#263B32]/15 dark:border-white/15 overflow-x-auto shrink-0"
                      role="group"
                      aria-label="Distância máxima em quilômetros"
                    >
                      {[
                        { value: 0, label: 'Todos' },
                        { value: 10, label: '10 km' },
                        { value: 25, label: '25 km' },
                        { value: 100, label: '100 km' },
                        { value: 500, label: '500 km' }
                      ].map((opt) => (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => setMaxRadiusKm(opt.value)}
                          className={`px-2.5 py-1 rounded-lg text-[11px] font-medium transition whitespace-nowrap tabular-nums ${
                            maxRadiusKm === opt.value
                              ? 'bg-[#A65B45] text-white shadow-xs'
                              : 'text-[#263B32] dark:text-[#E8BFA7] hover:text-[#A65B45] dark:hover:text-white'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>

                    <div className="flex-1 flex items-center gap-3 min-w-[180px]">
                      <input
                        type="range"
                        min={5}
                        max={1500}
                        step={5}
                        value={maxRadiusKm === 0 ? 1500 : maxRadiusKm}
                        onChange={(e) => {
                          const v = Number(e.target.value);
                          setMaxRadiusKm(v >= 1500 ? 0 : v);
                        }}
                        aria-label="Ajustar raio máximo em quilômetros"
                        className="w-full accent-[#A65B45] cursor-pointer"
                      />
                      <span className="text-xs font-semibold text-[#263B32] dark:text-[#E8BFA7] tabular-nums whitespace-nowrap min-w-[78px] text-right">
                        {maxRadiusKm === 0 ? 'Sem limite' : `Até ${maxRadiusKm} km`}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {(selectedLanguages.length > 0 || bilingualOnly || minFluency !== 'all') && (
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4 px-4 py-2.5 rounded-xl bg-[#435B50]/8 dark:bg-[#435B50]/25 border border-[#435B50]/20 dark:border-white/10 text-xs">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-semibold text-[#435B50] dark:text-[#E8BFA7] flex items-center gap-1.5">
                    <Globe className="w-3.5 h-3.5" />
                    Idiomas ({languageMatchMode === 'all' ? 'Fala todos' : 'Qualquer um'}):
                  </span>
                  {minFluency !== 'all' && (
                    <button
                      type="button"
                      onClick={() => setMinFluency('all')}
                      className="px-2.5 py-1 rounded-lg bg-[#263B32] dark:bg-[#A65B45] text-white font-medium flex items-center gap-1 hover:opacity-90 transition"
                    >
                      Fluência: {FLUENCY_OPTIONS.find((f) => f.id === minFluency)?.label || minFluency} <X className="w-3 h-3" />
                    </button>
                  )}
                  {bilingualOnly && (
                    <button
                      type="button"
                      onClick={() => setBilingualOnly(false)}
                      className="px-2.5 py-1 rounded-lg bg-[#435B50] text-white font-medium flex items-center gap-1 hover:bg-[#435B50]/85 transition"
                    >
                      Bilíngues (2+) <X className="w-3 h-3" />
                    </button>
                  )}
                  {selectedLanguages.map((lang) => (
                    <button
                      key={lang}
                      type="button"
                      onClick={() => setSelectedLanguages((prev) => prev.filter((l) => l !== lang))}
                      className="px-2.5 py-1 rounded-lg bg-[#A65B45] text-white font-medium flex items-center gap-1 hover:bg-[#A65B45]/85 transition"
                    >
                      {lang} <X className="w-3 h-3" />
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedLanguages([]);
                    setMinFluency('all');
                    setBilingualOnly(false);
                  }}
                  className="text-[11px] font-semibold text-[#A65B45] dark:text-[#E8BFA7] hover:underline whitespace-nowrap"
                >
                  Limpar idiomas
                </button>
              </div>
            )}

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

            {compareNotice && (
              <div className="mb-6 p-3.5 rounded-xl bg-amber-50 dark:bg-amber-950/50 border border-amber-300 dark:border-amber-700 text-amber-900 dark:text-amber-200 text-xs font-medium flex items-center justify-between">
                <span>{compareNotice}</span>
                <button type="button" onClick={() => setCompareNotice('')} className="text-xs font-bold px-2">✕</button>
              </div>
            )}

            {catalogLoading ? (
              <CatalogSkeletons count={6} />
            ) : filteredProfessionals.length === 0 ? (
              <div className="text-center py-16 bg-white dark:bg-[#263B32] rounded-2xl border border-[#263B32]/10 dark:border-white/10">
                <p className="text-lg font-medium text-[#263B32] dark:text-white">Nenhum profissional encontrado para os filtros selecionados.</p>
                <button
                  onClick={() => {
                    setSelectedDept('all');
                    setSelectedGender('all');
                    setSelectedOnlineStatus('all');
                    setSelectedPeriod('all');
                    setSelectedAgeRange('all');
                    setSelectedHeightRange('all');
                    setSelectedThemes([]);
                    setMaxRadiusKm(0);
                    setSelectedLanguages([]);
                    setMinFluency('all');
                    setLanguageMatchMode('all');
                    setBilingualOnly(false);
                    setSelectedIbgeCode('all');
                    setMinPrice(0);
                    setMaxPrice(500);
                    setSearchQuery('');
                  }}
                  className="mt-4 px-4 py-2 bg-[#A65B45] text-white text-xs font-medium rounded-lg"
                >
                  Limpar Todos os Filtros
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredProfessionals.map(prof => {
                  const isFav = favorites.includes(prof.id);
                  const isCompared = compareIds.includes(prof.id);
                  const fiveStarCount = prof.fiveStarReviews ?? 0;
                  const isEliteFiveStar = fiveStarCount > 50;
                  return (
                    <div
                      key={prof.id}
                      className={`group bg-white dark:bg-[#263B32] rounded-2xl border shadow-sm hover:shadow-[0_22px_45px_-12px_rgba(166,91,69,0.22)] dark:hover:shadow-[0_22px_45px_-12px_rgba(0,0,0,0.7)] hover:border-[#A65B45]/50 hover:ring-2 hover:ring-[#A65B45]/15 transform hover:-translate-y-2.5 transition-all duration-300 ease-out flex flex-col relative ${
                        isEliteFiveStar
                          ? 'border-amber-400/70 dark:border-amber-500/50 ring-1 ring-amber-300/40 dark:ring-amber-500/20'
                          : 'border-[#263B32]/10 dark:border-white/10'
                      }`}
                    >
                      <FavoriteHeartButton
                        isFav={isFav}
                        justFavorited={justFavoritedId === prof.id}
                        onClick={(e) => toggleFavorite(prof.id, e)}
                      />

                      <div
                        className="relative h-64 bg-gray-200 dark:bg-gray-800 overflow-hidden rounded-t-2xl cursor-pointer"
                        onClick={async () => {
                          const res = await fetch(`/api/professionals/${prof.id}`);
                          const data = await res.json();
                          setSelectedProfileDetails(data);
                        }}
                        title={`Ver perfil completo e selo de verificação de ${prof.name}`}
                      >
                        <img
                          src={prof.avatar}
                          alt={prof.name}
                          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-108 group-hover:brightness-[1.03]"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60 group-hover:opacity-30 transition-opacity duration-300 pointer-events-none" />
                        <div className="absolute top-3 left-3 flex flex-col items-start gap-1.5">
                          {isSuperAnfitriao(prof) && (
                            <SuperAnfitriaoBadge
                              completedSessions={prof.completedSessions}
                              rating={prof.rating}
                              variant="card"
                            />
                          )}
                          {isSuperhost(prof) ? (
                            <SuperhostBadge
                              responseTimeMinutes={prof.responseTimeMinutes}
                              responseTime={prof.responseTime}
                              variant="card"
                            />
                          ) : !isSuperAnfitriao(prof) ? (
                            <span className="inline-flex bg-[#263B32]/85 backdrop-blur-md text-white text-xs px-2.5 py-1 rounded-full font-medium shadow-xs">
                              {prof.badge}
                            </span>
                          ) : null}
                        </div>
                        <div className="absolute bottom-3 right-3 bg-white/95 dark:bg-black/85 backdrop-blur-md text-[#263B32] dark:text-white text-xs px-2.5 py-1 rounded-full font-bold flex items-center gap-1 shadow-md tabular-nums">
                          <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                          <span>{prof.rating.toFixed(2)}</span>
                          <span className="text-gray-400 font-normal">({prof.reviewCount})</span>
                        </div>
                      </div>

                      <div className="p-6 flex-1 flex flex-col">
                        <div className="flex items-start justify-between gap-2">
                          <button
                            type="button"
                            onClick={async () => {
                              const res = await fetch(`/api/professionals/${prof.id}`);
                              const data = await res.json();
                              setSelectedProfileDetails(data);
                            }}
                            className="text-lg font-serif font-bold text-[#263B32] dark:text-white group-hover:text-[#A65B45] dark:group-hover:text-[#E8BFA7] transition-colors duration-200 text-left hover:underline"
                          >
                            {prof.name}
                          </button>
                          {prof.verified && (
                            <VerifiedIdentitySeal variant="compact" internalStaff={prof.internalStaff} />
                          )}
                        </div>
                        <p className="text-xs text-[#A65B45] dark:text-[#E8BFA7] font-medium mt-0.5">{prof.departmentLabel}</p>
                        {isEliteFiveStar && (
                          <div
                            className="mt-2.5 px-3 py-1.5 rounded-lg bg-gradient-to-r from-amber-50 via-yellow-50/80 to-amber-50 dark:from-amber-950/60 dark:via-yellow-950/40 dark:to-amber-950/60 border border-amber-300/80 dark:border-amber-500/40 flex items-center justify-between gap-2 text-amber-900 dark:text-amber-200"
                            title={`${prof.name} possui ${fiveStarCount} avaliações máximas de 5 estrelas`}
                          >
                            <span className="flex items-center gap-1.5 text-[11px] font-bold whitespace-nowrap">
                              <Award className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 shrink-0" />
                              Excelência 5 Estrelas
                            </span>
                            <span className="text-[11px] font-semibold tabular-nums text-amber-800 dark:text-amber-300 whitespace-nowrap">
                              {fiveStarCount}+ notas 5★
                            </span>
                          </div>
                        )}
                        <p className="text-sm text-[#263B32]/70 dark:text-[#E8BFA7]/80 mt-3 line-clamp-2">{prof.bio}</p>

                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {prof.languages.map((lang, idx) => {
                            const levelKey = prof.languageProficiency?.[lang];
                            const levelLabel = levelKey ? FLUENCY_LABEL_MAP[levelKey] : '';
                            return (
                              <span
                                key={idx}
                                className="text-[10px] bg-[#E8BFA7]/30 dark:bg-white/10 text-[#263B32] dark:text-white px-2 py-0.5 rounded-md font-medium"
                              >
                                🌐 {lang}{levelLabel ? ` · ${levelLabel}` : ''}
                              </span>
                            );
                          })}
                        </div>

                        <div className="mt-4 pt-4 border-t border-gray-100 dark:border-white/10 space-y-1.5 text-xs text-gray-500 dark:text-gray-400">
                          <div className="flex items-center justify-between gap-2">
                            <span className="flex items-center gap-1 truncate tabular-nums">
                              <MapPin className="w-3.5 h-3.5 shrink-0" /> {prof.location}
                              {typeof prof.distanceKm === 'number' && (
                                <span className="font-semibold text-[#A65B45] dark:text-[#E8BFA7]">
                                  · {prof.distanceKm.toLocaleString('pt-BR', { minimumFractionDigits: 1, maximumFractionDigits: 1 })} km
                                </span>
                              )}
                            </span>
                            <span
                              className={`font-semibold whitespace-nowrap shrink-0 ${
                                prof.onlineStatus === 'offline'
                                  ? 'text-gray-400 dark:text-gray-500'
                                  : 'text-emerald-700 dark:text-emerald-400'
                              }`}
                            >
                              {prof.onlineStatus === 'offline' ? 'Offline · Agendamento' : 'Online · Imediato'}
                            </span>
                          </div>
                          {(prof.age || prof.heightCm) && (
                            <p className="text-[11px] text-[#263B32]/70 dark:text-[#E8BFA7]/80 flex items-center gap-1.5 tabular-nums">
                              <Ruler className="w-3 h-3 shrink-0 text-[#A65B45] dark:text-[#E8BFA7]" />
                              <span>
                                {[
                                  prof.age ? `${prof.age} anos` : null,
                                  prof.heightCm ? `Altura: ${formatHeightM(prof.heightCm)}` : null
                                ]
                                  .filter(Boolean)
                                  .join(' · ')}
                              </span>
                            </p>
                          )}
                          {prof.availablePeriods && prof.availablePeriods.length > 0 && (
                            <p className="text-[11px] text-[#263B32]/65 dark:text-[#E8BFA7]/70 flex items-center gap-1">
                              <Clock className="w-3 h-3 shrink-0" />
                              <span>
                                Turnos:{' '}
                                {prof.availablePeriods
                                  .map((per) =>
                                    per === 'morning' ? 'Manhã' : per === 'afternoon' ? 'Tarde' : 'Noite'
                                  )
                                  .join(' · ')}
                              </span>
                            </p>
                          )}
                          {prof.encounterThemes && prof.encounterThemes.length > 0 && (
                            <p className="text-[11px] text-[#A65B45]/90 dark:text-[#E8BFA7]/85 flex items-center gap-1 truncate">
                              <Coffee className="w-3 h-3 shrink-0" />
                              <span className="truncate">
                                {prof.encounterThemes
                                  .slice(0, 3)
                                  .map((tid) => ENCOUNTER_THEME_LABEL[tid] || tid)
                                  .join(' · ')}
                              </span>
                            </p>
                          )}
                        </div>

                        <div className="mt-6 pt-4 border-t border-gray-100 dark:border-white/10 space-y-3">
                          <div className="flex items-center justify-between gap-2">
                            <div>
                              <span className="text-xs text-gray-400 dark:text-gray-400 block">Tarifa horária</span>
                              <span className="text-base font-bold text-[#263B32] dark:text-white tabular-nums">{formatPrice(prof.hourlyRate)}</span>
                              {currency !== 'BRL' && (
                                <span className="block text-[10px] text-gray-400 tabular-nums">≈ R$ {prof.hourlyRate},00</span>
                              )}
                            </div>
                            <button
                              type="button"
                              onClick={(e) => toggleCompare(prof.id, e)}
                              className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
                                isCompared
                                  ? 'bg-[#435B50] text-white border-[#435B50] shadow-xs'
                                  : 'bg-[#F5EFE6]/80 dark:bg-white/5 text-[#263B32] dark:text-[#E8BFA7] border-[#263B32]/15 dark:border-white/15 hover:border-[#A65B45]'
                              }`}
                              title={isCompared ? 'Remover da comparação' : 'Selecionar para comparar (até 3)'}
                            >
                              <Scale className="w-3.5 h-3.5" />
                              {isCompared ? 'Selecionado' : 'Comparar'}
                            </button>
                          </div>

                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={async () => {
                                const res = await fetch(`/api/professionals/${prof.id}`);
                                const data = await res.json();
                                setSelectedProfileDetails(data);
                              }}
                              className="p-2.5 bg-[#435B50]/10 dark:bg-white/10 text-[#435B50] dark:text-white rounded-lg hover:bg-[#435B50]/20 transition shrink-0"
                              title="Estatísticas e avaliações"
                              aria-label={`Estatísticas de ${prof.name}`}
                            >
                              <BarChart2 className="w-4 h-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => setChatProf(prof)}
                              className="px-3 py-2.5 bg-[#435B50]/12 dark:bg-[#435B50]/35 text-[#435B50] dark:text-[#E8BFA7] hover:bg-[#435B50] hover:text-white text-xs font-semibold rounded-lg transition whitespace-nowrap flex items-center justify-center gap-1.5"
                              title="Iniciar conversa prévia antes da reserva"
                            >
                              <MessageCircle className="w-3.5 h-3.5" />
                              Chat rápido
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setBookingError('');
                                setSelectedProf(prof);
                              }}
                              className="flex-1 px-4 py-2.5 bg-[#A65B45] text-white text-xs font-medium rounded-lg hover:bg-[#A65B45]/90 transition shadow-sm whitespace-nowrap"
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
          <FavoritesTab
            favoritesList={favoriteProfessionals}
            compareIds={compareIds}
            justFavoritedId={justFavoritedId}
            currency={currency}
            formatPrice={formatPrice}
            onToggleFavorite={toggleFavorite}
            onClearAllFavorites={handleClearAllFavorites}
            onSaveNote={handleSaveFavoriteNote}
            onToggleCompare={toggleCompare}
            onCompareAllFavorites={handleCompareAllFavorites}
            onQuickBook={handleQuickBook}
            onOpenDetails={async (profId) => {
              const res = await fetch(`/api/professionals/${profId}`);
              const data = await res.json();
              setSelectedProfileDetails(data);
            }}
            onOpenChat={(prof) => setChatProf(prof)}
            onExploreCatalog={() => navigateTab('catalog')}
          />
        )}

        {currentTab === 'bookings' && (
          <div className="max-w-5xl mx-auto px-6 lg:px-16 py-12">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <h1 className="text-3xl font-serif font-bold text-[#263B32] dark:text-white">Minhas Reservas & Avaliações</h1>
                <p className="text-sm text-[#263B32]/70 dark:text-[#E8BFA7]/80 mt-1">Acesse suas salas seguras LiveKit e envie avaliações após a conclusão.</p>
              </div>
              <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto">
                <button
                  type="button"
                  onClick={() => {
                    setUserModalTab('history');
                    setUserHistoryOpen(true);
                  }}
                  className="px-4 py-2.5 bg-white dark:bg-[#263B32] text-[#263B32] dark:text-[#E8BFA7] border border-[#263B32]/15 dark:border-white/15 hover:border-[#A65B45] rounded-xl text-xs font-semibold transition flex items-center gap-2 whitespace-nowrap"
                >
                  <History className="w-4 h-4 text-[#A65B45] dark:text-[#E8BFA7]" />
                  Histórico de Interações &amp; Chamadas
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setUserModalTab('transactions');
                    setUserHistoryOpen(true);
                  }}
                  className="px-4 py-2.5 bg-[#A65B45] text-white hover:bg-[#A65B45]/90 rounded-xl text-xs font-semibold transition flex items-center gap-2 whitespace-nowrap shadow-xs"
                >
                  <FileText className="w-4 h-4 shrink-0" />
                  Extrato &amp; Recibos PDF
                </button>
              </div>
            </div>

            <div className="mt-8 space-y-4">
              {bookings.length === 0 ? (
                <div className="bg-white dark:bg-[#263B32] p-8 rounded-2xl text-center border border-[#263B32]/10 dark:border-white/10">
                  <p className="text-gray-600 dark:text-gray-300">Nenhuma reserva realizada.</p>
                  <button onClick={() => navigateTab('catalog')} className="mt-4 px-4 py-2 bg-[#A65B45] text-white text-xs font-medium rounded-lg">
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
                        <span className="text-xl font-bold text-[#263B32] dark:text-white tabular-nums">{formatPrice(b.totalAmount)}</span>
                        {(b.tipAmount ?? 0) > 0 && (
                          <span className="text-[11px] font-medium text-emerald-700 dark:text-emerald-400 block md:text-right tabular-nums">
                            Inclui {formatPrice(b.tipAmount || 0)} de gorjeta
                          </span>
                        )}
                        {currency !== 'BRL' && (
                          <span className="text-[10px] text-gray-400 block md:text-right tabular-nums">Base: R$ {b.totalAmount.toFixed(2)}</span>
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
              <button type="button" onClick={leaveLiveKitCall} className="px-3 py-1.5 bg-[#A65B45] hover:bg-[#A65B45]/90 text-white text-xs font-medium rounded-lg transition">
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

            <SafetyFAQ onOpenSupport={() => setSupportOpen(true)} />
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
        </div>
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
          <div className="bg-white dark:bg-[#1A2621] w-80 sm:w-96 rounded-2xl shadow-2xl border border-[#263B32]/20 dark:border-white/20 flex flex-col h-[480px] overflow-hidden chat-drawer-enter">
            <div className="bg-[#263B32] text-white p-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <MessageCircle className="w-4 h-4 text-[#E8BFA7] shrink-0" />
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
                <div key={idx} className={`flex chat-bubble-enter ${m.sender === 'client' ? 'justify-end' : 'justify-start'}`}>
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
        maxWidthClass="max-w-2xl"
        paddingClass="p-6 sm:p-8"
        transitionPreset="booking"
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
            <form onSubmit={handleCreateBooking} className="space-y-5 modal-content-stagger">
              <div className="pr-8">
                <span className="text-xs font-semibold text-[#A65B45] uppercase tracking-wider">Checkout Seguro Laços</span>
                <div className="flex items-center gap-2.5 flex-wrap mt-1">
                  <h2 className="text-2xl font-serif font-bold text-[#263B32] dark:text-white">Reservar com {cachedSelectedProf.name}</h2>
                  {cachedSelectedProf.verified && (
                    <VerifiedIdentitySeal variant="compact" internalStaff={cachedSelectedProf.internalStaff} />
                  )}
                </div>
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
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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

                {/* Interactive Real-Time Availability Calendar Widget */}
                <AvailabilityCalendar
                  professionalId={cachedSelectedProf.id}
                  professionalName={cachedSelectedProf.name}
                  selectedDate={bookingDate}
                  selectedTime={bookingTime}
                  durationHours={bookingHours}
                  refreshKey={availabilityRefreshKey}
                  onSelectDateTime={(date, time) => {
                    setBookingDate(date);
                    setBookingTime(time);
                    setBookingError('');
                  }}
                />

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

              {/* Optional Tip / Courtesy Bonus Selector */}
              {(() => {
                const baseBRL = cachedSelectedProf.hourlyRate * bookingHours;
                const tipBRL = computeBookingTipBRL(baseBRL);
                const finalTotalBRL = Number((baseBRL + tipBRL).toFixed(2));
                const tipOptions: { id: 'none' | 'percent_10' | 'percent_15' | 'percent_20' | 'custom'; label: string; amountBRL?: number }[] = [
                  { id: 'none', label: 'Sem gorjeta' },
                  { id: 'percent_10', label: '10%', amountBRL: Number((baseBRL * 0.1).toFixed(2)) },
                  { id: 'percent_15', label: '15%', amountBRL: Number((baseBRL * 0.15).toFixed(2)) },
                  { id: 'percent_20', label: '20%', amountBRL: Number((baseBRL * 0.2).toFixed(2)) },
                  { id: 'custom', label: 'Outro valor' }
                ];

                return (
                  <div className="space-y-4">
                    <div className="p-4 rounded-xl bg-[#F5EFE6]/70 dark:bg-white/5 border border-[#263B32]/10 dark:border-white/10 space-y-3">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <label className="text-xs font-semibold text-[#263B32] dark:text-white flex items-center gap-1.5">
                            <Gift className="w-3.5 h-3.5 text-[#A65B45] dark:text-[#E8BFA7]" />
                            Gorjeta ou Bônus de Cortesia (Opcional)
                          </label>
                          <p className="text-[11px] text-[#263B32]/65 dark:text-[#E8BFA7]/75 mt-0.5">
                            100% repassado ao profissional, sem taxa de comissão da plataforma.
                          </p>
                        </div>
                        {tipBRL > 0 && (
                          <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400 whitespace-nowrap tabular-nums">
                            + {formatPrice(tipBRL)}
                          </span>
                        )}
                      </div>

                      <div
                        className="grid grid-cols-2 sm:grid-cols-5 gap-1.5"
                        role="group"
                        aria-label="Selecionar gorjeta ou bônus de cortesia"
                      >
                        {tipOptions.map((opt) => {
                          const isSelected = bookingTipMode === opt.id;
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              onClick={() => setBookingTipMode(opt.id)}
                              className={`px-2.5 py-2 rounded-lg text-xs font-medium border transition flex flex-col items-center justify-center leading-tight ${
                                isSelected
                                  ? 'bg-[#A65B45] text-white border-[#A65B45] shadow-xs'
                                  : 'bg-white dark:bg-[#1A2621] text-[#263B32] dark:text-[#E8BFA7] border-[#263B32]/15 dark:border-white/15 hover:border-[#A65B45]/60'
                              }`}
                            >
                              <span className="whitespace-nowrap font-semibold">{opt.label}</span>
                              {opt.amountBRL !== undefined && (
                                <span className={`text-[10px] mt-0.5 tabular-nums whitespace-nowrap ${isSelected ? 'text-white/90' : 'text-gray-500 dark:text-gray-400'}`}>
                                  {formatPrice(opt.amountBRL)}
                                </span>
                              )}
                            </button>
                          );
                        })}
                      </div>

                      {bookingTipMode === 'custom' && (
                        <div className="flex items-center gap-2 pt-1">
                          <div className="relative flex-1">
                            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-[#263B32]/60 dark:text-[#E8BFA7]/70">
                              {CURRENCY_CONFIG[currency].symbol}
                            </span>
                            <input
                              type="number"
                              min="0"
                              max="10000"
                              step="0.01"
                              inputMode="decimal"
                              placeholder="Ex: 50,00"
                              value={bookingCustomTip}
                              onChange={(e) => setBookingCustomTip(e.target.value)}
                              className="w-full pl-11 pr-3 py-2 bg-white dark:bg-[#1A2621] text-[#263B32] dark:text-white rounded-lg border border-[#263B32]/20 dark:border-white/20 text-xs tabular-nums focus:outline-none focus:border-[#A65B45]"
                            />
                          </div>
                          {bookingCustomTip && (
                            <button
                              type="button"
                              onClick={() => setBookingCustomTip('')}
                              className="px-3 py-2 text-xs font-medium text-[#263B32]/70 dark:text-[#E8BFA7]/80 hover:text-[#A65B45] bg-white dark:bg-[#1A2621] border border-[#263B32]/15 dark:border-white/15 rounded-lg"
                            >
                              Limpar
                            </button>
                          )}
                        </div>
                      )}
                    </div>

                    <div className="bg-white/80 dark:bg-white/5 p-4 rounded-xl border border-[#263B32]/10 dark:border-white/10 space-y-2">
                      <div className="flex items-center justify-between text-xs text-[#263B32]/75 dark:text-gray-300">
                        <span>Serviço ({bookingHours}h × {formatPrice(cachedSelectedProf.hourlyRate)})</span>
                        <span className="tabular-nums font-medium">{formatPrice(baseBRL)}</span>
                      </div>
                      {tipBRL > 0 && (
                        <div className="flex items-center justify-between text-xs text-emerald-700 dark:text-emerald-400">
                          <span>Gorjeta / Bônus de cortesia (100% profissional)</span>
                          <span className="tabular-nums font-semibold">+ {formatPrice(tipBRL)}</span>
                        </div>
                      )}
                      <div className="pt-2 border-t border-[#263B32]/10 dark:border-white/10 flex items-center justify-between">
                        <div>
                          <span className="text-sm font-medium text-[#263B32] dark:text-white block">Total com Split:</span>
                          {currency !== 'BRL' && (
                            <span className="text-[10px] text-gray-500 tabular-nums">Liquidação em BRL: R$ {finalTotalBRL.toFixed(2)}</span>
                          )}
                        </div>
                        <span className="text-xl font-serif font-bold text-[#A65B45] tabular-nums">
                          {formatPrice(finalTotalBRL)}
                        </span>
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <button type="button" onClick={() => setSelectedProf(null)} className="flex-1 px-4 py-3 bg-gray-200 dark:bg-white/10 text-[#263B32] dark:text-white text-xs font-medium rounded-xl">
                        Cancelar
                      </button>
                      <button type="submit" className="flex-1 px-4 py-3 bg-[#A65B45] text-white text-xs font-medium rounded-xl hover:bg-[#A65B45]/90 transition shadow-md">
                        Confirmar &amp; Pagar
                      </button>
                    </div>
                  </div>
                );
              })()}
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
              <div className="relative shrink-0">
                <img
                  src={cachedProfileDetails.avatar}
                  alt={cachedProfileDetails.name}
                  className="w-28 h-28 rounded-2xl object-cover shadow-md border-2 border-[#A65B45]"
                  referrerPolicy="no-referrer"
                />
                {cachedProfileDetails.verified && (
                  <div className="absolute -bottom-2 -right-2">
                    <VerifiedIdentitySeal variant="avatar" internalStaff={cachedProfileDetails.internalStaff} />
                  </div>
                )}
              </div>
              <div className="space-y-1 flex-1 pr-8">
                <div className="flex items-center gap-2 flex-wrap">
                  {isSuperAnfitriao(cachedProfileDetails) && (
                    <SuperAnfitriaoBadge
                      completedSessions={cachedProfileDetails.completedSessions}
                      rating={cachedProfileDetails.rating}
                      variant="detail"
                    />
                  )}
                  {isSuperhost(cachedProfileDetails) ? (
                    <SuperhostBadge
                      responseTimeMinutes={cachedProfileDetails.responseTimeMinutes}
                      responseTime={cachedProfileDetails.responseTime}
                      variant="detail"
                    />
                  ) : !isSuperAnfitriao(cachedProfileDetails) ? (
                    <span className="text-xs bg-[#A65B45] text-white px-2.5 py-0.5 rounded-full font-medium">
                      {cachedProfileDetails.badge}
                    </span>
                  ) : null}
                </div>
                <h2 className="text-2xl font-serif font-bold text-[#263B32] dark:text-white mt-1">
                  {cachedProfileDetails.name}
                </h2>
                <p className="text-xs text-[#A65B45] dark:text-[#E8BFA7] font-semibold">{cachedProfileDetails.departmentLabel}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400 flex flex-wrap items-center gap-x-2 gap-y-0.5 mt-1 tabular-nums">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 shrink-0" /> {cachedProfileDetails.location}
                  </span>
                  {cachedProfileDetails.age && <span>· {cachedProfileDetails.age} anos</span>}
                  {cachedProfileDetails.heightCm && (
                    <span className="inline-flex items-center gap-1">
                      · <Ruler className="w-3 h-3 shrink-0 text-[#A65B45] dark:text-[#E8BFA7]" />
                      {formatHeightM(cachedProfileDetails.heightCm)}
                    </span>
                  )}
                </p>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-[#263B32]/10 dark:border-white/10 space-y-6">
              {cachedProfileDetails.verified && (
                <VerifiedIdentitySeal
                  variant="featured"
                  internalStaff={cachedProfileDetails.internalStaff}
                />
              )}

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
                <div className="flex flex-wrap gap-2.5">
                  <button onClick={() => setSelectedProfileDetails(null)} className="px-4 py-2.5 bg-gray-200 dark:bg-white/10 text-[#263B32] dark:text-white text-xs font-medium rounded-xl">
                    Fechar
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const p = cachedProfileDetails;
                      setSelectedProfileDetails(null);
                      setChatProf(p);
                    }}
                    className="px-4 py-2.5 bg-[#435B50] text-white text-xs font-semibold rounded-xl hover:bg-[#435B50]/90 transition flex items-center gap-1.5 whitespace-nowrap"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    Chat prévio
                  </button>
                  <button
                    onClick={() => {
                      const p = cachedProfileDetails;
                      setSelectedProfileDetails(null);
                      setSelectedProf(p);
                    }}
                    className="px-6 py-2.5 bg-[#A65B45] text-white text-xs font-medium rounded-xl hover:bg-[#A65B45]/90 transition shadow-md whitespace-nowrap"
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

      {/* Quick Pre-Booking Chat Modal */}
      <PreBookingChatModal
        professional={chatProf}
        onClose={() => setChatProf(null)}
        onProceedToBook={(prof) => {
          const fullProf = allKnownProfessionals.find((p) => p.id === prof.id);
          setBookingError('');
          setSelectedProf(fullProf || (prof as Professional));
        }}
        formatPrice={formatPrice}
      />

      {/* User Profile & Interaction/Calls History Modal */}
      <UserHistoryModal
        isOpen={userHistoryOpen}
        onClose={() => setUserHistoryOpen(false)}
        initialTab={userModalTab}
        currentUser={currentUser}
        formatPrice={formatPrice}
        onOpenChatWithProf={(profId) => {
          const found = allKnownProfessionals.find((p) => p.id === profId);
          if (found) setChatProf(found);
        }}
        onBookWithProf={(profId) => {
          const found = allKnownProfessionals.find((p) => p.id === profId);
          if (found) {
            setBookingError('');
            setSelectedProf(found);
          }
        }}
      />

      {/* Floating Comparison Bar (when 1-3 professionals selected) */}
      {compareIds.length > 0 && (currentTab === 'catalog' || currentTab === 'favorites') && (
        <div className="fixed bottom-6 left-4 right-4 sm:left-6 sm:right-auto z-40 max-w-xl bg-[#263B32] dark:bg-[#151F1B] text-[#F5EFE6] px-4 py-3 rounded-2xl shadow-2xl border border-white/15 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex -space-x-2">
              {allKnownProfessionals
                .filter((p) => compareIds.includes(p.id))
                .map((p) => (
                  <img
                    key={p.id}
                    src={p.avatar}
                    alt={p.name}
                    className="w-8 h-8 rounded-full object-cover ring-2 ring-[#263B32]"
                    referrerPolicy="no-referrer"
                  />
                ))}
            </div>
            <div className="text-xs">
              <span className="font-bold block tabular-nums">
                {compareIds.length} de 3 selecionados
              </span>
              <span className="text-[11px] text-[#E8BFA7]">
                {compareIds.length < 2 ? 'Selecione mais 1 para comparar' : 'Pronto para comparar'}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setCompareIds([])}
              className="px-2.5 py-1.5 text-xs text-gray-300 hover:text-white transition"
            >
              Limpar
            </button>
            <button
              type="button"
              onClick={() => setCompareModalOpen(true)}
              className="px-4 py-2 bg-[#A65B45] text-white text-xs font-semibold rounded-xl hover:bg-[#A65B45]/90 transition shadow-sm flex items-center gap-1.5 whitespace-nowrap"
            >
              <Scale className="w-3.5 h-3.5" />
              Comparar ({compareIds.length})
            </button>
          </div>
        </div>
      )}

      {/* Side-by-Side Comparison Modal */}
      <CompareModal
        isOpen={compareModalOpen}
        onClose={() => setCompareModalOpen(false)}
        professionals={allKnownProfessionals.filter((p) => compareIds.includes(p.id))}
        onRemove={(id) => toggleCompare(id)}
        onClearAll={() => setCompareIds([])}
        onSelectToBook={(prof) => {
          setBookingError('');
          setSelectedProf(prof);
        }}
        formatPrice={formatPrice}
        currency={currency}
      />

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
              <li><button onClick={() => navigateTab('catalog')} className="hover:text-white">Conversas por Áudio/Vídeo</button></li>
              <li><button onClick={() => navigateTab('catalog')} className="hover:text-white">Companhia Social</button></li>
              <li><button onClick={() => navigateTab('catalog')} className="hover:text-white">Amigos para Passeios</button></li>
              <li><button onClick={() => navigateTab('catalog')} className="hover:text-white">Representação Familiar</button></li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-[#E8BFA7] mb-3">Governança</h4>
            <ul className="space-y-2 text-xs text-[#F5EFE6]/80 dark:text-[#E8BFA7]/80">
              <li><button onClick={() => navigateTab('safety')} className="hover:text-white">Verificação KYC</button></li>
              <li><button onClick={() => navigateTab('safety')} className="hover:text-white">Conformidade LGPD</button></li>
              <li><button onClick={() => navigateTab('admin')} className="hover:text-white">Painel Enterprise</button></li>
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
