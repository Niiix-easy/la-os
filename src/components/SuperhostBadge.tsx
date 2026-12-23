import React from 'react';
import { Zap } from 'lucide-react';

export function getResponseTimeMinutes(prof: {
  responseTimeMinutes?: number;
  responseTime?: string;
}): number | null {
  if (typeof prof.responseTimeMinutes === 'number' && Number.isFinite(prof.responseTimeMinutes)) {
    return prof.responseTimeMinutes;
  }
  if (typeof prof.responseTime === 'string') {
    const match = prof.responseTime.match(/(\d+)\s*min/i);
    if (match) return Number(match[1]);
  }
  return null;
}

export function isSuperhost(prof: {
  responseTimeMinutes?: number;
  responseTime?: string;
}): boolean {
  const mins = getResponseTimeMinutes(prof);
  return mins !== null && mins < 5;
}

interface SuperhostBadgeProps {
  responseTimeMinutes?: number;
  responseTime?: string;
  variant?: 'card' | 'detail';
  className?: string;
}

export const SuperhostBadge: React.FC<SuperhostBadgeProps> = ({
  responseTimeMinutes,
  responseTime,
  variant = 'card',
  className = ''
}) => {
  const mins = getResponseTimeMinutes({ responseTimeMinutes, responseTime });
  if (mins === null || mins >= 5) return null;

  if (variant === 'detail') {
    return (
      <span
        className={`superhost-badge-sheen inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r from-[#A65B45] via-[#C17A53] to-[#A65B45] text-white text-xs font-bold shadow-sm border border-amber-200/50 whitespace-nowrap ${className}`}
        title={`Profissional em Destaque · Tempo médio de resposta de apenas ${mins} min`}
      >
        <Zap className="w-3.5 h-3.5 fill-amber-200 text-amber-200 shrink-0" />
        <span>Superhost</span>
        <span aria-hidden="true" className="text-white/70">·</span>
        <span className="font-semibold tabular-nums text-amber-100">Resp. {mins} min</span>
      </span>
    );
  }

  return (
    <span
      className={`superhost-badge-sheen inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-gradient-to-r from-[#A65B45] via-[#C17A53] to-[#8F4A36] text-white text-xs font-bold shadow-md border border-amber-200/55 backdrop-blur-md whitespace-nowrap ${className}`}
      title={`Superhost · Profissional em Destaque com resposta em ${mins} min (inferior a 5 min)`}
    >
      <Zap className="w-3.5 h-3.5 fill-amber-200 text-amber-200 shrink-0" />
      <span>Superhost</span>
      <span aria-hidden="true" className="text-white/65">·</span>
      <span className="text-[10px] font-semibold tabular-nums text-amber-100">{mins} min</span>
    </span>
  );
};
