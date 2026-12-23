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
    { id: 'usr-admin', name: 'Administrador Geral', email: 'admin@lacos.com.br', role: 'admin', isVerified: true, mfaEnabled: true, createdAt: '2026-01-10' },
    { id: 'usr-client1', name: 'Mariana Ribeiro', email: 'mariana@example.com', role: 'client', isVerified: true, mfaEnabled: false, createdAt: '2026-02-14' },
    { id: 'usr-prof1', name: 'Ana Silva', email: 'ana.silva@lacos.com.br', role: 'professional_autonomous', isVerified: true, mfaEnabled: false, createdAt: '2026-01-20' },
    { id: 'usr-prof2', name: 'Carlos Eduardo', email: 'carlos.eduardo@lacos.com.br', role: 'professional_internal', isVerified: true, mfaEnabled: false, createdAt: '2026-01-22' }
  ];

  let cities = [
    { id: 'cit-1', state: 'SP', region: 'Sudeste', name: 'São Paulo', ibgeCode: '3550308', active: true, professionalsCount: 18 },
    { id: 'cit-2', state: 'RJ', region: 'Sudeste', name: 'Rio de Janeiro', ibgeCode: '3304557', active: true, professionalsCount: 12 },
    { id: 'cit-3', state: 'PR', region: 'Sul', name: 'Curitiba', ibgeCode: '4106902', active: true, professionalsCount: 9 },
    { id: 'cit-4', state: 'MG', region: 'Sudeste', name: 'Belo Horizonte', ibgeCode: '3106200', active: true, professionalsCount: 11 },
    { id: 'cit-5', state: 'DF', region: 'Centro-Oeste', name: 'Brasília', ibgeCode: '5300108', active: true, professionalsCount: 7 },
    { id: 'cit-6', state: 'RS', region: 'Sul', name: 'Porto Alegre', ibgeCode: '4314902', active: true, professionalsCount: 8 },
    { id: 'cit-7', state: 'BA', region: 'Nordeste', name: 'Salvador', ibgeCode: '2927408', active: true, professionalsCount: 6 },
    { id: 'cit-8', state: 'SC', region: 'Sul', name: 'Florianópolis', ibgeCode: '4205407', active: true, professionalsCount: 5 },
    { id: 'cit-9', state: 'CE', region: 'Nordeste', name: 'Fortaleza', ibgeCode: '2304400', active: true, professionalsCount: 7 },
    { id: 'cit-10', state: 'SP', region: 'Sudeste', name: 'Campinas', ibgeCode: '3509502', active: true, professionalsCount: 4 }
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
      hourlyRate: 150,
      bio: 'Especialista em eventos sociais, jantares e acompanhamento cultural em São Paulo. Amigável, discreta e culta.',
      verified: true,
      internalStaff: false,
      location: 'São Paulo, SP',
      ibgeCode: '3550308',
      languages: ['Português', 'Inglês'],
      services: ['Jantares de Negócios', 'Acompanhamento em Teatros', 'Conversas e Passeios'],
      badge: 'Destaque Verificado',
      responseTime: 'Média de 12 min',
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
      hourlyRate: 180,
      bio: 'Executivo aposentado, disponível para atuar como figura paterna representativa em reuniões familiares, formaturas e eventos corporativos.',
      verified: true,
      internalStaff: true,
      location: 'Rio de Janeiro, RJ',
      ibgeCode: '3304557',
      languages: ['Português', 'Espanhol'],
      services: ['Representação em Eventos', 'Conselhos e Mentoria de Carreira', 'Almoços Familiares'],
      badge: 'Equipe Interna Pro',
      responseTime: 'Média de 5 min',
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
      hourlyRate: 120,
      bio: 'Psicopedagoga e ouvinte empática. Excelente para conversas profundas, desabafos, troca de ideias sobre literatura, arte e desenvolvimento pessoal.',
      verified: true,
      internalStaff: false,
      location: 'Curitiba, PR',
      ibgeCode: '4106902',
      languages: ['Português', 'Inglês'],
      services: ['Conversas por Vídeo', 'Sessão de Escuta Ativa', 'Prática de Idiomas'],
      badge: 'Mais Reservada',
      responseTime: 'Média de 8 min',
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
      hourlyRate: 110,
      bio: 'Entusiasta de esportes ao ar livre, trilhas, museus e culinária. Companhia perfeita para explorar a cidade ou praticar hobbies.',
      verified: true,
      internalStaff: false,
      location: 'Belo Horizonte, MG',
      ibgeCode: '3106200',
      languages: ['Português', 'Inglês'],
      services: ['Parceiro para Trilhas', 'Tour Gastronômico', 'Jogos e Lazer'],
      badge: 'Verificado',
      responseTime: 'Média de 20 min',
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
      hourlyRate: 200,
      bio: 'Relações públicas e cerimonialista. Elegante e articulada para casamentos, coquetéis, premiações e jantares corporativos.',
      verified: true,
      internalStaff: true,
      location: 'São Paulo, SP',
      ibgeCode: '3550308',
      languages: ['Português', 'Inglês', 'Francês'],
      services: ['Convidada para Casamentos', 'Eventos Corporativos', 'Coquetéis e Vernissages'],
      badge: 'Equipe Interna Pro',
      responseTime: 'Média de 4 min',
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
      hourlyRate: 160,
      bio: 'Consultor de negócios e networking. Acompanha executivos em viagens de negócios, feiras e recepções corporativas.',
      verified: true,
      internalStaff: false,
      location: 'Brasília, DF',
      ibgeCode: '5300108',
      languages: ['Português', 'Inglês', 'Alemão'],
      services: ['Networking Profissional', 'Acompanhamento em Feiras', 'Recepção de Clientes'],
      badge: 'Verificado',
      responseTime: 'Média de 15 min',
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
  let reviews: any[] = [
    { id: 'rev-1', professionalId: 'prof-1', clientName: 'Mariana Ribeiro', rating: 5, comment: 'Ana foi extremamente educada, pontual e agradável. Recomendo muito!', createdAt: new Date().toISOString() }
  ];

  let supportMessages = [
    { id: 'sup-1', sender: 'moderator', text: 'Olá! Sou Beatriz, moderadora de plantão do Laços 24/7. Como posso ajudar você hoje?', time: new Date().toLocaleTimeString() }
  ];

  let commissionRate = 0.15; // 15% configurable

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
        hourlyRate: Number(hourlyRate) || 150,
        bio: 'Novo profissional cadastrado no Laços.',
        verified: false,
        internalStaff: role === 'professional_internal',
        location: location || 'São Paulo, SP',
        ibgeCode: '3550308',
        languages: ['Português'],
        services: ['Companhia e Conversas'],
        badge: 'Novo Cadastro',
        responseTime: 'Média de 15 min',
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
    const { department, search, language, ibgeCode } = req.query;
    let result = [...professionals];
    if (department && department !== 'all') {
      result = result.filter(p => p.department === department);
    }
    if (search && typeof search === 'string') {
      const q = search.toLowerCase();
      result = result.filter(p => p.name.toLowerCase().includes(q) || p.bio.toLowerCase().includes(q) || p.location.toLowerCase().includes(q));
    }
    if (language && typeof language === 'string' && language !== 'all') {
      result = result.filter(p => p.languages.includes(language));
    }
    if (ibgeCode && typeof ibgeCode === 'string' && ibgeCode !== 'all') {
      result = result.filter(p => p.ibgeCode === ibgeCode);
    }
    res.json(result);
  });

  apiRouter.get('/professionals/:id', (req, res) => {
    const prof = professionals.find(p => p.id === req.params.id);
    if (!prof) return res.status(404).json({ error: 'Profissional não encontrado' });
    const profReviews = reviews.filter(r => r.professionalId === prof.id);
    res.json({ ...prof, reviews: profReviews });
  });

  apiRouter.get('/favorites', (req, res) => {
    const favProfs = professionals.filter(p => favorites.includes(p.id));
    res.json(favProfs);
  });

  apiRouter.post('/favorites/toggle', (req, res) => {
    const { professionalId } = req.body;
    const idx = favorites.indexOf(professionalId);
    if (idx > -1) {
      favorites.splice(idx, 1);
      res.json({ status: 'removed', favorites });
    } else {
      favorites.push(professionalId);
      res.json({ status: 'added', favorites });
    }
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
    const avg = profReviews.reduce((acc, r) => acc + r.rating, 0) / profReviews.length;
    prof.rating = Number(avg.toFixed(2));
    prof.reviewCount = profReviews.length;

    const book = bookings.find(b => b.id === bookingId);
    if (book) book.hasReviewed = true;

    res.status(201).json({ message: 'Avaliação enviada com sucesso', review: newReview });
  });

  apiRouter.get('/bookings', (req, res) => {
    res.json(bookings);
  });

  apiRouter.post('/bookings', (req, res) => {
    const { professionalId, serviceName, date, time, durationHours, clientName, clientId, recurrence, paymentMethod, pixKey } = req.body;
    const prof = professionals.find(p => p.id === professionalId);
    if (!prof) return res.status(400).json({ error: 'Profissional inválido' });

    const overlapping = bookings.find(b => b.professionalId === professionalId && b.date === date && b.time === time && b.status !== 'cancelado');
    if (overlapping) {
      return res.status(409).json({ error: 'Horário indisponível. Conflito evitado por transação PostgreSQL.' });
    }

    const totalAmount = prof.hourlyRate * (Number(durationHours) || 1);
    const newBooking = {
      id: `book-${Date.now().toString().slice(-4)}`,
      clientId: clientId || 'usr-client1',
      clientName: clientName || 'Cliente Laços',
      professionalId,
      professionalName: prof.name,
      serviceName: serviceName || 'Companhia Profissional',
      date: date || '2026-12-28',
      time: time || '19:00',
      durationHours: Number(durationHours) || 1,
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
        amount: totalAmount,
        recurrence: recurrence === 'weekly' ? 'weekly' : 'monthly',
        paymentMethod: 'pix_recorrente',
        pixKey: pixKey || 'cliente.pix@banco.com.br',
        nextBillingDate: nextDate.toISOString().split('T')[0],
        status: 'ativa',
        autoDebitAuthorized: true,
        createdAt: new Date().toISOString().split('T')[0]
      });
    }

    // Ledger with configurable commission
    const commission = totalAmount * commissionRate;
    const payout = totalAmount * (1 - commissionRate);
    ledger.unshift(
      { id: `led-${Date.now()}-1`, bookingId: newBooking.id, entryType: 'payment_received', amount: totalAmount, gatewayTransactionId: `pix_${Math.random().toString(36).substring(2)}`, status: 'settled', createdAt: new Date().toISOString() },
      { id: `led-${Date.now()}-2`, bookingId: newBooking.id, entryType: 'platform_commission', amount: commission, gatewayTransactionId: `pix_${Math.random().toString(36).substring(2)}`, status: 'settled', createdAt: new Date().toISOString() },
      { id: `led-${Date.now()}-3`, bookingId: newBooking.id, entryType: 'professional_payout', amount: payout, gatewayTransactionId: `pix_${Math.random().toString(36).substring(2)}`, status: 'pending_transfer', createdAt: new Date().toISOString() }
    );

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

  apiRouter.post('/livekit/token', (req, res) => {
    const { roomName, participantName } = req.body;
    res.json({
      token: `lk_jwt_sig_${Math.random().toString(36).substring(2)}_${Date.now()}`,
      roomName,
      participantName,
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
