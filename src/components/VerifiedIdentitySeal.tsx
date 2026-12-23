import React, { useState } from 'react';
import { ShieldCheck, BadgeCheck, Check, ChevronDown, Fingerprint, FileCheck2, UserCheck } from 'lucide-react';

interface VerifiedIdentitySealProps {
  variant?: 'compact' | 'featured' | 'avatar';
  internalStaff?: boolean;
}

const VERIFICATION_STEPS = [
  {
    icon: Fingerprint,
    label: 'Biometria Facial',
    detail: 'Prova de vida (liveness) aprovada contra fraudes de imagem.'
  },
  {
    icon: FileCheck2,
    label: 'Documento Gov.br',
    detail: 'Identidade civil oficial validada com foto e titularidade.'
  },
  {
    icon: UserCheck,
    label: 'Antecedentes Auditados',
    detail: 'Checagem de segurança concluída sem pendências restritivas.'
  }
];

export const VerifiedIdentitySeal: React.FC<VerifiedIdentitySealProps> = ({
  variant = 'compact',
  internalStaff = false
}) => {
  const [expanded, setExpanded] = useState(false);

  if (variant === 'avatar') {
    return (
      <div
        className="w-8 h-8 rounded-full bg-emerald-600 dark:bg-emerald-500 text-white flex items-center justify-center shadow-lg ring-2 ring-[#F5EFE6] dark:ring-[#1A2621]"
        title="Identidade civil, biometria facial e antecedentes verificados pela equipe Laços"
        aria-label="Identidade verificada"
      >
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full border-2 border-emerald-400/70 verified-seal-halo pointer-events-none"
        />
        <ShieldCheck className="w-4 h-4 relative verified-seal-check" />
      </div>
    );
  }

  if (variant === 'compact') {
    return (
      <div
        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-500/12 dark:bg-emerald-400/15 border border-emerald-600/25 dark:border-emerald-400/30 text-emerald-800 dark:text-emerald-200 verified-seal-sheen"
        title="Identidade civil, biometria facial e antecedentes verificados pela equipe Laços"
      >
        <span className="relative flex items-center justify-center w-4 h-4 shrink-0">
          <svg
            viewBox="0 0 24 24"
            className="w-4 h-4 text-emerald-600/35 dark:text-emerald-300/35 verified-seal-orbit"
            fill="none"
            aria-hidden="true"
          >
            <circle
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeDasharray="3 3"
            />
          </svg>
          <BadgeCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-300 absolute verified-seal-check" />
        </span>
        <span className="text-[11px] font-semibold tracking-tight whitespace-nowrap">
          {internalStaff ? 'Verificado · Equipe Pro' : 'Identidade Verificada'}
        </span>
      </div>
    );
  }

  return (
    <div className="verified-seal-sheen rounded-2xl bg-gradient-to-r from-emerald-50 via-teal-50/75 to-[#F5EFE6] dark:from-emerald-950/65 dark:via-[#1E332B] dark:to-[#1E2E27] border border-emerald-600/30 dark:border-emerald-400/30 p-4 shadow-xs space-y-3">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="relative w-14 h-14 shrink-0 flex items-center justify-center">
            <span
              aria-hidden="true"
              className="absolute inset-1 rounded-full border-2 border-emerald-500/45 verified-seal-halo pointer-events-none"
            />
            <svg
              viewBox="0 0 48 48"
              className="w-14 h-14 text-emerald-500/45 dark:text-emerald-400/40 verified-seal-orbit"
              fill="none"
              aria-hidden="true"
            >
              <circle
                cx="24"
                cy="24"
                r="21"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeDasharray="4 4"
              />
            </svg>
            <div className="w-10 h-10 rounded-xl bg-emerald-600 dark:bg-emerald-500 text-white flex items-center justify-center shadow-md absolute verified-seal-check">
              <ShieldCheck className="w-5 h-5" />
            </div>
          </div>

          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-sm font-serif font-bold text-emerald-950 dark:text-emerald-100 tracking-tight">
                Selo Oficial de Identidade Verificada
              </span>
              {internalStaff && (
                <span className="text-[11px] font-semibold text-[#A65B45] dark:text-[#E8BFA7]">
                  · Equipe Interna Auditada
                </span>
              )}
            </div>
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] text-emerald-800/85 dark:text-emerald-200/85 mt-1">
              <span className="inline-flex items-center gap-1">
                <Check className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
                Biometria Facial
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1">
                <Check className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
                Documento Gov.br
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1">
                <Check className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
                Antecedentes Validados
              </span>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white/80 dark:bg-black/25 hover:bg-white dark:hover:bg-black/40 border border-emerald-600/20 dark:border-emerald-400/25 text-[11px] font-semibold text-emerald-800 dark:text-emerald-200 transition whitespace-nowrap self-start sm:self-center shrink-0"
        >
          <span>{expanded ? 'Ocultar critérios' : 'Ver critérios'}</span>
          <ChevronDown
            className={`w-3.5 h-3.5 transition-transform duration-200 motion-reduce:transition-none ${
              expanded ? 'rotate-180' : ''
            }`}
          />
        </button>
      </div>

      <div
        className={`grid transition-[grid-template-rows,opacity] duration-250 ease-out motion-reduce:transition-none ${
          expanded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="overflow-hidden">
          <div className="pt-3 border-t border-emerald-600/15 dark:border-emerald-400/20 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {VERIFICATION_STEPS.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.label}
                  className="bg-white/75 dark:bg-black/20 rounded-xl p-3 border border-emerald-600/15 dark:border-emerald-400/15 space-y-1"
                >
                  <div className="flex items-center gap-1.5 text-emerald-800 dark:text-emerald-200 text-xs font-semibold">
                    <Icon className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                    <span>{step.label}</span>
                  </div>
                  <p className="text-[11px] text-emerald-900/75 dark:text-emerald-100/75 leading-snug">
                    {step.detail}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
