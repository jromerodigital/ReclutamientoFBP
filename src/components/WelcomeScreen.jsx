import { ArrowRight, Briefcase, TrendingUp, Sparkles } from 'lucide-react';

export function WelcomeScreen({ onStart }) {
  const highlights = [
    {
      icon: Briefcase,
      title: 'Puesto:',
      text: 'Ejecutivo Comercial Inmobiliario (Fondos Colectivos · EAFC).',
    },
    {
      icon: TrendingUp,
      title: 'Beneficios:',
      text: 'Planilla desde el día 1, sueldo fijo + comisiones sin techo + bonos en dólares.',
    },
    {
      icon: Sparkles,
      title: 'Modalidad:',
      text: 'Presencial en Lima (centros comerciales, ferias y leads) con línea de carrera.',
    },
  ];

  return (
    <div className="animate-step-in flex flex-col items-start">
      <div className="mb-6 flex w-full items-center justify-between">
        <img
          src={`${import.meta.env.BASE_URL}logo-fonbienes.png`}
          alt="Fonbienes Perú"
          className="h-10 w-auto object-contain"
        />
        <span className="inline-flex items-center rounded-full bg-[#057c3f]/10 px-3 py-1 text-xs font-medium text-[#057c3f]">
          Convocatoria · Lima
        </span>
      </div>

      {/* Banner visual limpio con la imagen oficial de convocatoria */}
      <div className="mb-6 w-full overflow-hidden rounded-2xl border border-slate-200/80 bg-white">
        <img
          src={`${import.meta.env.BASE_URL}hero-fonbienes.jpg`}
          alt="Estamos Contratando - Ejecutivo Comercial Inmobiliario Fonbienes"
          className="h-52 w-full object-cover object-top sm:h-64"
        />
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

      <button
        type="button"
        onClick={onStart}
        className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#057c3f] px-6 py-4 text-base font-semibold text-white transition-all hover:bg-[#046835] active:scale-[0.99] sm:w-auto cursor-pointer"
      >
        Postular en 1 minuto
        <ArrowRight className="h-4 w-4" />
      </button>
    </div>
  );
}
