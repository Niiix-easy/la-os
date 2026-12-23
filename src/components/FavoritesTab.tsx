import React, { useMemo, useState } from 'react';
import {
  Heart,
  Search,
  Star,
  MapPin,
  Clock,
  CheckCircle,
  Calendar,
  Scale,
  Trash2,
  StickyNote,
  Check,
  Zap,
  BarChart2,
  MessageCircle
} from 'lucide-react';
import { VerifiedIdentitySeal } from './VerifiedIdentitySeal';
import { SuperhostBadge, isSuperhost } from './SuperhostBadge';
import { FavoriteHeartButton } from './FavoriteHeartButton';

export interface FavoriteProfessional {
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
  responseTimeMinutes?: number;
  favoriteNote?: string;
  nextAvailableSlots?: { date: string; time: string }[];
}

interface FavoritesTabProps {
  favoritesList: FavoriteProfessional[];
  compareIds: string[];
  justFavoritedId: string | null;
  currency: string;
  formatPrice: (brlAmount: number, decimals?: number) => string;
  onToggleFavorite: (profId: string, e: React.MouseEvent) => void;
  onClearAllFavorites: () => Promise<void>;
  onSaveNote: (profId: string, note: string) => Promise<void>;
  onToggleCompare: (profId: string, e?: React.MouseEvent) => void;
  onCompareAllFavorites: () => void;
  onQuickBook: (prof: FavoriteProfessional, date: string, time: string, hours: number) => void;
  onOpenDetails: (profId: string) => void;
  onOpenChat: (prof: FavoriteProfessional) => void;
  onExploreCatalog: () => void;
}

const DEPT_LABELS: Record<string, string> = {
  all: 'Todas',
  conversation: 'Conversas',
  social: 'Social',
  friends: 'Amigos',
  family: 'Família',
  events: 'Eventos',
  corporate: 'Corporativo'
};

const formatShortDate = (dateStr: string) => {
  const [, month, day] = dateStr.split('-');
  return `${day}/${month}`;
};

