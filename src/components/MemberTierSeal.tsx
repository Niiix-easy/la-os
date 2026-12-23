import React from 'react';
import { Crown } from 'lucide-react';

export type MembershipTier = 'founding' | 'vip' | 'standard';

interface MemberTierSealProps {
  tier?: MembershipTier;
  compact?: boolean;
  className?: string;
}

export const MemberTierSeal: React.FC<MemberTierSealProps> = ({
  tier = 'founding',
  compact = false,
  className = ''
}) => {
  if (tier === 'standard') return null;

  const isFounding = tier === 'founding';
  const label = isFounding
    ? compact
      ? 'Fundador'
      : 'Membro Fundador'
    : compact
      ? 'VIP'
      : 'Cliente VIP';
  const tooltip = isFounding
    ? 'Membro Fundador Laços · Acesso prioritário e benefícios exclusivos'
    : 'Cliente VIP Laços · Atendimento preferencial e vantagens dedicadas';

  return (
    <span
      className={`superhost-badge-sheen inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold tracking-wide border whitespace-nowrap shrink-0 shadow-xs ${
        isFounding
          ? 'bg-gradient-to-r from-[#263B32] via-[#314A3F] to-[#263B32] text-[#F4D392] border-[#D9AE5B]/60'
          : 'bg-gradient-to-r from-[#A65B45] via-[#B86A4F] to-[#8F4A36] text-[#FFF3DB] border-amber-200/55'
      } ${className}`}
      title={tooltip}
    >
      <Crown className="w-3 h-3 shrink-0 fill-current opacity-95" />
      <span>{label}</span>
    </span>
  );
};
