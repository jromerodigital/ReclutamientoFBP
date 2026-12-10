import { Calendar, Clock, MapPin } from 'lucide-react';
import { getUpcomingBusinessDays, TIME_SLOTS } from '../utils/schedule';
import { OFFICE_ADDRESS } from '../services/applicationService';

const BUSINESS_DAYS = getUpcomingBusinessDays(6);

export function StepSchedule({ data, errors, onChange }) {
  const handleSelectDay = (day) => {
    onChange('interviewDateISO', day.iso);
    onChange('interviewDateLabel', day.label);
  };

  const handleSelectTime = (slot) => {
    onChange('interviewTime', slot.label);
    onChange('interviewTime24', slot.time24);
  };

  return (
    <div className="animate-step-in">
      <p className="text-xs font-semibold uppercase tracking-wider text-[#057c3f]">
        Paso 4 de 4
      </p>
      <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
        Agenda tu entrevista presencial
      </h2>
      <p className="mt-2 text-sm text-slate-500">
        Elige el día y horario que mejor se acomode a tu disponibilidad.
      </p>

      <div className="mt-7 space-y-6">
        <div>
          <div className="flex items-center gap-2 text-sm font-medium text-slate-700">
            <Calendar className="h-4 w-4 text-[#057c3f]" />
            <span>Próximos días disponibles (Lun – Vie)</span>
          </div>
          <div className="mt-2.5 grid grid-cols-3 gap-2.5 sm:grid-cols-6">
            {BUSINESS_DAYS.map((day) => {
              const selected = data.interviewDateISO === day.iso;
              return (
                <button
                  key={day.iso}
                  type="button"
                  onClick={() => handleSelectDay(day)}
                  className={`flex flex-col items-center justify-center rounded-xl border py-3 px-2 transition-all cursor-pointer ${
                    selected
                      ? 'border-[#057c3f] bg-[#057c3f] text-white'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                  }`}
                >
                  <span
                    className={`text-[11px] font-medium uppercase ${
                      selected ? 'text-white/80' : 'text-slate-400'
                    }`}
                  >
                    {day.weekday}
                  </span>
                  <span className="mt-0.5 text-lg font-bold leading-none">
                    {day.dayNumber}
                  </span>
                  <span
                    className={`mt-1 text-[11px] ${
                      selected ? 'text-white/90' : 'text-slate-500'
                    }`}
                  >
                    {day.month}
                  </span>
                </button>
              );
            })}
          </div>
          {errors.interviewDateISO && (
            <p className="mt-1.5 text-xs font-medium text-rose-600">
              {errors.interviewDateISO}
            </p>
          )}
        </div>

        {data.interviewDateISO && (
          <div className="animate-step-in space-y-4">
            <div className="flex items-center gap-2 text-sm font-medium text-slate-700">
              <Clock className="h-4 w-4 text-[#057c3f]" />
              <span>Horarios disponibles para el {data.interviewDateLabel}</span>
            </div>

            <div className="space-y-3">
              <div>
                <p className="mb-2 text-xs font-medium text-slate-400">
                  Turno Mañana
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {TIME_SLOTS.morning.map((slot) => {
                    const selected = data.interviewTime === slot.label;
                    return (
                      <button
                        key={slot.label}
                        type="button"
                        onClick={() => handleSelectTime(slot)}
                        className={`rounded-full border px-4 py-2 text-sm font-medium transition-all cursor-pointer ${
                          selected
                            ? 'border-[#057c3f] bg-[#057c3f] text-white'
                            : 'border-slate-200 bg-white text-slate-700 hover:border-[#057c3f]/50'
                        }`}
                      >
                        {slot.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <p className="mb-2 text-xs font-medium text-slate-400">
                  Turno Tarde
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {TIME_SLOTS.afternoon.map((slot) => {
                    const selected = data.interviewTime === slot.label;
                    return (
                      <button
                        key={slot.label}
                        type="button"
                        onClick={() => handleSelectTime(slot)}
                        className={`rounded-full border px-4 py-2 text-sm font-medium transition-all cursor-pointer ${
                          selected
                            ? 'border-[#057c3f] bg-[#057c3f] text-white'
                            : 'border-slate-200 bg-white text-slate-700 hover:border-[#057c3f]/50'
                        }`}
                      >
                        {slot.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {errors.interviewTime && (
              <p className="text-xs font-medium text-rose-600">
                {errors.interviewTime}
              </p>
            )}
          </div>
        )}

        <div className="flex items-start gap-3 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4">
          <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#005483]" />
          <div className="text-xs leading-relaxed text-slate-600">
            <span className="font-semibold text-slate-800">
              Sede de entrevista:{' '}
            </span>
            {OFFICE_ADDRESS}
          </div>
        </div>
      </div>
    </div>
  );
}
