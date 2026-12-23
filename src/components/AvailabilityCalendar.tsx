import React, { useEffect, useState, useMemo } from 'react';
import { Calendar, ChevronLeft, ChevronRight, Clock, CheckCircle, RefreshCw } from 'lucide-react';

interface TimeSlot {
  time: string;
  hour: number;
  available: boolean;
  reason?: string;
}

interface AvailabilityResponse {
  professionalId: string;
  month: string;
  standardHours: string[];
  slotsByDate: Record<string, TimeSlot[]>;
  updatedAt: string;
}

interface AvailabilityCalendarProps {
  professionalId: string;
  professionalName: string;
  selectedDate: string;
  selectedTime: string;
  durationHours: number;
  onSelectDateTime: (date: string, time: string) => void;
  refreshKey?: number;
}

const WEEKDAYS_PT = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
const MONTHS_PT = [
  'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
  'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
];

const MIN_DATE = '2026-12-22';
const MIN_MONTH = '2026-12';
const MAX_MONTH = '2027-06';

export const AvailabilityCalendar: React.FC<AvailabilityCalendarProps> = ({
  professionalId,
  professionalName,
  selectedDate,
  selectedTime,
  durationHours,
  onSelectDateTime,
  refreshKey = 0
}) => {
  const [viewMonth, setViewMonth] = useState<string>(() =>
    selectedDate && /^\d{4}-\d{2}/.test(selectedDate) ? selectedDate.slice(0, 7) : MIN_MONTH
  );
  const [availability, setAvailability] = useState<AvailabilityResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [lastSyncedAt, setLastSyncedAt] = useState<string>('');

  useEffect(() => {
    if (selectedDate && /^\d{4}-\d{2}/.test(selectedDate)) {
      setViewMonth(selectedDate.slice(0, 7));
    }
  }, [professionalId]);

  const fetchAvailability = async (silent = false) => {
    if (!professionalId) return;
    if (!silent) setLoading(true);
    try {
      const res = await fetch(`/api/professionals/${professionalId}/availability?month=${viewMonth}`);
      if (res.ok) {
        const data: AvailabilityResponse = await res.json();
        setAvailability(data);
        setLastSyncedAt(
          new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit', second: '2-digit' })
        );
      }
    } catch (err) {
      console.error('Erro ao buscar disponibilidade:', err);
    } finally {
      if (!silent) setLoading(false);
    }
  };

  useEffect(() => {
    fetchAvailability(false);
    const interval = setInterval(() => fetchAvailability(true), 15000);
    return () => clearInterval(interval);
  }, [professionalId, viewMonth, refreshKey]);

  const [year, monthIndex] = useMemo(() => {
    const [y, m] = viewMonth.split('-').map(Number);
    return [y, m - 1];
  }, [viewMonth]);

  const calendarDays = useMemo(() => {
    const firstDayOfWeek = new Date(year, monthIndex, 1).getDay();
    const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
    const cells: Array<{ day: number | null; dateStr?: string }> = [];

    for (let i = 0; i < firstDayOfWeek; i++) {
      cells.push({ day: null });
    }
    for (let d = 1; d <= daysInMonth; d++) {
      const dateStr = `${year}-${String(monthIndex + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      cells.push({ day: d, dateStr });
    }
    return cells;
  }, [year, monthIndex]);

  const canSlotFitDuration = (daySlots: TimeSlot[], startSlot: TimeSlot): { ok: boolean; conflictHour?: number } => {
    if (!startSlot.available) return { ok: false };
    for (let offset = 1; offset < durationHours; offset++) {
      const neededHour = startSlot.hour + offset;
      const match = daySlots.find((s) => s.hour === neededHour);
      if (match && !match.available) {
        return { ok: false, conflictHour: neededHour };
      }
    }
    return { ok: true };
  };

  const getAvailableCountForDate = (dateStr: string): number => {
    if (!availability || !availability.slotsByDate[dateStr]) return 0;
    const daySlots = availability.slotsByDate[dateStr];
    return daySlots.filter((s) => canSlotFitDuration(daySlots, s).ok).length;
  };

  const selectedDaySlots: TimeSlot[] = useMemo(() => {
    if (!availability || !selectedDate) return [];
    return availability.slotsByDate[selectedDate] || [];
  }, [availability, selectedDate]);

  const handleMonthStep = (delta: number) => {
    const d = new Date(year, monthIndex + delta, 1);
    const nextMonth = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
    if (nextMonth < MIN_MONTH || nextMonth > MAX_MONTH) return;
    setViewMonth(nextMonth);
  };

  const handleDaySelect = (dateStr: string) => {
    if (dateStr < MIN_DATE) return;
    const daySlots = availability?.slotsByDate[dateStr] || [];
    const currentStillValid = daySlots.some(
      (s) => s.time === selectedTime && canSlotFitDuration(daySlots, s).ok
    );
    if (currentStillValid) {
      onSelectDateTime(dateStr, selectedTime);
      return;
    }
    const firstValid = daySlots.find((s) => canSlotFitDuration(daySlots, s).ok);
    onSelectDateTime(dateStr, firstValid ? firstValid.time : selectedTime);
  };

  const formattedSelectedDate = useMemo(() => {
    if (!selectedDate) return '';
    const d = new Date(`${selectedDate}T12:00:00`);
    return d.toLocaleDateString('pt-BR', { weekday: 'long', day: '2-digit', month: 'long' });
  }, [selectedDate]);

  const selectedSlotInfo = useMemo(() => {
    const slot = selectedDaySlots.find((s) => s.time === selectedTime);
    if (!slot) return null;
    const fit = canSlotFitDuration(selectedDaySlots, slot);
    const endHour = slot.hour + durationHours;
    return {
      ok: fit.ok,
      endTime: `${String(endHour).padStart(2, '0')}:00`,
      reason: slot.reason
    };
  }, [selectedDaySlots, selectedTime, durationHours]);

  return (
    <div className="bg-white/80 dark:bg-white/5 rounded-2xl border border-[#263B32]/12 dark:border-white/12 p-4 sm:p-5 space-y-4">
      {/* Header & Real-time indicator */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-[#263B32]/10 dark:border-white/10">
        <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4 text-[#A65B45] dark:text-[#E8BFA7]" />
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#263B32] dark:text-white">
              Agenda em Tempo Real · {professionalName}
            </h4>
            <p className="text-[11px] text-gray-500 dark:text-gray-400">
              Selecione o dia e um horário disponível para {durationHours}h de atendimento
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => fetchAvailability(false)}
          className="self-start sm:self-auto flex items-center gap-1.5 text-[11px] font-medium text-[#435B50] dark:text-[#E8BFA7] hover:text-[#A65B45] transition whitespace-nowrap"
          title="Atualizar disponibilidade em tempo real"
        >
          <RefreshCw className={`w-3 h-3 ${loading ? 'animate-spin' : ''}`} />
          <span className="tabular-nums">
            {lastSyncedAt ? `Atualizado às ${lastSyncedAt}` : 'Sincronizando...'}
          </span>
        </button>
      </div>

      {/* Month & Calendar Grid */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={() => handleMonthStep(-1)}
            disabled={viewMonth <= MIN_MONTH}
            className="p-2 rounded-lg border border-[#263B32]/15 dark:border-white/15 text-[#263B32] dark:text-white hover:bg-[#A65B45]/10 disabled:opacity-35 disabled:pointer-events-none transition"
            aria-label="Mês anterior"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <span className="text-sm font-serif font-bold text-[#263B32] dark:text-white">
            {MONTHS_PT[monthIndex]} de {year}
          </span>

          <button
            type="button"
            onClick={() => handleMonthStep(1)}
            disabled={viewMonth >= MAX_MONTH}
            className="p-2 rounded-lg border border-[#263B32]/15 dark:border-white/15 text-[#263B32] dark:text-white hover:bg-[#A65B45]/10 disabled:opacity-35 disabled:pointer-events-none transition"
            aria-label="Próximo mês"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-7 gap-1.5 text-center">
          {WEEKDAYS_PT.map((wd) => (
            <div key={wd} className="text-[10px] font-semibold uppercase tracking-wider text-gray-400 py-1">
              {wd}
            </div>
          ))}

          {calendarDays.map((cell, idx) => {
            if (!cell.day || !cell.dateStr) {
              return <div key={`empty-${idx}`} className="h-11" />;
            }
            const dateStr = cell.dateStr;
            const isPast = dateStr < MIN_DATE;
            const isSelected = selectedDate === dateStr;
            const openCount = availability ? getAvailableCountForDate(dateStr) : null;
            const isFull = openCount === 0;

            return (
              <button
                key={dateStr}
                type="button"
                disabled={isPast || isFull}
                onClick={() => handleDaySelect(dateStr)}
                className={`h-11 rounded-xl flex flex-col items-center justify-center transition-all text-xs tabular-nums relative ${
                  isSelected
                    ? 'bg-[#A65B45] text-white font-bold shadow-sm scale-[1.03]'
                    : isPast || isFull
                    ? 'bg-gray-100/70 dark:bg-white/5 text-gray-300 dark:text-gray-600 cursor-not-allowed'
                    : 'bg-[#F5EFE6]/70 dark:bg-white/5 text-[#263B32] dark:text-white hover:bg-[#A65B45]/15 hover:border-[#A65B45]/40 border border-transparent font-medium'
                }`}
                title={
                  isPast
                    ? 'Data passada'
                    : isFull
                    ? 'Sem horários disponíveis'
                    : `${openCount} horários disponíveis`
                }
              >
                <span>{cell.day}</span>
                {!isPast && openCount !== null && (
                  <span
                    className={`w-4 h-1 rounded-full mt-0.5 ${
                      isSelected
                        ? 'bg-white/90'
                        : openCount >= 6
                        ? 'bg-emerald-500'
                        : openCount > 0
                        ? 'bg-amber-500'
                        : 'bg-gray-300 dark:bg-gray-700'
                    }`}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Availability Legend (explicit text + visual bar, never color-only) */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] text-gray-500 dark:text-gray-400 pt-1">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-1 rounded-full bg-emerald-500 inline-block" /> Alta disponibilidade
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-1 rounded-full bg-amber-500 inline-block" /> Poucos horários
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-1 rounded-full bg-gray-300 dark:bg-gray-600 inline-block" /> Lotado / Folga
            </span>
          </div>
          {availability && selectedDate.startsWith(viewMonth) && (
            <span className="font-semibold text-[#435B50] dark:text-[#E8BFA7] tabular-nums">
              {getAvailableCountForDate(selectedDate)} horários livres neste dia
            </span>
          )}
        </div>
      </div>

      {/* Hourly Slot Selector for Selected Day */}
      <div className="pt-3 border-t border-[#263B32]/10 dark:border-white/10 space-y-2.5">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <span className="text-xs font-semibold text-[#263B32] dark:text-white flex items-center gap-1.5 capitalize">
            <Clock className="w-3.5 h-3.5 text-[#A65B45]" />
            {formattedSelectedDate || 'Escolha uma data'}
          </span>
          {selectedSlotInfo && selectedSlotInfo.ok && (
            <span className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-400 flex items-center gap-1 tabular-nums">
              <CheckCircle className="w-3.5 h-3.5" />
              Sessão: {selectedTime} às {selectedSlotInfo.endTime}
            </span>
          )}
        </div>

        {loading && !availability ? (
          <div className="grid grid-cols-5 gap-2">
            {Array.from({ length: 10 }).map((_, i) => (
              <div key={i} className="h-10 rounded-xl bg-gray-200/70 dark:bg-white/10 animate-pulse" />
            ))}
          </div>
        ) : !selectedDate.startsWith(viewMonth) ? (
          <p className="text-xs text-gray-500 dark:text-gray-400 py-3 text-center">
            Clique em um dia do calendário acima para visualizar os horários disponíveis.
          </p>
        ) : selectedDaySlots.length === 0 ? (
          <p className="text-xs text-gray-500 dark:text-gray-400 py-3 text-center">
            Nenhum horário disponível para esta data. Selecione outro dia.
          </p>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
            {selectedDaySlots.map((slot) => {
              const fit = canSlotFitDuration(selectedDaySlots, slot);
              const isSelected = selectedTime === slot.time;

              return (
                <button
                  key={slot.time}
                  type="button"
                  disabled={!fit.ok}
                  onClick={() => onSelectDateTime(selectedDate, slot.time)}
                  className={`py-2 px-2.5 rounded-xl text-xs border transition-all flex flex-col items-center justify-center min-h-[44px] tabular-nums ${
                    isSelected && fit.ok
                      ? 'bg-[#A65B45] text-white border-[#A65B45] font-bold shadow-sm'
                      : fit.ok
                      ? 'bg-white dark:bg-[#1A2621] text-[#263B32] dark:text-white border-[#263B32]/15 dark:border-white/15 hover:border-[#A65B45] hover:bg-[#A65B45]/5 font-semibold'
                      : 'bg-gray-100 dark:bg-white/5 text-gray-400 dark:text-gray-500 border-transparent cursor-not-allowed opacity-70'
                  }`}
                >
                  <span className={!fit.ok ? 'line-through' : ''}>{slot.time}</span>
                  <span className={`text-[9px] font-medium ${isSelected && fit.ok ? 'text-white/90' : fit.ok ? 'text-emerald-600 dark:text-emerald-400' : 'text-gray-400'}`}>
                    {fit.ok
                      ? isSelected
                        ? 'Selecionado'
                        : 'Disponível'
                      : slot.reason || (fit.conflictHour ? `Ocup. ${fit.conflictHour}h` : 'Ocupado')}
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
