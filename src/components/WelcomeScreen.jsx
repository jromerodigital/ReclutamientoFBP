import { useState, useEffect } from 'react';
import {
  ArrowRight,
  Briefcase,
  TrendingUp,
  Sparkles,
  Gift,
  ClipboardList,
  X,
  CheckCircle2,
} from 'lucide-react';

const BENEFITS_LIST = [
  'Ingreso directo a planilla con todos los beneficios de ley.',
  'Sueldo básico + comisiones desde la primera venta.',
  'Participación en utilidades.',
  'Excelente ambiente laboral.',
  'Oportunidades de desarrollo profesional y línea de carrera.',
];

const REQUIREMENTS_LIST = [
  'Estudios técnicos o universitarios en Administración, Marketing, Negocios, Gestión Comercial o carreras afines.',
  'Experiencia previa en ventas, preferentemente en los sectores inmobiliario, fondos colectivos, banca, seguros, call center o similares (no excluyente).',
  'Experiencia de prospección en canales digitales.',
  'Conocimiento de técnicas de venta, negociación y manejo de clientes.',
  'Habilidades de comunicación, persuasión y orientación al cliente.',
  'Disponibilidad para trabajar presencialmente en Lima.',
];

const FUNCTIONS_LIST = [
  'Gestionar la cartera de Leads derivada.',
  'Actualizar status de seguimiento en el CRM.',
  'Alcanzar las metas y objetivos mensuales de ventas establecidos.',
  'Participar activamente en las capacitaciones y entrenamientos comerciales programados.',
];

export function WelcomeScreen({ onStart }) {
  const [activeModal, setActiveModal] = useState(null); // 'benefits' | 'requirements' | null

  useEffect(() => {
    if (!activeModal) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveModal(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeModal]);

  const highlights = [
    {
      icon: Briefcase,
      title: 'Puesto:',
      text: 'Ejecutivo Comercial Inmobiliario / Vehicular (Fondos Colectivos · EAFC).',
    },
    {
      icon: TrendingUp,
      title: 'Beneficios:',
      text: 'Planilla desde el día 1, sueldo básico + comisiones desde la primera venta + utilidades.',
    },
    {
      icon: Sparkles,
      title: 'Modalidad:',
      text: 'Presencial en Lima con capacitaciones y línea de carrera.',
    },
  ];

  return (
    <div className="animate-step-in flex flex-col items-start">
      {/* Banner visual limpio con la imagen oficial de convocatoria */}
      <div className="relative mb-6 w-full overflow-hidden rounded-2xl border border-slate-200/80 bg-white">
        <img
          src={`${import.meta.env.BASE_URL}hero-fonbienes.jpg`}
          alt="Estamos Contratando - Ejecutivo Comercial Inmobiliario Fonbienes"
          className="h-52 w-full object-cover object-top sm:h-64"
        />
        <span className="absolute right-3 top-3 inline-flex items-center rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-[#057c3f] shadow-sm backdrop-blur-sm">
          Convocatoria · Lima
        </span>
      </div>

      <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
        Únete al equipo comercial de Fonbienes
      </h1>

      <p className="mt-2.5 text-base text-slate-500">
        Postula en menos de 1 minuto y agenda tu entrevista presencial directamente con nuestro equipo.
      </p>

      <ul className="mt-6 w-full space-y-3">
        {highlights.map(({ icon: Icon, title, text }) => (
          <li
            key={title}
            className="flex items-start gap-3.5 rounded-2xl border border-slate-200/80 bg-white p-3.5"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#057c3f]/10 text-[#057c3f]">
              <Icon className="h-4 w-4" strokeWidth={2} />
            </div>
            <div className="text-sm leading-relaxed text-slate-600">
              <span className="font-semibold text-slate-900">{title} </span>
              {text}
            </div>
          </li>
        ))}
      </ul>

      {/* Botones de detalle (Popups) */}
      <div className="mt-5 flex w-full flex-wrap gap-2.5">
        <button
          type="button"
          onClick={() => setActiveModal('benefits')}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 transition-colors hover:border-[#057c3f]/50 hover:text-[#057c3f] cursor-pointer"
        >
          <Gift className="h-4 w-4 text-[#057c3f]" />
          Ver Beneficios
        </button>

        <button
          type="button"
          onClick={() => setActiveModal('requirements')}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 transition-colors hover:border-[#005483]/50 hover:text-[#005483] cursor-pointer"
        >
          <ClipboardList className="h-4 w-4 text-[#005483]" />
          Requisitos y Funciones
        </button>
      </div>

      <button
        type="button"
        onClick={onStart}
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#057c3f] px-6 py-4 text-base font-semibold text-white transition-all hover:bg-[#046835] active:scale-[0.99] sm:w-auto cursor-pointer"
      >
        Postular en 1 minuto
        <ArrowRight className="h-4 w-4" />
      </button>

      {/* Modal / Popup */}
      {activeModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4 backdrop-blur-xs"
          onClick={() => setActiveModal(null)}
        >
          <div
            className="animate-step-in relative max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveModal(null)}
              className="absolute right-4 top-4 rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
              aria-label="Cerrar"
            >
              <X className="h-5 w-5" />
            </button>

            {activeModal === 'benefits' ? (
              <div>
                <div className="mb-4 flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#057c3f]/10 text-[#057c3f]">
                    <Gift className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900">
                    Beneficios
                  </h3>
                </div>
                <ul className="space-y-3">
                  {BENEFITS_LIST.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-slate-600"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#057c3f]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <div className="space-y-6">
                <div>
                  <div className="mb-3 flex items-center gap-2.5">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#005483]/10 text-[#005483]">
                      <ClipboardList className="h-5 w-5" />
                    </div>
                    <h3 className="text-lg font-bold text-slate-900">
                      Requisitos
                    </h3>
                  </div>
                  <ul className="space-y-2.5">
                    {REQUIREMENTS_LIST.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-slate-600"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#005483]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border-t border-slate-100 pt-5">
                  <h4 className="mb-3 text-base font-bold text-slate-900">
                    Funciones principales
                  </h4>
                  <ul className="space-y-2.5">
                    {FUNCTIONS_LIST.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-slate-600"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#057c3f]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            <div className="mt-6 flex justify-end border-t border-slate-100 pt-4">
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                className="rounded-xl bg-slate-900 px-5 py-2.5 text-xs font-semibold text-white hover:bg-slate-800 cursor-pointer"
              >
                Entendido
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
