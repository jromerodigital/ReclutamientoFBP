import { CalendarPlus, CheckCircle2, MapPin, MessageCircle, Calendar, Clock, User } from 'lucide-react';
import {
  buildGoogleCalendarUrl,
  buildWhatsAppUrl,
  OFFICE_ADDRESS,
} from '../services/applicationService';

export function ConfirmationPass({ data }) {
  const whatsappUrl = buildWhatsAppUrl(data);
  const calendarUrl = buildGoogleCalendarUrl(data);

  return (
    <div className="animate-step-in">
      <div className="mb-6 flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#057c3f]/10 text-[#057c3f]">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#057c3f]">
            Postulación registrada
          </p>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">
            ¡Tu entrevista está reservada!
          </h2>
        </div>
      </div>

      {/* Ticket / Pase de Entrevista */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
        <div className="flex items-center justify-between border-b border-dashed border-slate-200 bg-slate-50/70 px-5 py-3.5">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Pase de Entrevista Presencial
          </span>
          <img
            src={`${import.meta.env.BASE_URL}logo-fonbienes.png`}
            alt="Fonbienes Perú"
            className="h-6 w-auto object-contain"
          />
        </div>

        <div className="space-y-4 p-5">
          <div className="flex items-start gap-3">
            <User className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
            <div>
              <p className="text-xs text-slate-400">Candidato</p>
              <p className="text-sm font-semibold text-slate-900">
                {data.fullName}
              </p>
              <p className="text-xs text-slate-500">{data.role}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="flex items-start gap-3">
              <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-[#057c3f]" />
              <div>
                <p className="text-xs text-slate-400">Fecha</p>
                <p className="text-sm font-semibold text-slate-900">
                  {data.interviewDateLabel}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#057c3f]" />
              <div>
                <p className="text-xs text-slate-400">Hora</p>
                <p className="text-sm font-semibold text-slate-900">
                  {data.interviewTime}
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-start gap-3 border-t border-slate-100 pt-4">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#005483]" />
            <div>
              <p className="text-xs text-slate-400">Dirección en Lima</p>
              <p className="text-sm font-medium text-slate-700">
                {OFFICE_ADDRESS}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-3">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-6 py-4 text-base font-semibold text-white transition-all hover:bg-[#20bd5a] active:scale-[0.99]"
        >
          <MessageCircle className="h-5 w-5" />
          Confirmar asistencia por WhatsApp
        </a>

        <a
          href={calendarUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50"
        >
          <CalendarPlus className="h-4 w-4 text-[#005483]" />
          Agregar a mi Google Calendar
        </a>
      </div>
    </div>
  );
}
