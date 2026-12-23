import express from 'express';
import http from 'http';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const httpServer = http.createServer(app);
  app.use(express.json());

  let users = [
    { id: 'usr-admin', name: 'Administrador Geral', email: 'admin@lacos.com.br', role: 'admin', isVerified: true, mfaEnabled: true, membershipTier: 'founding', createdAt: '2026-01-10' },
    { id: 'usr-client1', name: 'Mariana Ribeiro', email: 'mariana@example.com', role: 'client', isVerified: true, mfaEnabled: false, membershipTier: 'founding', createdAt: '2026-02-14' },
    { id: 'usr-prof1', name: 'Ana Silva', email: 'ana.silva@lacos.com.br', role: 'professional_autonomous', isVerified: true, mfaEnabled: false, membershipTier: 'vip', createdAt: '2026-01-20' },
    { id: 'usr-prof2', name: 'Carlos Eduardo', email: 'carlos.eduardo@lacos.com.br', role: 'professional_internal', isVerified: true, mfaEnabled: false, membershipTier: 'vip', createdAt: '2026-01-22' }
  ];

  let cities = [
    { id: 'cit-1', state: 'SP', region: 'Sudeste', name: 'São Paulo', ibgeCode: '3550308', latitude: -23.5505, longitude: -46.6333, active: true, professionalsCount: 18 },
    { id: 'cit-2', state: 'RJ', region: 'Sudeste', name: 'Rio de Janeiro', ibgeCode: '3304557', latitude: -22.9068, longitude: -43.1729, active: true, professionalsCount: 12 },
    { id: 'cit-3', state: 'PR', region: 'Sul', name: 'Curitiba', ibgeCode: '4106902', latitude: -25.4284, longitude: -49.2733, active: true, professionalsCount: 9 },
    { id: 'cit-4', state: 'MG', region: 'Sudeste', name: 'Belo Horizonte', ibgeCode: '3106200', latitude: -19.9167, longitude: -43.9345, active: true, professionalsCount: 11 },
    { id: 'cit-5', state: 'DF', region: 'Centro-Oeste', name: 'Brasília', ibgeCode: '5300108', latitude: -15.7975, longitude: -47.8919, active: true, professionalsCount: 7 },
    { id: 'cit-6', state: 'RS', region: 'Sul', name: 'Porto Alegre', ibgeCode: '4314902', latitude: -30.0346, longitude: -51.2177, active: true, professionalsCount: 8 },
    { id: 'cit-7', state: 'BA', region: 'Nordeste', name: 'Salvador', ibgeCode: '2927408', latitude: -12.9777, longitude: -38.5016, active: true, professionalsCount: 6 },
    { id: 'cit-8', state: 'SC', region: 'Sul', name: 'Florianópolis', ibgeCode: '4205407', latitude: -27.5954, longitude: -48.548, active: true, professionalsCount: 5 },
    { id: 'cit-9', state: 'CE', region: 'Nordeste', name: 'Fortaleza', ibgeCode: '2304400', latitude: -3.7319, longitude: -38.5267, active: true, professionalsCount: 7 },
    { id: 'cit-10', state: 'SP', region: 'Sudeste', name: 'Campinas', ibgeCode: '3509502', latitude: -22.9099, longitude: -47.0626, active: true, professionalsCount: 4 }
  ];

  let subscriptions = [
    {
      id: 'sub-pix-881',
      clientId: 'usr-client1',
      clientName: 'Mariana Ribeiro',
      professionalId: 'prof-1',
      professionalName: 'Ana Silva',
      serviceName: 'Acompanhamento Semanal Recorrente',
      amount: 600,
      recurrence: 'monthly',
      paymentMethod: 'pix_recorrente',
      pixKey: 'mariana.pix@exemplo.com.br',
      nextBillingDate: '2027-01-28',
      status: 'ativa',
      autoDebitAuthorized: true,
      createdAt: '2026-12-22'
    }
  ];

  let professionals = [
    {
      id: 'prof-1',
      userId: 'usr-prof1',
      name: 'Ana Silva',
      department: 'social',
      departmentLabel: 'Companhia Social e Encontros',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400',
      rating: 4.95,
      reviewCount: 48,
      fiveStarReviews: 45,
      completedSessions: 84,
      hourlyRate: 150,
      age: 27,
      heightCm: 166,
      bio: 'Especialista em eventos sociais, jantares e acompanhamento cultural em São Paulo. Amigável, discreta e culta.',
      verified: true,
      internalStaff: false,
      location: 'São Paulo, SP',
      ibgeCode: '3550308',
      latitude: -23.5649,
      longitude: -46.6693,
      gender: 'female',
      onlineStatus: 'online',
      availablePeriods: ['afternoon', 'evening'],
      encounterThemes: ['cafe', 'jantar_executivo', 'museu', 'teatro_cultura'],
      languages: ['Português', 'Inglês'],
      languageProficiency: { Português: 'nativo', Inglês: 'avancado' } as Record<string, string>,
      services: ['Jantares de Negócios', 'Acompanhamento em Teatros', 'Conversas e Passeios'],
      badge: 'Destaque Verificado',
      responseTime: 'Média de 12 min',
      responseTimeMinutes: 12,
      completionRate: '99.4%',
      totalEarnings: 'R$ 14.250,00'
    },
    {
      id: 'prof-2',
      userId: 'usr-prof2',
      name: 'Carlos Eduardo',
      department: 'family',
      departmentLabel: 'Representação Familiar (Pai/Tio)',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400',
      rating: 4.98,
      reviewCount: 62,
      fiveStarReviews: 59,
      completedSessions: 142,
      hourlyRate: 180,
      age: 56,
      heightCm: 183,
      bio: 'Executivo aposentado, disponível para atuar como figura paterna representativa em reuniões familiares, formaturas e eventos corporativos.',
      verified: true,
      internalStaff: true,
      location: 'Rio de Janeiro, RJ',
      ibgeCode: '3304557',
      latitude: -22.9838,
      longitude: -43.2045,
      gender: 'male',
      onlineStatus: 'online',
      availablePeriods: ['morning', 'afternoon', 'evening'],
      encounterThemes: ['jantar_executivo', 'cafe', 'eventos_sociais'],
      languages: ['Português', 'Espanhol'],
      languageProficiency: { Português: 'nativo', Espanhol: 'avancado' } as Record<string, string>,
      services: ['Representação em Eventos', 'Conselhos e Mentoria de Carreira', 'Almoços Familiares'],
      badge: 'Equipe Interna Pro',
      responseTime: 'Média de 5 min',
      responseTimeMinutes: 5,
      completionRate: '100%',
      totalEarnings: 'R$ 22.400,00'
    },
    {
      id: 'prof-3',
      userId: 'usr-prof3',
      name: 'Mariana Costa',
      department: 'conversation',
      departmentLabel: 'Conversas por Áudio e Vídeo',
      avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=400',
      rating: 4.92,
      reviewCount: 94,
      fiveStarReviews: 88,
      completedSessions: 189,
      hourlyRate: 120,
      age: 34,
      heightCm: 162,
      bio: 'Psicopedagoga e ouvinte empática. Excelente para conversas profundas, desabafos, troca de ideias sobre literatura, arte e desenvolvimento pessoal.',
      verified: true,
      internalStaff: false,
      location: 'Curitiba, PR',
      ibgeCode: '4106902',
      latitude: -25.4423,
      longitude: -49.2896,
      gender: 'female',
      onlineStatus: 'online',
      availablePeriods: ['morning', 'afternoon', 'evening'],
      encounterThemes: ['cafe', 'museu', 'caminhada', 'teatro_cultura'],
      languages: ['Português', 'Inglês'],
      languageProficiency: { Português: 'nativo', Inglês: 'intermediario' } as Record<string, string>,
      services: ['Conversas por Vídeo', 'Sessão de Escuta Ativa', 'Prática de Idiomas'],
      badge: 'Mais Reservada',
      responseTime: 'Média de 8 min',
      responseTimeMinutes: 8,
      completionRate: '98.9%',
      totalEarnings: 'R$ 18.900,00'
    },
    {
      id: 'prof-4',
      userId: 'usr-prof4',
      name: 'Lucas Martins',
      department: 'friends',
      departmentLabel: 'Amigos para Passeios e Atividades',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400',
      rating: 4.88,
      reviewCount: 31,
      fiveStarReviews: 26,
      completedSessions: 54,
      hourlyRate: 110,
      age: 29,
      heightCm: 180,
      bio: 'Entusiasta de esportes ao ar livre, trilhas, museus e culinária. Companhia perfeita para explorar a cidade ou praticar hobbies.',
      verified: true,
      internalStaff: false,
      location: 'Belo Horizonte, MG',
      ibgeCode: '3106200',
      latitude: -19.9389,
      longitude: -43.9348,
      gender: 'male',
      onlineStatus: 'offline',
      availablePeriods: ['morning', 'afternoon'],
      encounterThemes: ['caminhada', 'museu', 'cafe'],
      languages: ['Português', 'Inglês'],
      languageProficiency: { Português: 'nativo', Inglês: 'basico' } as Record<string, string>,
      services: ['Parceiro para Trilhas', 'Tour Gastronômico', 'Jogos e Lazer'],
      badge: 'Verificado',
      responseTime: 'Média de 20 min',
      responseTimeMinutes: 20,
      completionRate: '97.5%',
      totalEarnings: 'R$ 8.600,00'
    },
    {
      id: 'prof-5',
      userId: 'usr-prof5',
      name: 'Beatriz Lima',
      department: 'events',
      departmentLabel: 'Acompanhantes e Convidados para Eventos',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=400',
      rating: 4.96,
      reviewCount: 55,
      fiveStarReviews: 52,
      completedSessions: 118,
      hourlyRate: 200,
      age: 38,
      heightCm: 172,
      bio: 'Relações públicas e cerimonialista. Elegante e articulada para casamentos, coquetéis, premiações e jantares corporativos.',
      verified: true,
      internalStaff: true,
      location: 'São Paulo, SP',
      ibgeCode: '3550308',
      latitude: -23.5955,
      longitude: -46.6852,
      gender: 'female',
      onlineStatus: 'online',
      availablePeriods: ['afternoon', 'evening'],
      encounterThemes: ['jantar_executivo', 'eventos_sociais', 'teatro_cultura', 'museu'],
      languages: ['Português', 'Inglês', 'Francês'],
      languageProficiency: { Português: 'nativo', Inglês: 'nativo', Francês: 'avancado' } as Record<string, string>,
      services: ['Convidada para Casamentos', 'Eventos Corporativos', 'Coquetéis e Vernissages'],
      badge: 'Equipe Interna Pro',
      responseTime: 'Média de 4 min',
      responseTimeMinutes: 4,
      completionRate: '99.8%',
      totalEarnings: 'R$ 25.100,00'
    },
    {
      id: 'prof-6',
      userId: 'usr-prof6',
      name: 'Gabriel Siqueira',
      department: 'corporate',
      departmentLabel: 'Serviços de Companhia Corporativa',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400',
      rating: 4.91,
      reviewCount: 40,
      fiveStarReviews: 35,
      completedSessions: 76,
      hourlyRate: 160,
      age: 47,
      heightCm: 186,
      bio: 'Consultor de negócios e networking. Acompanha executivos em viagens de negócios, feiras e recepções corporativas.',
      verified: true,
      internalStaff: false,
      location: 'Brasília, DF',
      ibgeCode: '5300108',
      latitude: -15.8142,
      longitude: -47.9022,
      gender: 'male',
      onlineStatus: 'offline',
      availablePeriods: ['morning', 'afternoon'],
      encounterThemes: ['jantar_executivo', 'cafe', 'eventos_sociais'],
      languages: ['Português', 'Inglês', 'Alemão'],
      languageProficiency: { Português: 'nativo', Inglês: 'avancado', Alemão: 'intermediario' } as Record<string, string>,
      services: ['Networking Profissional', 'Acompanhamento em Feiras', 'Recepção de Clientes'],
      badge: 'Verificado',
      responseTime: 'Média de 15 min',
      responseTimeMinutes: 15,
      completionRate: '98.2%',
      totalEarnings: 'R$ 11.200,00'
    }
  ];

  let bookings = [
    {
      id: 'book-101',
      clientId: 'usr-client1',
      clientName: 'Mariana Ribeiro',
      professionalId: 'prof-1',
      professionalName: 'Ana Silva',
      serviceName: 'Jantar de Negócios e Social',
      date: '2026-12-28',
      time: '20:00',
      durationHours: 3,
      totalAmount: 450,
      recurrence: 'weekly',
      status: 'confirmado',
      hasReviewed: false,
      createdAt: new Date().toISOString()
    }
  ];

  let favorites: string[] = ['prof-1', 'prof-3'];
  let favoriteNotes: Record<string, string> = {
    'prof-1': 'Ótima companhia para jantares corporativos e teatro em SP.',
    'prof-3': 'Excelente escuta ativa para conversas noturnas.'
  };
  let reviews: any[] = [
    { id: 'rev-1', professionalId: 'prof-1', clientName: 'Mariana Ribeiro', rating: 5, comment: 'Ana foi extremamente educada, pontual e agradável. Recomendo muito!', createdAt: new Date().toISOString() }
  ];

  let supportMessages = [
    { id: 'sup-1', sender: 'moderator', text: 'Olá! Sou Beatriz, moderadora de plantão do Laços 24/7. Como posso ajudar você hoje?', time: new Date().toLocaleTimeString() }
  ];

  interface InteractionRecord {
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

  let interactionHistory: InteractionRecord[] = [
    {
      id: 'int-1',
      type: 'video_call',
      title: 'Videochamada Segura LiveKit',
      professionalId: 'prof-3',
      professionalName: 'Mariana Costa',
      professionalAvatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=400',
      departmentLabel: 'Conversas por Áudio e Vídeo',
      date: '2026-12-20',
      time: '20:15',
      durationMinutes: 58,
      status: 'concluida',
      summary: 'Sessão de escuta ativa e conversa sobre literatura contemporânea e desenvolvimento pessoal.',
      notes: 'Conexão estável em HD · Criptografia ponta a ponta · Sem gravação.',
      roomName: 'lacos-room-hist-901',
      amount: 120,
      createdAt: '2026-12-20T20:15:00.000Z'
    },
    {
      id: 'int-2',
      type: 'pre_chat',
      title: 'Conversa Prévia antes da Reserva',
      professionalId: 'prof-1',
      professionalName: 'Ana Silva',
      professionalAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400',
      departmentLabel: 'Companhia Social e Encontros',
      date: '2026-12-21',
      time: '17:30',
      status: 'respondida',
      summary: 'Alinhamento de horário, dress code e ponto de encontro para jantar corporativo em São Paulo.',
      notes: 'Profissional respondeu em média de 12 minutos.',
      messagesCount: 6,
      createdAt: '2026-12-21T17:30:00.000Z'
    },
    {
      id: 'int-3',
      type: 'audio_call',
      title: 'Chamada de Áudio Criptografada',
      professionalId: 'prof-2',
      professionalName: 'Carlos Eduardo',
      professionalAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400',
      departmentLabel: 'Representação Familiar (Pai/Tio)',
      date: '2026-12-18',
      time: '15:00',
      durationMinutes: 35,
      status: 'concluida',
      summary: 'Conversa preparatória e mentoria antes de reunião familiar de fim de ano no Rio de Janeiro.',
      notes: 'Áudio verificado via LiveKit · Sem gravação.',
      roomName: 'lacos-room-hist-874',
      amount: 180,
      createdAt: '2026-12-18T15:00:00.000Z'
    },
    {
      id: 'int-4',
      type: 'booking',
      title: 'Reserva Confirmada · Jantar de Negócios e Social',
      professionalId: 'prof-1',
      professionalName: 'Ana Silva',
      professionalAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400',
      departmentLabel: 'Companhia Social e Encontros',
      date: '2026-12-28',
      time: '20:00',
      durationMinutes: 180,
      status: 'confirmada',
      summary: 'Agendamento recorrente semanal confirmado via gateway seguro.',
      notes: 'Duração prevista de 3h · ID book-101.',
      amount: 450,
      createdAt: '2026-12-17T14:20:00.000Z'
    },
    {
      id: 'int-5',
      type: 'video_call',
      title: 'Videochamada de Alinhamento para Evento',
      professionalId: 'prof-5',
      professionalName: 'Beatriz Lima',
      professionalAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=400',
      departmentLabel: 'Acompanhantes e Convidados para Eventos',
      date: '2026-12-12',
      time: '19:00',
      durationMinutes: 22,
      status: 'concluida',
      summary: 'Briefing rápido para casamento em São Paulo, protocolo e recepção dos convidados.',
      notes: 'Equipe Interna Pro · Sala segura encerrada normalmente.',
      roomName: 'lacos-room-hist-812',
      createdAt: '2026-12-12T19:00:00.000Z'
    },
    {
      id: 'int-6',
      type: 'support_chat',
      title: 'Atendimento Moderação Laços 24/7',
      professionalName: 'Beatriz (Moderadora)',
      departmentLabel: 'Segurança e Suporte',
      date: '2026-12-10',
      time: '11:42',
      status: 'respondida',
      summary: 'Confirmação de diretrizes de privacidade LGPD e funcionamento do Pix Automático.',
      notes: 'Protocolo finalizado com satisfação.',
      messagesCount: 4,
      createdAt: '2026-12-10T11:42:00.000Z'
    }
  ];

  let commissionRate = 0.15; // 15% configurable

  interface UserTransactionRecord {
    id: string;
    receiptCode: string;
    bookingId?: string;
    type: 'payment' | 'subscription' | 'refund';
    serviceName: string;
    professionalName: string;
    departmentLabel: string;
    date: string;
    time: string;
    durationHours?: number;
    baseAmount: number;
    tipAmount: number;
    totalAmount: number;
    paymentMethod: 'pix' | 'pix_recorrente' | 'credit_card';
    status: 'pago' | 'ativa' | 'estornado';
    gatewayTxId: string;
    createdAt: string;
  }

  let userTransactions: UserTransactionRecord[] = [
    {
      id: 'utx-1',
      receiptCode: 'REC-2026-1042',
      bookingId: 'book-101',
      type: 'payment',
      serviceName: 'Jantar de Negócios e Social',
      professionalName: 'Ana Silva',
      departmentLabel: 'Companhia Social e Encontros',
      date: '2026-12-21',
      time: '20:00',
      durationHours: 3,
      baseAmount: 450,
      tipAmount: 45,
      totalAmount: 495,
      paymentMethod: 'pix',
      status: 'pago',
      gatewayTxId: 'pix_tx_99281736',
      createdAt: '2026-12-21T20:00:00.000Z'
    },
    {
      id: 'utx-2',
      receiptCode: 'REC-2026-1039',
      type: 'subscription',
      serviceName: 'Acompanhamento Semanal Recorrente',
      professionalName: 'Ana Silva',
      departmentLabel: 'Companhia Social e Encontros',
      date: '2026-12-19',
      time: '09:15',
      durationHours: 4,
      baseAmount: 600,
      tipAmount: 0,
      totalAmount: 600,
      paymentMethod: 'pix_recorrente',
      status: 'ativa',
      gatewayTxId: 'pix_auto_881204',
      createdAt: '2026-12-19T09:15:00.000Z'
    },
    {
      id: 'utx-3',
      receiptCode: 'REC-2026-1031',
      type: 'payment',
      serviceName: 'Sessão de Escuta Ativa (Vídeo)',
      professionalName: 'Mariana Costa',
      departmentLabel: 'Conversas por Áudio e Vídeo',
      date: '2026-12-14',
      time: '20:15',
      durationHours: 1,
      baseAmount: 120,
      tipAmount: 20,
      totalAmount: 140,
      paymentMethod: 'credit_card',
      status: 'pago',
      gatewayTxId: 'cc_tx_77412980',
      createdAt: '2026-12-14T20:15:00.000Z'
    },
    {
      id: 'utx-4',
      receiptCode: 'REC-2026-1024',
      type: 'payment',
      serviceName: 'Representação em Almoço Familiar',
      professionalName: 'Carlos Eduardo',
      departmentLabel: 'Representação Familiar (Pai/Tio)',
      date: '2026-12-08',
      time: '12:30',
      durationHours: 2,
      baseAmount: 360,
      tipAmount: 0,
      totalAmount: 360,
      paymentMethod: 'pix',
      status: 'pago',
      gatewayTxId: 'pix_tx_66109244',
      createdAt: '2026-12-08T12:30:00.000Z'
    },
    {
      id: 'utx-5',
      receiptCode: 'REC-2026-1015',
      type: 'refund',
      serviceName: 'Tour Gastronômico (Reagendamento cancelado)',
      professionalName: 'Lucas Martins',
      departmentLabel: 'Amigos para Passeios e Atividades',
      date: '2026-12-02',
      time: '16:00',
      durationHours: 2,
      baseAmount: 220,
      tipAmount: 0,
      totalAmount: 220,
      paymentMethod: 'pix',
      status: 'estornado',
      gatewayTxId: 'pix_ref_55019283',
      createdAt: '2026-12-02T16:00:00.000Z'
    }
  ];

  let ledger = [
    {
      id: 'led-1',
      bookingId: 'book-101',
      entryType: 'payment_received',
      amount: 450,
      gatewayTransactionId: 'pix_tx_99281736',
      status: 'settled',
      createdAt: new Date().toISOString()
    },
    {
      id: 'led-2',
      bookingId: 'book-101',
      entryType: 'platform_commission',
      amount: 67.50,
      gatewayTransactionId: 'pix_tx_99281736',
      status: 'settled',
      createdAt: new Date().toISOString()
    },
    {
      id: 'led-3',
      bookingId: 'book-101',
      entryType: 'professional_payout',
      amount: 382.50,
      gatewayTransactionId: 'pix_tx_99281736',
      status: 'pending_transfer',
      createdAt: new Date().toISOString()
    }
  ];

  let reports = [
    {
      id: 'rep-1',
      reporterId: 'usr-client1',
      reporterName: 'Mariana Ribeiro',
      targetName: 'Perfil #992',
      reason: 'Tentativa de contato fora da plataforma',
      status: 'pendente',
      date: '2026-12-22'
    }
  ];

  let auditLogs = [
    {
      id: 'aud-1',
      userId: 'usr-admin',
      action: 'ADMIN_LOGIN_SUCCESS',
      details: 'Administrador autenticado com MFA validado.',
      ipAddress: '192.168.1.50',
      createdAt: new Date().toISOString()
    }
  ];

  const apiRouter = express.Router();

  apiRouter.get('/health', (req, res) => {
    res.json({ status: 'ok', app: 'Laços Enterprise API 2.5', version: '2.5.0', timestamp: new Date().toISOString() });
  });

  // Cities & IBGE Coverage
  apiRouter.get('/cities', (req, res) => {
    res.json(cities);
  });

  apiRouter.patch('/admin/cities/:id/toggle', (req, res) => {
    const city = cities.find(c => c.id === req.params.id);
    if (!city) return res.status(404).json({ error: 'Cidade não encontrada' });
    city.active = !city.active;
    res.json(city);
  });

  // Configurable commission
  apiRouter.post('/admin/commission', (req, res) => {
    const { rate } = req.body;
    if (rate !== undefined) {
      commissionRate = Number(rate);
    }
    res.json({ success: true, commissionRate });
  });

  // Auth endpoints
  apiRouter.post('/auth/register', (req, res) => {
    const { name, email, password, role, department, hourlyRate, location } = req.body;
    if (!email || !password || !name) {
      return res.status(400).json({ error: 'Nome, e-mail e senha são obrigatórios.' });
    }
    const existing = users.find(u => u.email === email);
    if (existing) {
      return res.status(400).json({ error: 'E-mail já cadastrado na plataforma.' });
    }

    const newUser = {
      id: `usr-${Date.now()}`,
      name,
      email,
      role: role || 'client',
      isVerified: role === 'client',
      mfaEnabled: false,
      membershipTier: 'standard',
      createdAt: new Date().toISOString().split('T')[0]
    };
    users.push(newUser);

    if (role === 'professional_autonomous' || role === 'professional_internal') {
      professionals.push({
        id: `prof-${Date.now()}`,
        userId: newUser.id,
        name,
        department: department || 'social',
        departmentLabel: 'Companhia Profissional',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400',
        rating: 5.0,
        reviewCount: 0,
        fiveStarReviews: 0,
        completedSessions: 0,
        hourlyRate: Number(hourlyRate) || 150,
        age: Number(req.body.age) || 32,
        heightCm: Number(req.body.heightCm) || 170,
        bio: 'Novo profissional cadastrado no Laços.',
        verified: false,
        internalStaff: role === 'professional_internal',
        location: location || 'São Paulo, SP',
        ibgeCode: '3550308',
        latitude: -23.5505,
        longitude: -46.6333,
        gender: req.body.gender || 'female',
        onlineStatus: 'online',
        availablePeriods: ['morning', 'afternoon', 'evening'],
        encounterThemes: ['cafe'],
        languages: ['Português'],
        languageProficiency: { Português: 'nativo' } as Record<string, string>,
        services: ['Companhia e Conversas'],
        badge: 'Novo Cadastro',
        responseTime: 'Média de 15 min',
        responseTimeMinutes: 15,
        completionRate: '100%',
        totalEarnings: 'R$ 0,00'
      });
    }

    res.status(201).json({ message: 'Cadastro realizado com sucesso', user: newUser });
  });

  apiRouter.post('/auth/login', (req, res) => {
    const { email, password } = req.body;
    const user = users.find(u => u.email === email);
    if (!user) {
      return res.status(401).json({ error: 'E-mail ou senha inválidos.' });
    }
    res.json({
      message: 'Login realizado com sucesso',
      token: `lacos_jwt_token_${user.id}_${Date.now()}`,
      user
    });
  });

  apiRouter.get('/departments', (req, res) => {
    res.json([
      { id: 'all', name: 'Todas as Categorias', icon: 'Sparkles', count: professionals.length },
      { id: 'conversation', name: 'Conversas por Áudio e Vídeo', icon: 'MessageSquare', count: professionals.filter(p => p.department === 'conversation').length },
      { id: 'social', name: 'Companhia Social e Encontros', icon: 'Users', count: professionals.filter(p => p.department === 'social').length },
      { id: 'friends', name: 'Amigos para Passeios e Atividades', icon: 'Compass', count: professionals.filter(p => p.department === 'friends').length },
      { id: 'family', name: 'Representação Familiar', icon: 'Home', count: professionals.filter(p => p.department === 'family').length },
      { id: 'events', name: 'Convidados para Eventos', icon: 'Calendar', count: professionals.filter(p => p.department === 'events').length },
      { id: 'corporate', name: 'Companhia Corporativa', icon: 'Briefcase', count: professionals.filter(p => p.department === 'corporate').length }
    ]);
  });

  apiRouter.get('/professionals', (req, res) => {
    const { department, search, language, languages, languageMode, minFluency, bilingualOnly, gender, status, period, ageRange, heightRange, themes, ibgeCode } = req.query;
    let result = [...professionals];
    if (department && department !== 'all') {
      result = result.filter(p => p.department === department);
    }
    if (gender && typeof gender === 'string' && gender !== 'all') {
      result = result.filter(p => (p as any).gender === gender);
    }
    if (status && typeof status === 'string' && status !== 'all') {
      result = result.filter(p => (p as any).onlineStatus === status);
    }
    if (period && typeof period === 'string' && period !== 'all') {
      result = result.filter(p => Array.isArray((p as any).availablePeriods) && (p as any).availablePeriods.includes(period));
    }
    if (ageRange && typeof ageRange === 'string' && ageRange !== 'all') {
      result = result.filter(p => {
        const age = Number((p as any).age);
        if (!Number.isFinite(age)) return false;
        if (ageRange === '20-30') return age >= 20 && age <= 30;
        if (ageRange === '30-45') return age > 30 && age <= 45;
        if (ageRange === '45+') return age > 45;
        return true;
      });
    }
    if (heightRange && typeof heightRange === 'string' && heightRange !== 'all') {
      result = result.filter(p => {
        const h = Number((p as any).heightCm);
        if (!Number.isFinite(h)) return false;
        if (heightRange === 'under168') return h < 168;
        if (heightRange === '168-179') return h >= 168 && h <= 179;
        if (heightRange === '180+') return h >= 180;
        return true;
      });
    }
    if (themes && typeof themes === 'string' && themes.trim() !== '') {
      const requestedThemes = themes
        .split(',')
        .map(t => t.trim())
        .filter(Boolean);
      if (requestedThemes.length > 0) {
        result = result.filter(
          p =>
            Array.isArray((p as any).encounterThemes) &&
            requestedThemes.some(t => (p as any).encounterThemes.includes(t))
        );
      }
    }
    if (search && typeof search === 'string') {
      const q = search.toLowerCase();
      result = result.filter(p => p.name.toLowerCase().includes(q) || p.bio.toLowerCase().includes(q) || p.location.toLowerCase().includes(q));
    }
    const FLUENCY_RANK: Record<string, number> = {
      basico: 1,
      intermediario: 2,
      avancado: 3,
      nativo: 4
    };
    const requestedMinRank =
      typeof minFluency === 'string' && FLUENCY_RANK[minFluency]
        ? FLUENCY_RANK[minFluency]
        : 0;
    const meetsFluency = (p: any, lang: string) => {
      if (requestedMinRank === 0) return true;
      const level = p.languageProficiency?.[lang] || 'intermediario';
      return (FLUENCY_RANK[level] || 0) >= requestedMinRank;
    };

    if (languages && typeof languages === 'string' && languages.trim() !== '') {
      const requestedLangs = languages
        .split(',')
        .map(l => l.trim())
        .filter(Boolean);
      if (requestedLangs.length > 0) {
        if (languageMode === 'any') {
          result = result.filter(p =>
            requestedLangs.some(lang => p.languages.includes(lang) && meetsFluency(p, lang))
          );
        } else {
          // Default 'all': professional speaks every selected language at >= requested fluency
          result = result.filter(p =>
            requestedLangs.every(lang => p.languages.includes(lang) && meetsFluency(p, lang))
          );
        }
      }
    } else if (language && typeof language === 'string' && language !== 'all') {
      result = result.filter(p => p.languages.includes(language) && meetsFluency(p, language));
    } else if (requestedMinRank > 0) {
      // No specific language picked: check foreign language fluency (or any 2nd language meeting min rank)
      result = result.filter(p => {
        const nonNativeOrForeign = p.languages.filter(l => l !== 'Português');
        if (nonNativeOrForeign.length > 0) {
          return nonNativeOrForeign.some(lang => meetsFluency(p, lang));
        }
        return false;
      });
    }
    if (bilingualOnly === 'true') {
      result = result.filter(p => p.languages.length >= 2);
    }
    if (ibgeCode && typeof ibgeCode === 'string' && ibgeCode !== 'all') {
      result = result.filter(p => p.ibgeCode === ibgeCode);
    }

    const userLat = req.query.userLat !== undefined ? Number(req.query.userLat) : NaN;
    const userLng = req.query.userLng !== undefined ? Number(req.query.userLng) : NaN;
    const maxRadiusKm = req.query.maxRadiusKm !== undefined ? Number(req.query.maxRadiusKm) : NaN;

    if (Number.isFinite(userLat) && Number.isFinite(userLng)) {
      const toRad = (deg: number) => (deg * Math.PI) / 180;
      const calcDistanceKm = (lat1: number, lng1: number, lat2: number, lng2: number) => {
        const R = 6371;
        const dLat = toRad(lat2 - lat1);
        const dLng = toRad(lng2 - lng1);
        const a =
          Math.sin(dLat / 2) * Math.sin(dLat / 2) +
          Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        return Number((R * c).toFixed(1));
      };

      let withDistance = result.map((p) => {
        const lat = Number((p as any).latitude);
        const lng = Number((p as any).longitude);
        const distanceKm =
          Number.isFinite(lat) && Number.isFinite(lng)
            ? calcDistanceKm(userLat, userLng, lat, lng)
            : undefined;
        return { ...p, distanceKm };
      });

      if (Number.isFinite(maxRadiusKm) && maxRadiusKm > 0) {
        withDistance = withDistance.filter(
          (p) => typeof p.distanceKm === 'number' && p.distanceKm <= maxRadiusKm
        );
      }

      withDistance.sort((a, b) => (a.distanceKm ?? Infinity) - (b.distanceKm ?? Infinity));
      return res.json(withDistance);
    }

    res.json(result);
  });

  apiRouter.get('/professionals/:id', (req, res) => {
    const prof = professionals.find(p => p.id === req.params.id);
    if (!prof) return res.status(404).json({ error: 'Profissional não encontrado' });
    const profReviews = reviews.filter(r => r.professionalId === prof.id);
    res.json({ ...prof, reviews: profReviews });
  });

  const STANDARD_SLOTS = ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00', '18:00', '19:00', '20:00', '21:00'];

  const parseHour = (timeStr: string) => {
    const [h] = timeStr.split(':').map(Number);
    return Number.isNaN(h) ? 0 : h;
  };

  const getOccupiedHoursForDate = (profId: string, dateStr: string): Set<number> => {
    const occupied = new Set<number>();

    // Real bookings block [startHour .. startHour + durationHours - 1]
    bookings.forEach(b => {
      if (b.professionalId === profId && b.date === dateStr && b.status !== 'cancelado') {
        const start = parseHour(b.time);
        const dur = Math.max(1, Number(b.durationHours) || 1);
        for (let h = start; h < start + dur; h++) {
          occupied.add(h);
        }
      }
    });

    // Deterministic baseline schedule pattern per professional (realistic busy hours & days off)
    const d = new Date(`${dateStr}T12:00:00`);
    const dayOfMonth = d.getDate();
    const dayOfWeek = d.getDay(); // 0=Sun..6=Sat
    const profSeed = profId.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0);

    // Keep Dec 28 mostly open except real booking book-101 so testing & immediate bookings work smoothly
    if (dateStr !== '2026-12-28') {
      if ((dayOfWeek === 0 && profSeed % 2 === 0) || (dayOfWeek === 1 && profSeed % 3 === 0)) {
        // Weekly rest day for some professionals
        STANDARD_SLOTS.forEach(s => occupied.add(parseHour(s)));
      } else {
        STANDARD_SLOTS.forEach((slot, idx) => {
          const hash = (profSeed + dayOfMonth * 7 + idx * 13) % 11;
          if (hash === 0 || hash === 1) {
            occupied.add(parseHour(slot));
          }
        });
      }
    }

    return occupied;
  };

  const getNextAvailableSlots = (profId: string, count = 3) => {
    const results: { date: string; time: string }[] = [];
    const baseDate = new Date('2026-12-22T12:00:00');
    for (let offset = 0; offset < 14 && results.length < count; offset++) {
      const d = new Date(baseDate);
      d.setDate(baseDate.getDate() + offset);
      const dateStr = d.toISOString().split('T')[0];
      const occupied = getOccupiedHoursForDate(profId, dateStr);
      for (const time of STANDARD_SLOTS) {
        const h = parseHour(time);
        if (!occupied.has(h) && !occupied.has(h + 1)) {
          results.push({ date: dateStr, time });
          if (results.length >= count) break;
        }
      }
    }
    return results;
  };

  apiRouter.get('/favorites', (req, res) => {
    const favProfs = favorites
      .map(id => professionals.find(p => p.id === id))
      .filter((p): p is NonNullable<typeof p> => Boolean(p))
      .map(p => ({
        ...p,
        favoriteNote: favoriteNotes[p.id] || '',
        nextAvailableSlots: getNextAvailableSlots(p.id, 3)
      }));
    res.json(favProfs);
  });

  apiRouter.post('/favorites/toggle', (req, res) => {
    const { professionalId } = req.body;
    const idx = favorites.indexOf(professionalId);
    if (idx > -1) {
      favorites.splice(idx, 1);
      res.json({ status: 'removed', favorites });
    } else {
      favorites.unshift(professionalId);
      res.json({ status: 'added', favorites });
    }
  });

  apiRouter.patch('/favorites/:id/note', (req, res) => {
    const { id } = req.params;
    const { note } = req.body;
    if (typeof note === 'string') {
      favoriteNotes[id] = note.trim().slice(0, 160);
    }
    res.json({ professionalId: id, note: favoriteNotes[id] || '' });
  });

  apiRouter.post('/favorites/clear', (req, res) => {
    favorites = [];
    res.json({ status: 'cleared', favorites });
  });

  apiRouter.post('/reviews', (req, res) => {
    const { professionalId, bookingId, rating, comment, clientName } = req.body;
    const prof = professionals.find(p => p.id === professionalId);
    if (!prof) return res.status(400).json({ error: 'Profissional não encontrado' });

    const newReview = {
      id: `rev-${Date.now()}`,
      professionalId,
      clientName: clientName || 'Cliente Laços',
      rating: Number(rating) || 5,
      comment: comment || 'Excelente experiência.',
      createdAt: new Date().toISOString()
    };
    reviews.push(newReview);

    const profReviews = reviews.filter(r => r.professionalId === professionalId);
    const prevCount = prof.reviewCount || 0;
    const prevTotalRating = (prof.rating || 5) * prevCount;
    prof.reviewCount = Math.max(prevCount + 1, profReviews.length);
    prof.rating = Number(((prevTotalRating + newReview.rating) / prof.reviewCount).toFixed(2));
    if (newReview.rating === 5) {
      prof.fiveStarReviews = (prof.fiveStarReviews || 0) + 1;
    }

    const book = bookings.find(b => b.id === bookingId);
    if (book) book.hasReviewed = true;

    res.status(201).json({ message: 'Avaliação enviada com sucesso', review: newReview });
  });

  apiRouter.get('/professionals/:id/availability', (req, res) => {
    const prof = professionals.find(p => p.id === req.params.id);
    if (!prof) return res.status(404).json({ error: 'Profissional não encontrado' });

    const monthParam = typeof req.query.month === 'string' && /^\d{4}-\d{2}$/.test(req.query.month)
      ? req.query.month
      : '2026-12';
    const [yearStr, monthStr] = monthParam.split('-');
    const year = Number(yearStr);
    const monthIndex = Number(monthStr) - 1;
    const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();

    const slotsByDate: Record<string, { time: string; hour: number; available: boolean; reason?: string }[]> = {};

    for (let day = 1; day <= daysInMonth; day++) {
      const dateStr = `${yearStr}-${monthStr}-${String(day).padStart(2, '0')}`;
      const occupiedHours = getOccupiedHoursForDate(prof.id, dateStr);
      const bookedHours = new Set<number>();

      bookings.forEach(b => {
        if (b.professionalId === prof.id && b.date === dateStr && b.status !== 'cancelado') {
          const start = parseHour(b.time);
          const dur = Math.max(1, Number(b.durationHours) || 1);
          for (let h = start; h < start + dur; h++) bookedHours.add(h);
        }
      });

      slotsByDate[dateStr] = STANDARD_SLOTS.map(time => {
        const hour = parseHour(time);
        const isOccupied = occupiedHours.has(hour);
        const isBooked = bookedHours.has(hour);
        return {
          time,
          hour,
          available: !isOccupied,
          reason: isBooked ? 'Reservado' : isOccupied ? 'Indisponível' : undefined
        };
      });
    }

    res.json({
      professionalId: prof.id,
      month: monthParam,
      standardHours: STANDARD_SLOTS,
      slotsByDate,
      updatedAt: new Date().toISOString()
    });
  });

  apiRouter.get('/bookings', (req, res) => {
    res.json(bookings);
  });

  apiRouter.post('/bookings', (req, res) => {
    const { professionalId, serviceName, date, time, durationHours, clientName, clientId, recurrence, paymentMethod, pixKey, tipAmount } = req.body;
    const prof = professionals.find(p => p.id === professionalId);
    if (!prof) return res.status(400).json({ error: 'Profissional inválido' });

    const reqStart = parseHour(time || '19:00');
    const reqDuration = Math.max(1, Number(durationHours) || 1);
    const reqEnd = reqStart + reqDuration;

    const overlapping = bookings.find(b => {
      if (b.professionalId !== professionalId || b.date !== date || b.status === 'cancelado') return false;
      const bStart = parseHour(b.time);
      const bEnd = bStart + Math.max(1, Number(b.durationHours) || 1);
      return reqStart < bEnd && bStart < reqEnd;
    });
    if (overlapping) {
      return res.status(409).json({ error: 'Horário indisponível. Conflito detectado na agenda em tempo real.' });
    }

    const baseAmount = prof.hourlyRate * reqDuration;
    const safeTip = Math.max(0, Math.min(10000, Number((Number(tipAmount) || 0).toFixed(2))));
    const totalAmount = Number((baseAmount + safeTip).toFixed(2));
    const newBooking = {
      id: `book-${Date.now().toString().slice(-4)}`,
      clientId: clientId || 'usr-client1',
      clientName: clientName || 'Cliente Laços',
      professionalId,
      professionalName: prof.name,
      serviceName: serviceName || 'Companhia Profissional',
      date: date || '2026-12-28',
      time: time || '19:00',
      durationHours: reqDuration,
      baseAmount,
      tipAmount: safeTip,
      totalAmount,
      recurrence: recurrence || 'none',
      paymentMethod: paymentMethod || 'pix',
      pixKey: pixKey || 'cliente.pix@banco.com.br',
      status: 'confirmado',
      hasReviewed: false,
      createdAt: new Date().toISOString()
    };
    bookings.unshift(newBooking);

    // If Pix Recorrente / recurring booking, register active automated subscription
    if (recurrence && recurrence !== 'none' || paymentMethod === 'pix_recorrente') {
      const nextDate = new Date();
      nextDate.setDate(nextDate.getDate() + 30);
      subscriptions.unshift({
        id: `sub-pix-${Date.now().toString().slice(-4)}`,
        clientId: newBooking.clientId,
        clientName: newBooking.clientName,
        professionalId: newBooking.professionalId,
        professionalName: newBooking.professionalName,
        serviceName: newBooking.serviceName,
        amount: baseAmount,
        recurrence: recurrence === 'weekly' ? 'weekly' : 'monthly',
        paymentMethod: 'pix_recorrente',
        pixKey: pixKey || 'cliente.pix@banco.com.br',
        nextBillingDate: nextDate.toISOString().split('T')[0],
        status: 'ativa',
        autoDebitAuthorized: true,
        createdAt: new Date().toISOString().split('T')[0]
      });
    }

    // Ledger with configurable commission on base service only; 100% of courtesy tip goes to professional
    const commission = Number((baseAmount * commissionRate).toFixed(2));
    const payout = Number((baseAmount * (1 - commissionRate) + safeTip).toFixed(2));
    const txId = `pix_${Math.random().toString(36).substring(2)}`;
    const newLedgerEntries = [
      { id: `led-${Date.now()}-1`, bookingId: newBooking.id, entryType: 'payment_received', amount: totalAmount, gatewayTransactionId: txId, status: 'settled', createdAt: new Date().toISOString() },
      { id: `led-${Date.now()}-2`, bookingId: newBooking.id, entryType: 'platform_commission', amount: commission, gatewayTransactionId: txId, status: 'settled', createdAt: new Date().toISOString() },
      { id: `led-${Date.now()}-3`, bookingId: newBooking.id, entryType: 'professional_payout', amount: payout, gatewayTransactionId: txId, status: 'pending_transfer', createdAt: new Date().toISOString() }
    ];
    if (safeTip > 0) {
      newLedgerEntries.splice(2, 0, {
        id: `led-${Date.now()}-tip`,
        bookingId: newBooking.id,
        entryType: 'courtesy_tip',
        amount: safeTip,
        gatewayTransactionId: txId,
        status: 'pending_transfer',
        createdAt: new Date().toISOString()
      });
    }
    ledger.unshift(...newLedgerEntries);

    interactionHistory.unshift({
      id: `int-book-${Date.now().toString().slice(-5)}`,
      type: 'booking',
      title: `Reserva Confirmada · ${newBooking.serviceName}`,
      professionalId: prof.id,
      professionalName: prof.name,
      professionalAvatar: prof.avatar,
      departmentLabel: prof.departmentLabel,
      date: newBooking.date,
      time: newBooking.time,
      durationMinutes: reqDuration * 60,
      status: 'confirmada',
      summary: safeTip > 0
        ? `Reserva confirmada (${reqDuration}h) incluindo gorjeta opcional de R$ ${safeTip.toFixed(2)}.`
        : `Reserva confirmada (${reqDuration}h) via ${paymentMethod === 'pix_recorrente' ? 'Pix Automático' : paymentMethod === 'credit_card' ? 'Cartão de Crédito' : 'PIX'}.`,
      notes: `ID ${newBooking.id} · Split automático processado com segurança.`,
      amount: totalAmount,
      createdAt: new Date().toISOString()
    });

    const txReceiptCode = `REC-${new Date().getFullYear()}-${String(1043 + userTransactions.length).padStart(4, '0')}`;
    const isRecurringPayment = paymentMethod === 'pix_recorrente' || (recurrence && recurrence !== 'none');
    userTransactions.unshift({
      id: `utx-${Date.now().toString().slice(-6)}`,
      receiptCode: txReceiptCode,
      bookingId: newBooking.id,
      type: isRecurringPayment ? 'subscription' : 'payment',
      serviceName: newBooking.serviceName,
      professionalName: prof.name,
      departmentLabel: prof.departmentLabel,
      date: newBooking.date,
      time: newBooking.time,
      durationHours: reqDuration,
      baseAmount,
      tipAmount: safeTip,
      totalAmount,
      paymentMethod: isRecurringPayment
        ? 'pix_recorrente'
        : paymentMethod === 'credit_card'
          ? 'credit_card'
          : 'pix',
      status: isRecurringPayment ? 'ativa' : 'pago',
      gatewayTxId: txId,
      createdAt: new Date().toISOString()
    });

    res.status(201).json(newBooking);
  });

  apiRouter.get('/subscriptions', (req, res) => {
    res.json(subscriptions);
  });

  apiRouter.post('/subscriptions/pix-recorrente', (req, res) => {
    const { professionalId, serviceName, amount, recurrence, pixKey, clientName, clientId } = req.body;
    const nextDate = new Date();
    nextDate.setDate(nextDate.getDate() + 30);

    const newSub = {
      id: `sub-pix-${Date.now().toString().slice(-4)}`,
      clientId: clientId || 'usr-client1',
      clientName: clientName || 'Cliente Laços',
      professionalId,
      professionalName: 'Profissional Selecionado',
      serviceName: serviceName || 'Assinatura Mensal Laços',
      amount: Number(amount) || 400,
      recurrence: recurrence || 'monthly',
      paymentMethod: 'pix_recorrente',
      pixKey: pixKey || 'pix.cliente@autorizado.bcb.gov.br',
      nextBillingDate: nextDate.toISOString().split('T')[0],
      status: 'ativa',
      autoDebitAuthorized: true,
      createdAt: new Date().toISOString().split('T')[0]
    };
    subscriptions.unshift(newSub);
    res.status(201).json(newSub);
  });

  apiRouter.get('/admin/reports/csv', (req, res) => {
    const headers = [
      'ID_Reserva',
      'Data',
      'Horario',
      'Cliente',
      'Profissional',
      'Servico',
      'Duracao_Horas',
      'Valor_Total_BRL',
      'Comissao_Plataforma_BRL',
      'Repasse_Profissional_BRL',
      'Forma_Pagamento',
      'Recorrencia',
      'Status'
    ].join(';');

    const rows = bookings.map(b => {
      const comm = (b.totalAmount * commissionRate).toFixed(2);
      const payout = (b.totalAmount * (1 - commissionRate)).toFixed(2);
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
        (b as any).paymentMethod || 'PIX',
        b.recurrence || 'none',
        b.status
      ].join(';');
    });

    const csvContent = '\uFEFF' + [headers, ...rows].join('\r\n');
    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', 'attachment; filename="lacos_reservas_comissoes.csv"');
    res.send(csvContent);
  });

  apiRouter.get('/support/messages', (req, res) => {
    res.json(supportMessages);
  });

  apiRouter.post('/support/messages', (req, res) => {
    const { text, sender } = req.body;
    const userMsg = {
      id: `sup-${Date.now()}`,
      sender: sender || 'client',
      text,
      time: new Date().toLocaleTimeString()
    };
    supportMessages.push(userMsg);

    setTimeout(() => {
      supportMessages.push({
        id: `sup-mod-${Date.now()}`,
        sender: 'moderator',
        text: 'Recebemos sua mensagem! Nossa equipe de moderação 24/7 está analisando para lhe auxiliar com total prioridade.',
        time: new Date().toLocaleTimeString()
      });
    }, 1000);

    res.status(201).json(userMsg);
  });

  const preBookingChats: Record<
    string,
    { id: string; sender: 'client' | 'professional'; text: string; time: string }[]
  > = {
    'prof-1': [
      {
        id: 'pbc-init-1',
        sender: 'professional',
        text: 'Olá! Sou a Ana Silva. Fico à disposição para alinharmos detalhes de horários, local ou estilo do evento antes da sua reserva.',
        time: '17:30'
      }
    ]
  };

  apiRouter.get('/chats/:professionalId', (req, res) => {
    const prof = professionals.find((p) => p.id === req.params.professionalId);
    if (!prof) return res.status(404).json({ error: 'Profissional não encontrado.' });

    if (!preBookingChats[prof.id]) {
      preBookingChats[prof.id] = [
        {
          id: `pbc-welcome-${prof.id}`,
          sender: 'professional',
          text: `Olá! Sou ${prof.name} (${prof.location}). Como posso ajudar com dúvidas sobre sua reserva ou disponibilidade?`,
          time: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
        }
      ];
    }

    res.json({
      professionalId: prof.id,
      professionalName: prof.name,
      messages: preBookingChats[prof.id]
    });
  });

  apiRouter.post('/chats/:professionalId', (req, res) => {
    const prof = professionals.find((p) => p.id === req.params.professionalId);
    if (!prof) return res.status(404).json({ error: 'Profissional não encontrado.' });

    const { text } = req.body;
    if (!text || typeof text !== 'string' || !text.trim()) {
      return res.status(400).json({ error: 'Mensagem não pode ser vazia.' });
    }

    if (!preBookingChats[prof.id]) {
      preBookingChats[prof.id] = [];
    }

    const nowTime = new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
    const clientMessage = {
      id: `pbc-cli-${Date.now()}`,
      sender: 'client' as const,
      text: text.trim().slice(0, 500),
      time: nowTime
    };
    preBookingChats[prof.id].push(clientMessage);

    const lower = text.toLowerCase();
    let replyText = `Obrigado pela mensagem! Tenho ótima flexibilidade em ${prof.location} para ${prof.services[0] || 'acompanhamento'}. Se quiser, já podemos confirmar o melhor horário no botão "Reservar Agora".`;
    if (lower.includes('horário') || lower.includes('disponibilidade') || lower.includes('agenda') || lower.includes('semana')) {
      replyText = `Estou com horários livres esta semana, inclusive no fim da tarde e à noite! Você pode conferir minha grade em tempo real clicando em "Reservar Agora".`;
    } else if (lower.includes('idioma') || lower.includes('inglês') || lower.includes('bilíngue')) {
      replyText = `Sim! Atendo fluentemente em ${prof.languages.join(' e ')}. Será um prazer acompanhar você.`;
    } else if (lower.includes('evento') || lower.includes('jantar') || lower.includes('local') || lower.includes('onde')) {
      replyText = `Perfeito, atendo em ${prof.location} e regiões próximas com total discrição e pontualidade (${prof.responseTime}).`;
    }

    setTimeout(() => {
      preBookingChats[prof.id].push({
        id: `pbc-prof-${Date.now()}`,
        sender: 'professional',
        text: replyText,
        time: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
      });
    }, 750);

    const existingChatIdx = interactionHistory.findIndex(
      (item) => item.type === 'pre_chat' && item.professionalId === prof.id
    );
    const chatDate = new Date().toISOString().split('T')[0];
    if (existingChatIdx >= 0) {
      const existing = interactionHistory[existingChatIdx];
      existing.date = chatDate;
      existing.time = nowTime;
      existing.summary = `Última mensagem: "${clientMessage.text.slice(0, 95)}${clientMessage.text.length > 95 ? '...' : ''}"`;
      existing.messagesCount = (preBookingChats[prof.id]?.length || 0) + 1;
      existing.status = 'respondida';
      existing.createdAt = new Date().toISOString();
      interactionHistory.splice(existingChatIdx, 1);
      interactionHistory.unshift(existing);
    } else {
      interactionHistory.unshift({
        id: `int-chat-${Date.now().toString().slice(-5)}`,
        type: 'pre_chat',
        title: 'Conversa Prévia antes da Reserva',
        professionalId: prof.id,
        professionalName: prof.name,
        professionalAvatar: prof.avatar,
        departmentLabel: prof.departmentLabel,
        date: chatDate,
        time: nowTime,
        status: 'respondida',
        summary: `Última mensagem: "${clientMessage.text.slice(0, 95)}${clientMessage.text.length > 95 ? '...' : ''}"`,
        notes: `Tempo médio de resposta: ${prof.responseTime}.`,
        messagesCount: preBookingChats[prof.id]?.length || 1,
        createdAt: new Date().toISOString()
      });
    }

    res.status(201).json(clientMessage);
  });

  apiRouter.get('/interactions', (req, res) => {
    const typeFilter = String(req.query.type || 'all');
    const q = String(req.query.q || '').trim().toLowerCase();

    let items = [...interactionHistory].sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );

    const summary = {
      totalInteractions: items.length,
      totalCalls: items.filter((i) => i.type === 'video_call' || i.type === 'audio_call').length,
      totalCallMinutes: items
        .filter((i) => i.type === 'video_call' || i.type === 'audio_call')
        .reduce((acc, i) => acc + (i.durationMinutes || 0), 0),
      totalChats: items.filter((i) => i.type === 'pre_chat' || i.type === 'support_chat').length,
      totalBookings: items.filter((i) => i.type === 'booking').length
    };

    if (typeFilter === 'calls') {
      items = items.filter((i) => i.type === 'video_call' || i.type === 'audio_call');
    } else if (typeFilter === 'chats') {
      items = items.filter((i) => i.type === 'pre_chat' || i.type === 'support_chat');
    } else if (typeFilter === 'bookings') {
      items = items.filter((i) => i.type === 'booking');
    }

    if (q) {
      items = items.filter(
        (i) =>
          i.title.toLowerCase().includes(q) ||
          i.professionalName.toLowerCase().includes(q) ||
          i.departmentLabel.toLowerCase().includes(q) ||
          i.summary.toLowerCase().includes(q)
      );
    }

    res.json({ items, summary });
  });

  apiRouter.patch('/interactions/:id/complete', (req, res) => {
    const record = interactionHistory.find((i) => i.id === req.params.id);
    if (!record) return res.status(404).json({ error: 'Interação não encontrada.' });

    const elapsedMinutes = Math.max(1, Math.round(Number(req.body?.durationMinutes) || 1));
    record.status = 'concluida';
    record.durationMinutes = elapsedMinutes;
    record.notes = `Sala encerrada normalmente · Duração registrada de ${elapsedMinutes} min · Sem gravação.`;
    res.json(record);
  });

  apiRouter.get('/user/transactions', (req, res) => {
    const typeFilter = String(req.query.type || 'all');
    const q = String(req.query.q || '').trim().toLowerCase();

    const sortedAll = [...userTransactions].sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );

    const settledAndActive = sortedAll.filter((t) => t.status !== 'estornado');
    const summary = {
      totalPaid: Number(settledAndActive.reduce((acc, t) => acc + t.totalAmount, 0).toFixed(2)),
      totalTips: Number(settledAndActive.reduce((acc, t) => acc + t.tipAmount, 0).toFixed(2)),
      settledCount: sortedAll.filter((t) => t.status === 'pago').length,
      subscriptionCount: sortedAll.filter((t) => t.type === 'subscription').length,
      refundedAmount: Number(
        sortedAll
          .filter((t) => t.status === 'estornado' || t.type === 'refund')
          .reduce((acc, t) => acc + t.totalAmount, 0)
          .toFixed(2)
      )
    };

    let items = sortedAll;
    if (typeFilter === 'payment' || typeFilter === 'subscription' || typeFilter === 'refund') {
      items = items.filter((t) => t.type === typeFilter);
    }

    if (q) {
      items = items.filter(
        (t) =>
          t.receiptCode.toLowerCase().includes(q) ||
          t.serviceName.toLowerCase().includes(q) ||
          t.professionalName.toLowerCase().includes(q) ||
          t.departmentLabel.toLowerCase().includes(q) ||
          t.gatewayTxId.toLowerCase().includes(q)
      );
    }

    res.json({ items, summary });
  });

  apiRouter.post('/livekit/token', (req, res) => {
    const { roomName, participantName, bookingId } = req.body;
    const relatedBooking = bookings.find((b) => b.id === bookingId);
    const relatedProf = relatedBooking
      ? professionals.find((p) => p.id === relatedBooking.professionalId)
      : undefined;

    const now = new Date();
    const interactionId = `int-call-${Date.now().toString().slice(-5)}`;
    interactionHistory.unshift({
      id: interactionId,
      type: 'video_call',
      title: relatedBooking
        ? `Videochamada · ${relatedBooking.serviceName}`
        : 'Videochamada Segura LiveKit',
      professionalId: relatedProf?.id,
      professionalName: relatedProf?.name || relatedBooking?.professionalName || 'Profissional Laços',
      professionalAvatar: relatedProf?.avatar,
      departmentLabel: relatedProf?.departmentLabel || 'Sala Segura LiveKit',
      date: now.toISOString().split('T')[0],
      time: now.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
      durationMinutes: 1,
      status: 'em_andamento',
      summary: `Chamada de áudio e vídeo iniciada via LiveKit (${roomName || 'sala-segura'}).`,
      notes: 'Criptografia ponta a ponta · Sem gravação ativa.',
      roomName,
      createdAt: now.toISOString()
    });

    res.json({
      token: `lk_jwt_sig_${Math.random().toString(36).substring(2)}_${Date.now()}`,
      roomName,
      participantName,
      interactionId,
      wsUrl: 'wss://lacos-livekit-server.example.com.br',
      recordingEnabled: false
    });
  });

  apiRouter.post('/payments/checkout', (req, res) => {
    res.json({ transactionId: `gw_tx_${Math.random().toString(36).substring(2, 12)}`, status: 'approved' });
  });

  apiRouter.get('/admin/stats', (req, res) => {
    res.json({
      totalUsers: users.length,
      activeProfessionals: professionals.length,
      monthlyBookings: bookings.length + 310,
      totalRevenue: 'R$ 58.900,00',
      pendingVerifications: professionals.filter(p => !p.verified).length,
      openReports: reports.length,
      commissionRate
    });
  });

  apiRouter.get('/admin/users', (req, res) => {
    res.json(users);
  });

  apiRouter.get('/admin/ledger', (req, res) => {
    res.json(ledger);
  });

  apiRouter.get('/admin/reports', (req, res) => {
    res.json(reports);
  });

  apiRouter.get('/admin/audit-logs', (req, res) => {
    res.json(auditLogs);
  });

  apiRouter.get('/exchange-rates', (req, res) => {
    const rangeParam = req.query.range === '7d' || req.query.range === '90d' ? req.query.range : '30d';
    const days = rangeParam === '7d' ? 7 : rangeParam === '90d' ? 90 : 30;
    const baseDate = new Date('2026-12-22T12:00:00Z');
    const spotUsd = 5.75;
    const spotEur = 6.15;

    const history: {
      date: string;
      label: string;
      usdToBrl: number;
      eurToBrl: number;
      eurToUsd: number;
      brlToUsd: number;
      brlToEur: number;
    }[] = [];

    for (let i = days - 1; i >= 0; i--) {
      const d = new Date(baseDate);
      d.setUTCDate(baseDate.getUTCDate() - i);
      const iso = d.toISOString().split('T')[0];
      const [, m, day] = iso.split('-');

      // Deterministic smooth market oscillation converging to current spot rates on day 0
      const decay = i === 0 ? 0 : Math.min(1, i / 4);
      const usdWave = Math.sin(i * 0.42) * 0.085 + Math.cos(i * 0.19) * 0.055 - i * 0.0012;
      const eurWave = Math.sin(i * 0.36 + 0.8) * 0.095 + Math.cos(i * 0.22) * 0.06 - i * 0.001;

      const usdToBrl = i === 0 ? spotUsd : Number((spotUsd + usdWave * decay).toFixed(4));
      const eurToBrl = i === 0 ? spotEur : Number((spotEur + eurWave * decay).toFixed(4));
      const eurToUsd = Number((eurToBrl / usdToBrl).toFixed(4));

      history.push({
        date: iso,
        label: `${day}/${m}`,
        usdToBrl,
        eurToBrl,
        eurToUsd,
        brlToUsd: Number((1 / usdToBrl).toFixed(4)),
        brlToEur: Number((1 / eurToBrl).toFixed(4))
      });
    }

    const first = history[0];
    const last = history[history.length - 1];
    const usdVals = history.map((h) => h.usdToBrl);
    const eurVals = history.map((h) => h.eurToBrl);

    const calcPct = (curr: number, prev: number) => Number((((curr - prev) / prev) * 100).toFixed(2));

    res.json({
      base: 'BRL',
      range: rangeParam,
      updatedAt: new Date().toISOString(),
      rates: {
        BRL: 1,
        USD: spotUsd,
        EUR: spotEur
      },
      summary: {
        usd: {
          current: spotUsd,
          changePct: calcPct(last.usdToBrl, first.usdToBrl),
          min: Math.min(...usdVals),
          max: Math.max(...usdVals),
          avg: Number((usdVals.reduce((s, v) => s + v, 0) / usdVals.length).toFixed(2))
        },
        eur: {
          current: spotEur,
          changePct: calcPct(last.eurToBrl, first.eurToBrl),
          min: Math.min(...eurVals),
          max: Math.max(...eurVals),
          avg: Number((eurVals.reduce((s, v) => s + v, 0) / eurVals.length).toFixed(2))
        },
        eurUsd: {
          current: last.eurToUsd,
          changePct: calcPct(last.eurToUsd, first.eurToUsd)
        }
      },
      history
    });
  });

  app.use('/api/v1', apiRouter);
  app.use('/api', apiRouter);

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        allowedHosts: true,
        hmr: process.env.DISABLE_HMR !== 'true',
        ws: { server: httpServer },
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.resolve(__dirname, 'dist')));
    app.get('*', (req, res) => {
      res.sendFile(path.resolve(__dirname, 'dist', 'index.html'));
    });
  }

  const port = Number(process.env.PORT || 3000);
  httpServer.listen(port, '0.0.0.0', () => {
    console.log(`[Laços Enterprise Server 2.5] Rodando na porta ${port}`);
  });
}

startServer();
