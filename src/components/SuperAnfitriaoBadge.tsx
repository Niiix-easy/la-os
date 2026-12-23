import React from 'react';
import { Crown } from 'lucide-react';

export function isSuperAnfitriao(prof: {
  completedSessions?: number;
  rating?: number;
}): boolean {
  const sessions = Number(prof.completedSessions ?? 0);
  const rating = Number(prof.rating ?? 0);
  return sessions > 100 && rating > 4.9;
}

interface SuperAnfitriaoBadgeProps {
  completedSessions?: number;
  rating?: number;
  variant?: 'card' | 'detail';
  className?: string;
}

export const SuperAnfitriaoBadge: React.FC<SuperAnfitriaoBadgeProps> = ({
  completedSessions = 0,
  rating = 0,
  variant = 'card',
  className = ''
}) => {
  if (!isSuperAnfitriao({ completedSessions, rating })) return null;

  if (variant === 'detail') {
    return (
      <span
        className={`super-anfitriao-sheen inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r from-amber-600 via-yellow-500 to-amber-600 text-white text-xs font-bold shadow-md border border-yellow-200/75 whitespace-nowrap ${className}`}
        title={`Super-Anfitrião · ${completedSessions} atendimentos concluídos e avaliação média de ${rating.toFixed(2)}`}
      >
        <Crown className="w-3.5 h-3.5 fill-yellow-100 text-yellow-100 shrink-0" />
        <span>Super-Anfitrião</span>
        <span aria-hidden="true" className="text-yellow-100/80">·</span>
        <span className="font-semibold tabular-nums text-yellow-50">
          {completedSessions} atend. · {rating.toFixed(2)}★
        </span>
      </span>
    );
  }

  return (
    <span
      className={`super-anfitriao-sheen inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-gradient-to-r from-amber-600 via-yellow-500 to-amber-600 text-white text-[11px] font-bold shadow-lg border border-yellow-200/75 backdrop-blur-md whitespace-nowrap ${className}`}
      title={`Super-Anfitrião · ${completedSessions} atendimentos realizados · Avaliação ${rating.toFixed(2)}`}
    >
      <Crown className="w-3.5 h-3.5 fill-yellow-100 text-yellow-100 shrink-0" />
      <span>Super-Anfitrião</span>
      <span aria-hidden="true" className="text-yellow-100/75">·</span>
      <span className="text-[10px] font-semibold tabular-nums text-yellow-50">
        {completedSessions}+
      </span>
    </span>
  );
};
