import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Globe, Check, ChevronDown, X, Search, Sparkles } from 'lucide-react';

export interface LanguageOption {
  name: string;
  code: string;
  nativeLabel: string;
  count?: number;
}

export type FluencyLevel = 'all' | 'basico' | 'intermediario' | 'avancado' | 'nativo';

export const FLUENCY_OPTIONS: { id: FluencyLevel; label: string; shortLabel: string; hint: string }[] = [
  { id: 'all', label: 'Qualquer', shortLabel: 'Qualquer', hint: 'Todos os níveis de domínio' },
  { id: 'basico', label: 'Básico+', shortLabel: 'Bás+', hint: 'Conversação simples ou superior' },
  { id: 'intermediario', label: 'Intermed.+', shortLabel: 'Int+', hint: 'Intermediário ou superior' },
  { id: 'avancado', label: 'Avançado+', shortLabel: 'Avanç+', hint: 'Fluente / Avançado ou Nativo' },
  { id: 'nativo', label: 'Nativo', shortLabel: 'Nativo', hint: 'Domínio nativo do idioma' }
];

interface LanguageMultiSelectProps {
  options: LanguageOption[];
  selectedLanguages: string[];
  onChangeSelected: (languages: string[]) => void;
  matchMode: 'all' | 'any';
  onChangeMatchMode: (mode: 'all' | 'any') => void;
  bilingualOnly: boolean;
  onChangeBilingualOnly: (value: boolean) => void;
  minFluency: FluencyLevel;
  onChangeMinFluency: (level: FluencyLevel) => void;
}

