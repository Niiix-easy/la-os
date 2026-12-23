import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Coins, TrendingUp, TrendingDown, X, ArrowRightLeft } from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip
} from 'recharts';

export type CurrencyCode = 'BRL' | 'USD' | 'EUR';

export const CURRENCY_CONFIG: Record<
  CurrencyCode,
  { rate: number; symbol: string; label: string; flag: string; locale: string }
> = {
  BRL: { rate: 1, symbol: 'R$', label: 'BRL', flag: '🇧🇷', locale: 'pt-BR' },
  USD: { rate: 5.75, symbol: 'US$', label: 'USD', flag: '🇺🇸', locale: 'en-US' },
  EUR: { rate: 6.15, symbol: '€', label: 'EUR', flag: '🇪🇺', locale: 'pt-BR' }
};

interface HistoryPoint {
  date: string;
  label: string;
  usdToBrl: number;
  eurToBrl: number;
  eurToUsd: number;
  brlToUsd: number;
  brlToEur: number;
}

interface ExchangeResponse {
  range: '7d' | '30d' | '90d';
  rates: { BRL: number; USD: number; EUR: number };
  summary: {
    usd: { current: number; changePct: number; min: number; max: number; avg: number };
    eur: { current: number; changePct: number; min: number; max: number; avg: number };
    eurUsd: { current: number; changePct: number };
  };
  history: HistoryPoint[];
}

interface CurrencyConverterProps {
  currency: CurrencyCode;
  onChangeCurrency: (code: CurrencyCode) => void;
  isDarkMode?: boolean;
}

