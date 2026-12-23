import React from 'react';
import { Star, CheckCircle, MapPin, Clock, Check, Trash2, Calendar, Award, Globe } from 'lucide-react';
import { AnimatedModal } from './AnimatedModal';

export interface ComparableProfessional {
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
  completionRate?: string;
}

interface CompareModalProps {
  isOpen: boolean;
  onClose: () => void;
  professionals: ComparableProfessional[];
  onRemove: (id: string) => void;
  onClearAll: () => void;
  onSelectToBook: (prof: ComparableProfessional) => void;
  formatPrice: (brlAmount: number, decimals?: number) => string;
  currency: string;
}

export const CompareModal: React.FC<CompareModalProps> = ({
  isOpen,
  onClose,
  professionals,
  onRemove,
  onClearAll,
  onSelectToBook,
  formatPrice,
  currency
}) => {
  const lowestRate =
    professionals.length >= 2 ? Math.min(...professionals.map((p) => p.hourlyRate)) : null;
  const highestRating =
    professionals.length >= 2 ? Math.max(...professionals.map((p) => p.rating)) : null;

  return (
    <AnimatedModal
      isOpen={isOpen}
      onClose={onClose}
      maxWidthClass="max-w-5xl"
      paddingClass="p-6 sm:p-8"
    >
      <div className="space-y-6">
        <div className="pr-8 flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-[#263B32]/10 dark:border-white/10 pb-4">
          <div>
            <span className="text-xs font-semibold text-[#A65B45] dark:text-[#E8BFA7] uppercase tracking-wider">
              Comparação Lado a Lado
            </span>
            <h2 className="text-2xl font-serif font-bold text-[#263B32] dark:text-white mt-1">
              Comparar Profissionais Selecionados ({professionals.length}/3)
            </h2>
            <p className="text-xs text-[#263B32]/70 dark:text-[#E8BFA7]/80 mt-1">
              Avalie tarifas horárias, avaliações de clientes, idiomas e serviços inclusos para escolher o melhor perfil.
            </p>
          </div>

          {professionals.length > 0 && (
            <button
              type="button"
              onClick={() => {
                onClearAll();
                onClose();
              }}
              className="self-start sm:self-auto px-3 py-1.5 text-xs font-medium text-gray-500 hover:text-red-600 dark:text-gray-400 dark:hover:text-red-400 flex items-center gap-1.5 transition"
            >
              <Trash2 className="w-3.5 h-3.5" /> Limpar seleção
            </button>
          )}
        </div>

        {professionals.length === 0 ? (
          <div className="py-12 text-center space-y-3">
            <p className="text-sm text-[#263B32]/80 dark:text-gray-300">
              Selecione até 3 profissionais no catálogo clicando em <strong>Comparar</strong> nos cards.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 bg-[#A65B45] text-white text-xs font-medium rounded-xl hover:bg-[#A65B45]/90 transition"
            >
              Voltar ao Catálogo
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto pb-2">
            <div
              className={`grid gap-4 min-w-[640px] ${
                professionals.length === 1
                  ? 'grid-cols-1 max-w-md mx-auto'
                  : professionals.length === 2
                  ? 'grid-cols-2'
                  : 'grid-cols-3'
              }`}
            >
              {professionals.map((prof) => {
                const isBestPrice = lowestRate !== null && prof.hourlyRate === lowestRate;
                const isTopRated = highestRating !== null && prof.rating === highestRating;

                return (
                  <div
                    key={prof.id}
                    className="bg-white dark:bg-[#263B32] rounded-2xl border border-[#263B32]/12 dark:border-white/12 flex flex-col overflow-hidden shadow-xs"
                  >
                    {/* Profile Header */}
                    <div className="p-5 border-b border-[#263B32]/10 dark:border-white/10 flex flex-col items-center text-center relative">
                      <button
                        type="button"
                        onClick={() => onRemove(prof.id)}
                        className="absolute top-3 right-3 text-[11px] font-medium text-gray-400 hover:text-red-500 px-2 py-1 rounded-lg hover:bg-red-50 dark:hover:bg-white/10 transition"
                        title={`Remover ${prof.name} da comparação`}
                      >
                        Remover
                      </button>

                      <img
                        src={prof.avatar}
                        alt={prof.name}
                        className="w-20 h-20 rounded-2xl object-cover shadow-md border-2 border-[#A65B45]/40"
                        referrerPolicy="no-referrer"
                      />

                      <h3 className="text-lg font-serif font-bold text-[#263B32] dark:text-white mt-3 flex items-center justify-center gap-1.5">
                        {prof.name}
                        {prof.verified && (
                          <CheckCircle className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                        )}
                      </h3>
                      <p className="text-xs text-[#A65B45] dark:text-[#E8BFA7] font-medium mt-0.5">
                        {prof.departmentLabel}
                      </p>
                      <span className="text-[11px] text-gray-500 dark:text-gray-400 mt-1">
                        {prof.badge} · {prof.internalStaff ? 'Equipe Interna' : 'Autônomo Verificado'}
                      </span>
                    </div>

                    {/* Comparison Rows */}
                    <div className="p-5 space-y-4 flex-1 text-xs">
                      {/* Hourly Rate */}
                      <div className="pb-3 border-b border-[#263B32]/8 dark:border-white/10">
                        <div className="flex items-center justify-between text-gray-400 mb-1">
                          <span>Tarifa por Hora</span>
                          {isBestPrice && (
                            <span className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                              <Award className="w-3.5 h-3.5" /> Menor tarifa
                            </span>
                          )}
                        </div>
                        <div className="text-xl font-serif font-bold text-[#263B32] dark:text-white tabular-nums">
                          {formatPrice(prof.hourlyRate)}
                          <span className="text-xs font-sans font-normal text-gray-400">/h</span>
                        </div>
                        {currency !== 'BRL' && (
                          <span className="text-[10px] text-gray-400 tabular-nums">
                            Base: R$ {prof.hourlyRate},00/h
                          </span>
                        )}
                      </div>

                      {/* Rating */}
                      <div className="pb-3 border-b border-[#263B32]/8 dark:border-white/10">
                        <div className="flex items-center justify-between text-gray-400 mb-1">
                          <span>Avaliação Média</span>
                          {isTopRated && (
                            <span className="text-[11px] font-semibold text-amber-600 dark:text-amber-400">
                              Maior nota
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-1.5 font-bold text-sm text-[#263B32] dark:text-white tabular-nums">
                          <Star className="w-4 h-4 fill-amber-500 text-amber-500" />
                          <span>{prof.rating.toFixed(2)}</span>
                          <span className="text-xs font-normal text-gray-400">
                            ({prof.reviewCount} avaliações)
                          </span>
                        </div>
                      </div>

                      {/* Response & Completion */}
                      <div className="pb-3 border-b border-[#263B32]/8 dark:border-white/10 space-y-1.5">
                        <div className="flex items-center justify-between">
                          <span className="text-gray-400 flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5" /> Resposta
                          </span>
                          <span className="font-semibold text-[#263B32] dark:text-white tabular-nums">
                            {prof.responseTime}
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-gray-400">Conclusão</span>
                          <span className="font-semibold text-emerald-600 dark:text-emerald-400 tabular-nums">
                            {prof.completionRate || '99.0%'}
                          </span>
                        </div>
                      </div>

                      {/* Location & Languages */}
                      <div className="pb-3 border-b border-[#263B32]/8 dark:border-white/10 space-y-1.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-gray-400 flex items-center gap-1 shrink-0">
                            <MapPin className="w-3.5 h-3.5" /> Cidade
                          </span>
                          <span className="font-medium text-[#263B32] dark:text-white text-right">
                            {prof.location}
                          </span>
                        </div>
                        <div className="flex items-start justify-between gap-2">
                          <span className="text-gray-400 flex items-center gap-1 shrink-0">
                            <Globe className="w-3.5 h-3.5" /> Idiomas
                          </span>
                          <span className="font-medium text-[#263B32] dark:text-white text-right">
                            {prof.languages.join(' · ')}
                          </span>
                        </div>
                      </div>

                      {/* Services */}
                      <div className="pb-3 border-b border-[#263B32]/8 dark:border-white/10">
                        <span className="text-gray-400 block mb-2">Serviços Oferecidos</span>
                        <ul className="space-y-1.5">
                          {prof.services.map((srv, i) => (
                            <li
                              key={i}
                              className="flex items-start gap-1.5 text-[#263B32]/90 dark:text-gray-200"
                            >
                              <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                              <span>{srv}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Bio */}
                      <div>
                        <span className="text-gray-400 block mb-1">Resumo do Perfil</span>
                        <p className="text-[#263B32]/75 dark:text-[#E8BFA7]/85 leading-relaxed line-clamp-3">
                          {prof.bio}
                        </p>
                      </div>
                    </div>

                    {/* Action Button */}
                    <div className="p-4 bg-[#F5EFE6]/60 dark:bg-black/20 border-t border-[#263B32]/10 dark:border-white/10">
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onSelectToBook(prof);
                        }}
                        className="w-full py-2.5 px-4 bg-[#A65B45] text-white text-xs font-semibold rounded-xl hover:bg-[#A65B45]/90 transition shadow-sm flex items-center justify-center gap-1.5"
                      >
                        <Calendar className="w-3.5 h-3.5" />
                        Reservar com {prof.name.split(' ')[0]}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </AnimatedModal>
  );
};