export const LanguageMultiSelect: React.FC<LanguageMultiSelectProps> = ({
  options,
  selectedLanguages,
  onChangeSelected,
  matchMode,
  onChangeMatchMode,
  bilingualOnly,
  onChangeBilingualOnly,
  minFluency,
  onChangeMinFluency
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [langSearch, setLangSearch] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const filteredOptions = useMemo(() => {
    const q = langSearch.trim().toLowerCase();
    if (!q) return options;
    return options.filter(
      (opt) =>
        opt.name.toLowerCase().includes(q) ||
        opt.nativeLabel.toLowerCase().includes(q) ||
        opt.code.toLowerCase().includes(q)
    );
  }, [options, langSearch]);

  const toggleLanguage = (langName: string) => {
    if (selectedLanguages.includes(langName)) {
      onChangeSelected(selectedLanguages.filter((l) => l !== langName));
    } else {
      onChangeSelected([...selectedLanguages, langName]);
    }
  };

  const applyBilingualPreset = (langs: string[]) => {
    onChangeMatchMode('all');
    onChangeBilingualOnly(true);
    onChangeSelected(langs);
  };

  const clearAll = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    onChangeSelected([]);
    onChangeBilingualOnly(false);
    onChangeMinFluency('all');
    setLangSearch('');
  };

  const hasActiveFilter = selectedLanguages.length > 0 || bilingualOnly || minFluency !== 'all';

  const summaryLabel = useMemo(() => {
    const fluencySuffix =
      minFluency !== 'all'
        ? ` · ${FLUENCY_OPTIONS.find((f) => f.id === minFluency)?.label || minFluency}`
        : '';
    if (selectedLanguages.length === 0) {
      if (bilingualOnly) return `Bilíngues (2+)${fluencySuffix}`;
      if (minFluency !== 'all') return `Fluência: ${FLUENCY_OPTIONS.find((f) => f.id === minFluency)?.label}`;
      return 'Todos os Idiomas';
    }
    if (selectedLanguages.length === 1) {
      return `${bilingualOnly ? `${selectedLanguages[0]} + Bilíngue` : selectedLanguages[0]}${fluencySuffix}`;
    }
    if (selectedLanguages.length === 2) {
      return `${selectedLanguages[0]} ${matchMode === 'all' ? '+' : 'ou'} ${selectedLanguages[1]}${fluencySuffix}`;
    }
    return `${selectedLanguages.length} idiomas (${matchMode === 'all' ? 'Todos' : 'Qualquer'})${fluencySuffix}`;
  }, [selectedLanguages, bilingualOnly, matchMode, minFluency]);

  return (
    <div ref={containerRef} className="relative">
      <div className="flex items-center gap-1.5">
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          aria-haspopup="listbox"
          className={`flex items-center gap-2 px-3.5 py-2 text-xs rounded-xl border font-medium transition shadow-sm whitespace-nowrap ${
            hasActiveFilter
              ? 'bg-[#435B50] text-white border-[#435B50] hover:bg-[#435B50]/90'
              : 'bg-[#F5EFE6] dark:bg-[#1A2621] text-[#263B32] dark:text-white border-[#263B32]/20 dark:border-white/20 hover:border-[#A65B45]'
          }`}
          title="Abrir Seletor Múltiplo de Idiomas"
        >
          <Globe className={`w-4 h-4 shrink-0 ${hasActiveFilter ? 'text-[#E8BFA7]' : 'text-[#A65B45] dark:text-[#E8BFA7]'}`} />
          <span className="max-w-[180px] truncate">{summaryLabel}</span>
          {selectedLanguages.length > 0 && (
            <span className="px-1.5 py-0.5 text-[10px] font-bold rounded-md bg-white/20 text-white tabular-nums">
              {selectedLanguages.length}
            </span>
          )}
          <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
        </button>

        {hasActiveFilter && (
          <button
            type="button"
            onClick={clearAll}
            className="p-2 text-xs text-gray-500 hover:text-red-500 hover:bg-red-50 dark:hover:bg-white/10 rounded-lg transition"
            title="Limpar filtro de idiomas"
            aria-label="Limpar filtro de idiomas"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {isOpen && (
        <div
          className="absolute right-0 mt-2 w-[320px] sm:w-[370px] z-40 bg-white dark:bg-[#1E2E27] rounded-2xl border border-[#263B32]/15 dark:border-white/15 shadow-2xl p-4 space-y-3.5 modal-panel-enter"
          role="dialog"
          aria-label="Filtro avançado de idiomas"
        >
          {/* Header & Bilingual Match Mode */}
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="text-xs font-bold text-[#263B32] dark:text-white flex items-center gap-1.5">
                <Globe className="w-3.5 h-3.5 text-[#A65B45] dark:text-[#E8BFA7]" />
                Seletor Múltiplo de Idiomas
              </h3>
              <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-0.5">
                Combine idiomas para encontrar profissionais bilíngues
              </p>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="p-1 text-gray-400 hover:text-[#263B32] dark:hover:text-white rounded-lg"
              aria-label="Fechar seletor de idiomas"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Match Logic Toggle: ALL (Bilingual intersection) vs ANY (Union) */}
          <div className="grid grid-cols-2 gap-1 p-1 bg-[#F5EFE6] dark:bg-[#15201B] rounded-xl border border-[#263B32]/10 dark:border-white/10">
            <button
              type="button"
              onClick={() => onChangeMatchMode('all')}
              className={`px-2.5 py-1.5 rounded-lg text-[11px] font-semibold transition whitespace-nowrap ${
                matchMode === 'all'
                  ? 'bg-[#A65B45] text-white shadow-xs'
                  : 'text-[#263B32]/75 dark:text-gray-300 hover:text-[#A65B45]'
              }`}
            >
              Fala Todos (Bilíngue)
            </button>
            <button
              type="button"
              onClick={() => onChangeMatchMode('any')}
              className={`px-2.5 py-1.5 rounded-lg text-[11px] font-semibold transition whitespace-nowrap ${
                matchMode === 'any'
                  ? 'bg-[#A65B45] text-white shadow-xs'
                  : 'text-[#263B32]/75 dark:text-gray-300 hover:text-[#A65B45]'
              }`}
            >
              Qualquer Selecionado
            </button>
          </div>

          {/* Minimum Fluency Level Selector */}
          <div className="space-y-1.5">
            <span className="text-[11px] font-semibold text-[#263B32]/75 dark:text-[#E8BFA7]/85 block">
              Nível mínimo de fluência:
            </span>
            <div
              className="grid grid-cols-5 gap-1 p-1 bg-[#F5EFE6] dark:bg-[#15201B] rounded-xl border border-[#263B32]/10 dark:border-white/10"
              role="group"
              aria-label="Nível mínimo de fluência nos idiomas"
            >
              {FLUENCY_OPTIONS.map((level) => {
                const active = minFluency === level.id;
                return (
                  <button
                    key={level.id}
                    type="button"
                    onClick={() => onChangeMinFluency(level.id)}
                    title={level.hint}
                    className={`px-1 py-1.5 rounded-lg text-[10px] font-semibold transition text-center whitespace-nowrap ${
                      active
                        ? 'bg-[#435B50] text-white shadow-xs'
                        : 'text-[#263B32]/75 dark:text-gray-300 hover:text-[#A65B45]'
                    }`}
                  >
                    {level.shortLabel}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Bilingual Quick Toggle & Combos */}
          <div className="space-y-2">
            <button
              type="button"
              onClick={() => onChangeBilingualOnly(!bilingualOnly)}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-xl border text-xs font-medium transition ${
                bilingualOnly
                  ? 'bg-[#435B50]/10 dark:bg-[#435B50]/30 border-[#435B50] text-[#263B32] dark:text-white'
                  : 'bg-[#F5EFE6]/60 dark:bg-white/5 border-[#263B32]/10 dark:border-white/10 text-[#263B32]/80 dark:text-gray-300 hover:border-[#A65B45]/50'
              }`}
            >
              <span className="flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#A65B45] dark:text-[#E8BFA7]" />
                Somente perfis bilíngues / poliglotas (2+)
              </span>
              <span
                className={`w-8 h-4.5 rounded-full transition-colors flex items-center px-0.5 ${
                  bilingualOnly ? 'bg-[#435B50] justify-end' : 'bg-gray-300 dark:bg-white/20 justify-start'
                }`}
              >
                <span className="w-3.5 h-3.5 rounded-full bg-white shadow-xs" />
              </span>
            </button>

            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="text-[10px] font-semibold text-gray-400">Combinações:</span>
              <button
                type="button"
                onClick={() => applyBilingualPreset(['Português', 'Inglês'])}
                className="px-2 py-1 text-[11px] font-medium rounded-lg bg-[#F5EFE6] dark:bg-[#15201B] text-[#263B32] dark:text-[#E8BFA7] hover:bg-[#A65B45] hover:text-white transition"
              >
                PT + EN
              </button>
              <button
                type="button"
                onClick={() => applyBilingualPreset(['Português', 'Espanhol'])}
                className="px-2 py-1 text-[11px] font-medium rounded-lg bg-[#F5EFE6] dark:bg-[#15201B] text-[#263B32] dark:text-[#E8BFA7] hover:bg-[#A65B45] hover:text-white transition"
              >
                PT + ES
              </button>
              <button
                type="button"
                onClick={() => applyBilingualPreset(['Português', 'Inglês', 'Francês'])}
                className="px-2 py-1 text-[11px] font-medium rounded-lg bg-[#F5EFE6] dark:bg-[#15201B] text-[#263B32] dark:text-[#E8BFA7] hover:bg-[#A65B45] hover:text-white transition"
              >
                PT + EN + FR
              </button>
            </div>
          </div>

          {/* Language Search */}
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={langSearch}
              onChange={(e) => setLangSearch(e.target.value)}
              placeholder="Buscar idioma..."
              className="w-full pl-8 pr-3 py-1.5 text-xs bg-[#F5EFE6] dark:bg-[#15201B] text-[#263B32] dark:text-white rounded-lg border border-transparent focus:border-[#A65B45] focus:outline-none"
            />
          </div>

          {/* Language Options Checklist */}
          <div className="max-h-52 overflow-y-auto space-y-1 pr-0.5" role="listbox" aria-multiselectable="true">
            {filteredOptions.length === 0 ? (
              <p className="text-xs text-gray-400 text-center py-4">Nenhum idioma encontrado.</p>
            ) : (
              filteredOptions.map((opt) => {
                const isSelected = selectedLanguages.includes(opt.name);
                return (
                  <button
                    key={opt.name}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => toggleLanguage(opt.name)}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-left text-xs transition ${
                      isSelected
                        ? 'bg-[#A65B45]/12 dark:bg-[#A65B45]/25 text-[#263B32] dark:text-white font-semibold'
                        : 'hover:bg-[#F5EFE6] dark:hover:bg-white/5 text-[#263B32]/85 dark:text-gray-200'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`w-4 h-4 rounded-md border flex items-center justify-center transition ${
                          isSelected
                            ? 'bg-[#A65B45] border-[#A65B45] text-white'
                            : 'border-[#263B32]/25 dark:border-white/25 bg-white dark:bg-[#15201B]'
                        }`}
                      >
                        {isSelected && <Check className="w-3 h-3" />}
                      </span>
                      <span className="text-[10px] font-bold tracking-wider px-1.5 py-0.5 rounded bg-[#263B32]/8 dark:bg-white/10 text-[#263B32] dark:text-[#E8BFA7]">
                        {opt.code}
                      </span>
                      <div>
                        <span className="block leading-tight">{opt.name}</span>
                        <span className="block text-[10px] text-gray-400 font-normal">{opt.nativeLabel}</span>
                      </div>
                    </div>
                    {typeof opt.count === 'number' && (
                      <span className="text-[11px] text-gray-400 tabular-nums">
                        {opt.count} {opt.count === 1 ? 'perf.' : 'perfs.'}
                      </span>
                    )}
                  </button>
                );
              })
            )}
          </div>

          {/* Footer Actions */}
          <div className="pt-2.5 border-t border-gray-100 dark:border-white/10 flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={clearAll}
              disabled={!hasActiveFilter}
              className="text-[11px] font-medium text-gray-500 hover:text-[#A65B45] disabled:opacity-40 disabled:pointer-events-none transition"
            >
              Limpar seleção
            </button>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="px-3.5 py-1.5 bg-[#A65B45] text-white text-xs font-semibold rounded-lg hover:bg-[#A65B45]/90 transition"
            >
              Aplicar Filtro
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