export const CurrencyConverter: React.FC<CurrencyConverterProps> = ({
  currency,
  onChangeCurrency,
  isDarkMode = false
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [range, setRange] = useState<'7d' | '30d' | '90d'>('30d');
  const [pairFocus, setPairFocus] = useState<'both' | 'usd' | 'eur'>('both');
  const [simBrl, setSimBrl] = useState<number>(150);
  const [fxData, setFxData] = useState<ExchangeResponse | null>(null);
  const [fxLoading, setFxLoading] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    let active = true;
    setFxLoading(true);
    fetch(`/api/exchange-rates?range=${range}`)
      .then((r) => r.json())
      .then((data) => {
        if (active && data?.history) setFxData(data);
      })
      .catch((err) => console.error('Erro ao buscar câmbio:', err))
      .finally(() => {
        if (active) setFxLoading(false);
      });
    return () => {
      active = false;
    };
  }, [isOpen, range]);

  const usdRate = fxData?.rates?.USD ?? CURRENCY_CONFIG.USD.rate;
  const eurRate = fxData?.rates?.EUR ?? CURRENCY_CONFIG.EUR.rate;

  const chartData = useMemo(() => {
    if (!fxData?.history) return [];
    if (range === '90d') {
      // Sample every 3rd point plus final point to keep tooltip/labels airy
      return fxData.history.filter((_, idx) => idx % 3 === 0 || idx === fxData.history.length - 1);
    }
    return fxData.history;
  }, [fxData, range]);

  const renderDelta = (pct?: number) => {
    if (pct === undefined) return null;
    const positive = pct >= 0;
    return (
      <span
        className={`inline-flex items-center gap-0.5 text-[10px] font-bold tabular-nums ${
          positive ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-500 dark:text-red-400'
        }`}
      >
        {positive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
        {positive ? '+' : ''}
        {pct.toFixed(2)}%
      </span>
    );
  };

  return (
    <div ref={containerRef} className="relative">
      <div
        className="flex items-center gap-1 bg-[#263B32]/8 dark:bg-white/10 p-1 rounded-xl border border-[#263B32]/10 dark:border-white/10"
        title="Conversor de Moeda para Clientes Internacionais"
      >
        <Coins className="w-3.5 h-3.5 text-[#A65B45] dark:text-[#E8BFA7] ml-1.5 hidden sm:block" />
        {(['BRL', 'USD', 'EUR'] as CurrencyCode[]).map((code) => (
          <button
            key={code}
            type="button"
            onClick={() => onChangeCurrency(code)}
            className={`px-2 py-1 rounded-lg text-[11px] font-semibold transition-all whitespace-nowrap ${
              currency === code
                ? 'bg-[#A65B45] text-white shadow-xs'
                : 'text-[#263B32]/75 dark:text-gray-300 hover:text-[#A65B45] dark:hover:text-white'
            }`}
          >
            <span className="hidden md:inline mr-1">{CURRENCY_CONFIG[code].flag}</span>
            {code}
          </button>
        ))}

        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          title="Ver gráfico de oscilação cambial BRL/USD/EUR"
          className={`p-1.5 rounded-lg transition-all flex items-center gap-1 text-[11px] font-semibold ${
            isOpen
              ? 'bg-[#435B50] text-white shadow-xs'
              : 'text-[#435B50] dark:text-[#E8BFA7] hover:bg-[#435B50]/15 dark:hover:bg-white/15'
          }`}
        >
          <TrendingUp className="w-3.5 h-3.5" />
          <span className="hidden xl:inline">Câmbio</span>
        </button>
      </div>

      {isOpen && (
        <div
          className="fixed sm:absolute top-16 sm:top-full sm:mt-2 right-3 left-3 sm:left-auto sm:right-0 sm:w-[460px] z-50 bg-white dark:bg-[#1E2E27] rounded-2xl border border-[#263B32]/15 dark:border-white/15 shadow-2xl p-4 sm:p-5 space-y-4 modal-panel-enter"
          role="dialog"
          aria-label="Conversor e oscilação das taxas de câmbio BRL/USD/EUR"
        >
          {/* Header */}
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="text-sm font-serif font-bold text-[#263B32] dark:text-white flex items-center gap-1.5">
                <ArrowRightLeft className="w-4 h-4 text-[#A65B45] dark:text-[#E8BFA7]" />
                Oscilação Cambial · BRL / USD / EUR
              </h3>
              <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-0.5">
                Cotações de referência para tarifas internacionais
              </p>
            </div>

            <div className="flex items-center gap-1.5">
              <div className="flex items-center gap-0.5 bg-[#F5EFE6] dark:bg-[#15201B] p-0.5 rounded-lg border border-[#263B32]/10 dark:border-white/10">
                {(['7d', '30d', '90d'] as const).map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setRange(r)}
                    className={`px-2 py-1 text-[10px] font-bold uppercase rounded-md transition ${
                      range === r
                        ? 'bg-[#A65B45] text-white'
                        : 'text-[#263B32]/70 dark:text-gray-300 hover:text-[#A65B45]'
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="p-1 text-gray-400 hover:text-[#263B32] dark:hover:text-white rounded-lg"
                aria-label="Fechar painel de câmbio"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Pair Summary Strip */}
          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={() => {
                setPairFocus((prev) => (prev === 'usd' ? 'both' : 'usd'));
                onChangeCurrency('USD');
              }}
              className={`p-2.5 rounded-xl border text-left transition ${
                pairFocus === 'usd' || currency === 'USD'
                  ? 'bg-[#A65B45]/10 dark:bg-[#A65B45]/20 border-[#A65B45]/50'
                  : 'bg-[#F5EFE6]/70 dark:bg-white/5 border-[#263B32]/10 dark:border-white/10 hover:border-[#A65B45]/40'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-gray-500 dark:text-gray-400">USD / BRL</span>
                {renderDelta(fxData?.summary?.usd?.changePct)}
              </div>
              <p className="text-sm font-bold text-[#263B32] dark:text-white mt-1 tabular-nums">
                R$ {usdRate.toFixed(2).replace('.', ',')}
              </p>
            </button>

            <button
              type="button"
              onClick={() => {
                setPairFocus((prev) => (prev === 'eur' ? 'both' : 'eur'));
                onChangeCurrency('EUR');
              }}
              className={`p-2.5 rounded-xl border text-left transition ${
                pairFocus === 'eur' || currency === 'EUR'
                  ? 'bg-[#435B50]/15 dark:bg-[#435B50]/35 border-[#435B50]/60'
                  : 'bg-[#F5EFE6]/70 dark:bg-white/5 border-[#263B32]/10 dark:border-white/10 hover:border-[#435B50]/50'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-gray-500 dark:text-gray-400">EUR / BRL</span>
                {renderDelta(fxData?.summary?.eur?.changePct)}
              </div>
              <p className="text-sm font-bold text-[#263B32] dark:text-white mt-1 tabular-nums">
                R$ {eurRate.toFixed(2).replace('.', ',')}
              </p>
            </button>

            <button
              type="button"
              onClick={() => {
                setPairFocus('both');
                onChangeCurrency('BRL');
              }}
              className={`p-2.5 rounded-xl border text-left transition ${
                currency === 'BRL' && pairFocus === 'both'
                  ? 'bg-[#E8BFA7]/30 dark:bg-white/15 border-[#A65B45]/40'
                  : 'bg-[#F5EFE6]/70 dark:bg-white/5 border-[#263B32]/10 dark:border-white/10 hover:border-[#A65B45]/40'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-gray-500 dark:text-gray-400">EUR / USD</span>
                {renderDelta(fxData?.summary?.eurUsd?.changePct)}
              </div>
              <p className="text-sm font-bold text-[#263B32] dark:text-white mt-1 tabular-nums">
                US$ {(eurRate / usdRate).toFixed(2)}
              </p>
            </button>
          </div>

          {/* Series Focus Tabs */}
          <div className="flex items-center justify-between gap-2 text-[11px]">
            <div className="flex items-center gap-1 bg-[#F5EFE6] dark:bg-[#15201B] p-0.5 rounded-lg">
              {[
                { id: 'both', label: 'USD & EUR' },
                { id: 'usd', label: 'Apenas USD' },
                { id: 'eur', label: 'Apenas EUR' }
              ].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setPairFocus(item.id as 'both' | 'usd' | 'eur')}
                  className={`px-2.5 py-1 rounded-md font-semibold transition ${
                    pairFocus === item.id
                      ? 'bg-white dark:bg-[#263B32] text-[#263B32] dark:text-white shadow-xs'
                      : 'text-gray-500 dark:text-gray-400 hover:text-[#263B32] dark:hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {fxData?.summary && (
              <span className="text-[10px] text-gray-500 dark:text-gray-400 tabular-nums">
                {pairFocus === 'eur'
                  ? `Mín ${fxData.summary.eur.min.toFixed(2)} · Máx ${fxData.summary.eur.max.toFixed(2)}`
                  : `USD ${fxData.summary.usd.min.toFixed(2)}–${fxData.summary.usd.max.toFixed(2)}`}
              </span>
            )}
          </div>

          {/* Exchange Rate Fluctuation Chart */}
          <div className="h-48 w-full bg-[#F5EFE6]/55 dark:bg-[#15201B] rounded-xl border border-[#263B32]/10 dark:border-white/10 p-2">
            {fxLoading && chartData.length === 0 ? (
              <div className="w-full h-full rounded-lg bg-[#263B32]/5 dark:bg-white/5 skeleton-shimmer" />
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
                  <defs>
                    <linearGradient id="fxUsdGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#A65B45" stopOpacity={0.32} />
                      <stop offset="95%" stopColor="#A65B45" stopOpacity={0.0} />
                    </linearGradient>
                    <linearGradient id="fxEurGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={isDarkMode ? '#6BA38B' : '#435B50'} stopOpacity={0.3} />
                      <stop offset="95%" stopColor={isDarkMode ? '#6BA38B' : '#435B50'} stopOpacity={0.0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke={isDarkMode ? 'rgba(255,255,255,0.08)' : 'rgba(38,59,50,0.09)'}
                    vertical={false}
                  />
                  <XAxis
                    dataKey="label"
                    tick={{ fontSize: 10, fill: isDarkMode ? '#9CA3AF' : '#6B7280' }}
                    axisLine={false}
                    tickLine={false}
                    minTickGap={18}
                  />
                  <YAxis
                    domain={['dataMin - 0.04', 'dataMax + 0.04']}
                    tick={{ fontSize: 10, fill: isDarkMode ? '#9CA3AF' : '#6B7280' }}
                    axisLine={false}
                    tickLine={false}
                    tickFormatter={(v: number) => `R$${v.toFixed(2)}`}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: isDarkMode ? '#1A2621' : '#FFFFFF',
                      borderColor: isDarkMode ? 'rgba(255,255,255,0.15)' : 'rgba(38,59,50,0.15)',
                      borderRadius: '12px',
                      fontSize: '11px',
                      color: isDarkMode ? '#FFFFFF' : '#263B32'
                    }}
                    formatter={(value, name) => [
                      `R$ ${Number(value ?? 0).toFixed(4).replace('.', ',')}`,
                      name === 'usdToBrl' ? 'USD → BRL' : 'EUR → BRL'
                    ]}
                    labelFormatter={(label, payload) => {
                      const pt = payload?.[0]?.payload as HistoryPoint | undefined;
                      if (!pt) return `Data: ${label}`;
                      return `${pt.label} · R$ ${simBrl} = US$ ${(simBrl / pt.usdToBrl).toFixed(2)} / € ${(simBrl / pt.eurToBrl).toFixed(2)}`;
                    }}
                  />
                  {(pairFocus === 'both' || pairFocus === 'usd') && (
                    <Area
                      type="monotone"
                      dataKey="usdToBrl"
                      name="usdToBrl"
                      stroke="#A65B45"
                      strokeWidth={2}
                      fill="url(#fxUsdGrad)"
                      activeDot={{ r: 4 }}
                    />
                  )}
                  {(pairFocus === 'both' || pairFocus === 'eur') && (
                    <Area
                      type="monotone"
                      dataKey="eurToBrl"
                      name="eurToBrl"
                      stroke={isDarkMode ? '#6BA38B' : '#435B50'}
                      strokeWidth={2}
                      fill="url(#fxEurGrad)"
                      activeDot={{ r: 4 }}
                    />
                  )}
                </AreaChart>
              </ResponsiveContainer>
            )}
          </div>

          {/* Interactive Tariff Converter */}
          <div className="pt-2 border-t border-gray-100 dark:border-white/10 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <label className="text-[11px] font-semibold text-[#263B32] dark:text-[#E8BFA7]">
                Simular valor em BRL:
              </label>
              <div className="flex items-center gap-1">
                {[120, 150, 200].map((val) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => setSimBrl(val)}
                    className={`px-2 py-0.5 text-[10px] font-semibold rounded-md transition tabular-nums ${
                      simBrl === val
                        ? 'bg-[#A65B45] text-white'
                        : 'bg-[#F5EFE6] dark:bg-white/10 text-gray-600 dark:text-gray-300 hover:text-[#A65B45]'
                    }`}
                  >
                    R$ {val}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 items-center">
              <div className="flex items-center gap-1 bg-[#F5EFE6] dark:bg-[#15201B] px-2.5 py-1.5 rounded-xl border border-[#263B32]/15 dark:border-white/15">
                <span className="text-[11px] font-bold text-[#A65B45] dark:text-[#E8BFA7]">R$</span>
                <input
                  type="number"
                  min={1}
                  step={10}
                  value={simBrl}
                  onChange={(e) => setSimBrl(Math.max(0, Number(e.target.value)))}
                  className="w-full text-xs font-bold text-[#263B32] dark:text-white bg-transparent focus:outline-none tabular-nums"
                />
              </div>

              <div className="px-2.5 py-1.5 rounded-xl bg-[#F5EFE6]/60 dark:bg-white/5 border border-[#263B32]/10 dark:border-white/10 text-center">
                <span className="block text-[9px] text-gray-400 font-semibold">USD</span>
                <span className="text-xs font-bold text-[#263B32] dark:text-white tabular-nums">
                  US$ {(simBrl / usdRate).toFixed(2)}
                </span>
              </div>

              <div className="px-2.5 py-1.5 rounded-xl bg-[#F5EFE6]/60 dark:bg-white/5 border border-[#263B32]/10 dark:border-white/10 text-center">
                <span className="block text-[9px] text-gray-400 font-semibold">EUR</span>
                <span className="text-xs font-bold text-[#263B32] dark:text-white tabular-nums">
                  € {(simBrl / eurRate).toFixed(2)}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