export const FavoritesTab: React.FC<FavoritesTabProps> = ({
  favoritesList,
  compareIds,
  justFavoritedId,
  currency,
  formatPrice,
  onToggleFavorite,
  onClearAllFavorites,
  onSaveNote,
  onToggleCompare,
  onCompareAllFavorites,
  onQuickBook,
  onOpenDetails,
  onOpenChat,
  onExploreCatalog
}) => {
  const [favSearch, setFavSearch] = useState('');
  const [favDept, setFavDept] = useState('all');
  const [favSort, setFavSort] = useState<'saved' | 'price_asc' | 'price_desc' | 'rating' | 'name'>('saved');
  const [confirmClear, setConfirmClear] = useState(false);

  // Per-card quick duration selection (defaults to 2h)
  const [durationsByProf, setDurationsByProf] = useState<Record<string, number>>({});
  // Per-card inline note editing state
  const [editingNoteId, setEditingNoteId] = useState<string | null>(null);
  const [noteDraft, setNoteDraft] = useState('');
  const [savedNoteId, setSavedNoteId] = useState<string | null>(null);

  const avgHourlyRate = useMemo(() => {
    if (favoritesList.length === 0) return 0;
    return favoritesList.reduce((sum, p) => sum + p.hourlyRate, 0) / favoritesList.length;
  }, [favoritesList]);

  const filteredFavorites = useMemo(() => {
    const q = favSearch.trim().toLowerCase();
    const list = favoritesList.filter((p) => {
      const matchesDept = favDept === 'all' || p.department === favDept;
      const matchesQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.location.toLowerCase().includes(q) ||
        p.departmentLabel.toLowerCase().includes(q) ||
        p.services.some((s) => s.toLowerCase().includes(q)) ||
        (p.favoriteNote || '').toLowerCase().includes(q);
      return matchesDept && matchesQuery;
    });

    const sorted = [...list];
    if (favSort === 'price_asc') sorted.sort((a, b) => a.hourlyRate - b.hourlyRate);
    if (favSort === 'price_desc') sorted.sort((a, b) => b.hourlyRate - a.hourlyRate);
    if (favSort === 'rating') sorted.sort((a, b) => b.rating - a.rating);
    if (favSort === 'name') sorted.sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'));
    return sorted;
  }, [favoritesList, favSearch, favDept, favSort]);

  const getDuration = (profId: string) => durationsByProf[profId] || 2;

  const handleStartEditNote = (prof: FavoriteProfessional) => {
    setEditingNoteId(prof.id);
    setNoteDraft(prof.favoriteNote || '');
  };

  const handleConfirmSaveNote = async (profId: string) => {
    await onSaveNote(profId, noteDraft);
    setEditingNoteId(null);
    setSavedNoteId(profId);
    setTimeout(() => {
      setSavedNoteId((prev) => (prev === profId ? null : prev));
    }, 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 lg:px-16 py-12 space-y-8">
      {/* Header & Summary Actions */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <span className="text-xs font-semibold text-[#A65B45] dark:text-[#E8BFA7] uppercase tracking-wider">
            Lista Pessoal & Agendamento Expresso
          </span>
          <h1 className="text-3xl font-serif font-bold text-[#263B32] dark:text-white mt-1">
            Profissionais Favoritos
          </h1>
          <div className="flex flex-wrap items-center gap-2 text-sm text-[#263B32]/75 dark:text-[#E8BFA7]/85 mt-1.5 tabular-nums">
            <span>{favoritesList.length} {favoritesList.length === 1 ? 'profissional salvo' : 'profissionais salvos'}</span>
            {favoritesList.length > 0 && (
              <>
                <span aria-hidden="true">·</span>
                <span>Tarifa média: {formatPrice(avgHourlyRate)}/h</span>
              </>
            )}
          </div>
        </div>

        {favoritesList.length > 0 && (
          <div className="flex flex-wrap items-center gap-2.5">
            {favoritesList.length >= 2 && (
              <button
                type="button"
                onClick={onCompareAllFavorites}
                className="px-4 py-2.5 bg-[#435B50] text-white text-xs font-semibold rounded-xl hover:bg-[#435B50]/90 transition shadow-sm flex items-center gap-1.5 whitespace-nowrap"
              >
                <Scale className="w-3.5 h-3.5" />
                Comparar Favoritos ({Math.min(favoritesList.length, 3)})
              </button>
            )}

            <button
              type="button"
              onClick={onExploreCatalog}
              className="px-4 py-2.5 bg-white dark:bg-[#263B32] text-[#263B32] dark:text-white border border-[#263B32]/15 dark:border-white/15 text-xs font-medium rounded-xl hover:border-[#A65B45] transition whitespace-nowrap"
            >
              + Adicionar do Catálogo
            </button>

            {!confirmClear ? (
              <button
                type="button"
                onClick={() => setConfirmClear(true)}
                className="px-3.5 py-2.5 text-xs font-medium text-gray-500 hover:text-red-600 dark:text-gray-400 dark:hover:text-red-400 bg-white/70 dark:bg-white/5 rounded-xl border border-[#263B32]/10 dark:border-white/10 transition flex items-center gap-1.5 whitespace-nowrap"
              >
                <Trash2 className="w-3.5 h-3.5" /> Limpar Lista
              </button>
            ) : (
              <div className="flex items-center gap-1.5 bg-red-50 dark:bg-red-950/40 px-3 py-1.5 rounded-xl border border-red-200 dark:border-red-800">
                <span className="text-[11px] font-semibold text-red-700 dark:text-red-300">Remover todos?</span>
                <button
                  type="button"
                  onClick={async () => {
                    await onClearAllFavorites();
                    setConfirmClear(false);
                  }}
                  className="px-2.5 py-1 bg-red-600 text-white text-[11px] font-semibold rounded-lg hover:bg-red-700 transition"
                >
                  Confirmar
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmClear(false)}
                  className="px-2 py-1 text-[11px] text-gray-600 dark:text-gray-300 hover:underline"
                >
                  Cancelar
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Filter & Management Toolbar */}
      {favoritesList.length > 0 && (
        <div className="bg-white dark:bg-[#263B32] p-4 rounded-2xl border border-[#263B32]/10 dark:border-white/10 shadow-xs space-y-3 transition-colors">
          <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3.5 top-3 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Buscar nos favoritos por nome, cidade, serviço ou nota..."
                value={favSearch}
                onChange={(e) => setFavSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2 text-xs sm:text-sm bg-[#F5EFE6] dark:bg-[#1A2621] text-[#263B32] dark:text-white rounded-xl border border-transparent focus:border-[#A65B45] focus:outline-none"
              />
            </div>

            <div className="flex items-center gap-2 self-end md:self-auto">
              <label className="text-xs text-gray-500 dark:text-gray-400 whitespace-nowrap">Ordenar por:</label>
              <select
                value={favSort}
                onChange={(e) => setFavSort(e.target.value as any)}
                className="px-3 py-2 text-xs bg-[#F5EFE6] dark:bg-[#1A2621] text-[#263B32] dark:text-white rounded-xl border border-[#263B32]/15 dark:border-white/15 font-medium focus:outline-none focus:border-[#A65B45]"
              >
                <option value="saved">Ordem salva</option>
                <option value="price_asc">Menor tarifa</option>
                <option value="price_desc">Maior tarifa</option>
                <option value="rating">Maior avaliação</option>
                <option value="name">Nome (A–Z)</option>
              </select>
            </div>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {Object.entries(DEPT_LABELS).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setFavDept(key)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg whitespace-nowrap transition ${
                  favDept === key
                    ? 'bg-[#A65B45] text-white shadow-xs'
                    : 'bg-[#F5EFE6] dark:bg-[#1A2621] text-[#263B32] dark:text-[#E8BFA7] hover:text-[#A65B45]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Main Content */}
      {favoritesList.length === 0 ? (
        <div className="bg-white dark:bg-[#263B32] p-12 rounded-2xl text-center border border-[#263B32]/10 dark:border-white/10 space-y-4">
          <Heart className="w-12 h-12 text-[#A65B45]/40 mx-auto" />
          <div className="space-y-1">
            <p className="text-lg font-serif font-bold text-[#263B32] dark:text-white">
              Você ainda não salvou nenhum profissional como favorito.
            </p>
            <p className="text-xs text-[#263B32]/70 dark:text-[#E8BFA7]/80 max-w-md mx-auto">
              Toque no coração em qualquer perfil do catálogo para salvá-lo aqui, adicionar lembretes pessoais e fazer reservas rápidas com 1 clique.
            </p>
          </div>
          <button
            type="button"
            onClick={onExploreCatalog}
            className="px-5 py-2.5 bg-[#A65B45] text-white text-xs font-semibold rounded-xl hover:bg-[#A65B45]/90 transition shadow-sm"
          >
            Explorar Catálogo
          </button>
        </div>
      ) : filteredFavorites.length === 0 ? (
        <div className="bg-white dark:bg-[#263B32] p-10 rounded-2xl text-center border border-[#263B32]/10 dark:border-white/10 space-y-3">
          <p className="text-base font-medium text-[#263B32] dark:text-white">
            Nenhum favorito corresponde aos filtros selecionados.
          </p>
          <button
            type="button"
            onClick={() => {
              setFavSearch('');
              setFavDept('all');
            }}
            className="px-4 py-2 bg-[#A65B45] text-white text-xs font-medium rounded-lg"
          >
            Limpar Filtros dos Favoritos
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredFavorites.map((prof) => {
            const isCompared = compareIds.includes(prof.id);
            const selectedHours = getDuration(prof.id);
            const slots = prof.nextAvailableSlots && prof.nextAvailableSlots.length > 0
              ? prof.nextAvailableSlots
              : [
                  { date: '2026-12-28', time: '18:00' },
                  { date: '2026-12-28', time: '19:00' },
                  { date: '2026-12-29', time: '14:00' }
                ];
            const primarySlot = slots[0];

            return (
              <div
                key={prof.id}
                className="group bg-white dark:bg-[#263B32] rounded-2xl overflow-hidden border border-[#263B32]/10 dark:border-white/10 shadow-sm hover:shadow-[0_22px_45px_-12px_rgba(166,91,69,0.22)] dark:hover:shadow-[0_22px_45px_-12px_rgba(0,0,0,0.7)] hover:border-[#A65B45]/45 transition-all duration-300 ease-out flex flex-col relative"
              >
                <FavoriteHeartButton
                  isFav={true}
                  justFavorited={justFavoritedId === prof.id}
                  onClick={(e) => onToggleFavorite(prof.id, e)}
                />

                <div className="relative h-56 bg-gray-200 dark:bg-gray-800 overflow-hidden">
                  <img
                    src={prof.avatar}
                    alt={prof.name}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-60 pointer-events-none" />
                  <div className="absolute top-3 left-3">
                    {isSuperhost(prof) ? (
                      <SuperhostBadge
                        responseTimeMinutes={prof.responseTimeMinutes}
                        responseTime={prof.responseTime}
                        variant="card"
                      />
                    ) : (
                      <span className="inline-flex bg-[#263B32]/85 backdrop-blur-md text-white text-xs px-2.5 py-1 rounded-lg font-medium">
                        {prof.badge}
                      </span>
                    )}
                  </div>
                  <div className="absolute bottom-3 right-3 bg-white/95 dark:bg-black/85 backdrop-blur-md text-[#263B32] dark:text-white text-xs px-2.5 py-1 rounded-lg font-bold flex items-center gap-1 shadow-md tabular-nums">
                    <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                    <span>{prof.rating.toFixed(2)}</span>
                    <span className="text-gray-400 font-normal">({prof.reviewCount})</span>
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col space-y-4">
                  {/* Profile Title & Meta */}
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-lg font-serif font-bold text-[#263B32] dark:text-white">
                        {prof.name}
                      </h3>
                      {prof.verified && (
                        <VerifiedIdentitySeal variant="compact" internalStaff={prof.internalStaff} />
                      )}
                    </div>
                    <p className="text-xs text-[#A65B45] dark:text-[#E8BFA7] font-medium mt-0.5">
                      {prof.departmentLabel}
                    </p>
                    <div className="flex items-center gap-3 text-[11px] text-gray-500 dark:text-gray-400 mt-2">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5" /> {prof.location}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" /> {prof.responseTime}
                      </span>
                    </div>
                  </div>

                  {/* Personal Note Management */}
                  <div className="bg-[#F5EFE6]/70 dark:bg-white/5 rounded-xl p-3 border border-[#263B32]/10 dark:border-white/10">
                    {editingNoteId === prof.id ? (
                      <div className="space-y-2">
                        <textarea
                          rows={2}
                          value={noteDraft}
                          onChange={(e) => setNoteDraft(e.target.value)}
                          maxLength={160}
                          placeholder="Ex: Preferir encontros após 19h, excelente conversa..."
                          className="w-full p-2 text-xs bg-white dark:bg-[#1A2621] text-[#263B32] dark:text-white rounded-lg border border-[#263B32]/20 dark:border-white/20 focus:outline-none focus:border-[#A65B45]"
                        />
                        <div className="flex items-center justify-end gap-2">
                          <button
                            type="button"
                            onClick={() => setEditingNoteId(null)}
                            className="px-2.5 py-1 text-[11px] text-gray-500 hover:text-[#263B32] dark:hover:text-white"
                          >
                            Cancelar
                          </button>
                          <button
                            type="button"
                            onClick={() => handleConfirmSaveNote(prof.id)}
                            className="px-3 py-1 bg-[#435B50] text-white text-[11px] font-semibold rounded-lg hover:bg-[#435B50]/90 transition"
                          >
                            Salvar Nota
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="flex items-start justify-between gap-2">
                        <div className="text-xs text-[#263B32]/80 dark:text-gray-200 flex items-start gap-1.5">
                          <StickyNote className="w-3.5 h-3.5 text-[#A65B45] dark:text-[#E8BFA7] shrink-0 mt-0.5" />
                          <span>
                            {prof.favoriteNote ? (
                              prof.favoriteNote
                            ) : (
                              <span className="text-gray-400 italic">Sem anotação pessoal</span>
                            )}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleStartEditNote(prof)}
                          className="text-[11px] font-semibold text-[#A65B45] dark:text-[#E8BFA7] hover:underline whitespace-nowrap shrink-0 flex items-center gap-1"
                        >
                          {savedNoteId === prof.id ? (
                            <span className="text-emerald-600 dark:text-emerald-400 flex items-center gap-0.5">
                              <Check className="w-3 h-3" /> Salva
                            </span>
                          ) : prof.favoriteNote ? (
                            'Editar'
                          ) : (
                            '+ Nota'
                          )}
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Quick Booking Panel */}
                  <div className="pt-2 border-t border-gray-100 dark:border-white/10 space-y-3 mt-auto">
                    <div className="flex items-center justify-between gap-2">
                      <div>
                        <span className="text-[11px] text-gray-400 block">
                          Reserva Rápida ({selectedHours}h)
                        </span>
                        <span className="text-lg font-bold text-[#263B32] dark:text-white tabular-nums">
                          {formatPrice(prof.hourlyRate * selectedHours)}
                        </span>
                        {currency !== 'BRL' && (
                          <span className="block text-[10px] text-gray-400 tabular-nums">
                            Base: R$ {prof.hourlyRate * selectedHours},00 ({formatPrice(prof.hourlyRate)}/h)
                          </span>
                        )}
                      </div>

                      {/* Quick Duration Segmented Selector */}
                      <div className="flex items-center gap-1 bg-[#F5EFE6] dark:bg-[#1A2621] p-1 rounded-xl border border-[#263B32]/10 dark:border-white/10">
                        {[1, 2, 3].map((h) => (
                          <button
                            key={h}
                            type="button"
                            onClick={() => setDurationsByProf((prev) => ({ ...prev, [prof.id]: h }))}
                            className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition tabular-nums ${
                              selectedHours === h
                                ? 'bg-[#A65B45] text-white shadow-xs'
                                : 'text-[#263B32]/75 dark:text-gray-300 hover:text-[#A65B45]'
                            }`}
                          >
                            {h}h
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Next Available Real-Time Slots */}
                    <div className="space-y-1.5">
                      <span className="text-[11px] font-medium text-gray-500 dark:text-gray-400 flex items-center gap-1">
                        <Calendar className="w-3 h-3 text-[#435B50] dark:text-[#E8BFA7]" />
                        Próximos horários livres (clique para agendar):
                      </span>
                      <div className="grid grid-cols-3 gap-1.5">
                        {slots.slice(0, 3).map((slot, i) => (
                          <button
                            key={`${slot.date}-${slot.time}-${i}`}
                            type="button"
                            onClick={() => onQuickBook(prof, slot.date, slot.time, selectedHours)}
                            className="px-2 py-1.5 rounded-lg bg-[#F5EFE6]/80 dark:bg-white/5 hover:bg-[#A65B45] text-[#263B32] dark:text-white hover:text-white border border-[#263B32]/12 dark:border-white/15 hover:border-[#A65B45] text-[11px] font-semibold transition text-center tabular-nums whitespace-nowrap"
                            title={`Reservar ${selectedHours}h em ${formatShortDate(slot.date)} às ${slot.time}`}
                          >
                            {formatShortDate(slot.date)} · {slot.time}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex items-center gap-1.5 pt-1">
                      <button
                        type="button"
                        onClick={() => onOpenDetails(prof.id)}
                        className="p-2.5 bg-[#435B50]/10 dark:bg-white/10 text-[#435B50] dark:text-white rounded-xl hover:bg-[#435B50]/20 transition"
                        title="Estatísticas e avaliações"
                      >
                        <BarChart2 className="w-4 h-4" />
                      </button>

                      <button
                        type="button"
                        onClick={() => onOpenChat(prof)}
                        className="p-2.5 bg-[#435B50]/10 dark:bg-white/10 text-[#435B50] dark:text-[#E8BFA7] rounded-xl hover:bg-[#435B50] hover:text-white transition"
                        title="Chat rápido antes da reserva"
                        aria-label={`Chat rápido com ${prof.name}`}
                      >
                        <MessageCircle className="w-4 h-4" />
                      </button>

                      <button
                        type="button"
                        onClick={(e) => onToggleCompare(prof.id, e)}
                        className={`px-3 py-2.5 rounded-xl text-xs font-medium border transition flex items-center gap-1 whitespace-nowrap ${
                          isCompared
                            ? 'bg-[#435B50] text-white border-[#435B50]'
                            : 'bg-[#F5EFE6]/80 dark:bg-white/5 text-[#263B32] dark:text-[#E8BFA7] border-[#263B32]/15 dark:border-white/15 hover:border-[#A65B45]'
                        }`}
                        title={isCompared ? 'Remover da comparação' : 'Comparar profissional'}
                      >
                        <Scale className="w-3.5 h-3.5" />
                        {isCompared ? 'Comparado' : 'Comparar'}
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          onQuickBook(prof, primarySlot.date, primarySlot.time, selectedHours)
                        }
                        className="flex-1 px-3 py-2.5 bg-[#A65B45] text-white text-xs font-semibold rounded-xl hover:bg-[#A65B45]/90 transition shadow-sm flex items-center justify-center gap-1.5 whitespace-nowrap"
                      >
                        <Zap className="w-3.5 h-3.5" />
                        Reserva Rápida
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
  );
};
