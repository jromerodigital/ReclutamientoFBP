import { Check } from 'lucide-react';

export const QUIZ_QUESTIONS = [
  {
    id: 'q1',
    question: '1. Si hoy empiezas en un punto de venta sin cartera previa, ¿cuál es tu primera acción para generar ventas?',
    options: [
      { id: 'a', label: 'Espero a que los clientes se acerquen solos al módulo.' },
      { id: 'b', label: 'Abordo proactivamente con preguntas de interés, califico y registro cada contacto en CRM.' },
      { id: 'c', label: 'Entrego volantes sin conversar para cubrir más personas.' },
    ],
    correct: 'b',
  },
  {
    id: 'q2',
    question: '2. Un cliente te escribe por WhatsApp: "Solo quiero el precio" y luego deja de responder. ¿Qué haces?',
    options: [
      { id: 'a', label: 'Envío un audio o mensaje breve aportando valor y proponiendo una llamada de 5 min.' },
      { id: 'b', label: 'Le mando el tarifario completo en PDF y espero a que me escriba.' },
      { id: 'c', label: 'Lo marco como perdido inmediatamente.' },
    ],
    correct: 'a',
  },
  {
    id: 'q3',
    question: '3. Ante la objeción clásica "Lo voy a pensar y te aviso", ¿cómo respondes como cerrador?',
    options: [
      { id: 'a', label: 'Le digo "perfecto, me avisas cualquier cosa" y cierro la conversación.' },
      { id: 'b', label: 'Indago con tacto qué duda específica falta resolver (cuota, plazos o confianza) y agendo seguimiento.' },
      { id: 'c', label: 'Le insisto para que firme ese mismo día aunque no esté seguro.' },
    ],
    correct: 'b',
  },
  {
    id: 'q4',
    question: '4. Faltan 5 días para el cierre de mes y estás al 65% de tu meta. ¿Cuál es tu enfoque?',
    options: [
      { id: 'a', label: 'Priorizo los leads más calientes de mi CRM, reactivo cotizaciones pendientes y aumento mi ritmo de llamadas.' },
      { id: 'b', label: 'Me enfoco en el próximo mes porque ya queda poco tiempo.' },
      { id: 'c', label: 'Espero a que lleguen nuevos leads de marketing.' },
    ],
    correct: 'a',
  },
  {
    id: 'q5',
    question: '5. ¿Qué valoras más al trabajar con metas mensuales y comisiones sin techo?',
    options: [
      { id: 'a', label: 'Tener un horario fijo sin importar los resultados.' },
      { id: 'b', label: 'Que mis ingresos dependan directamente de mi disciplina, estrategia y capacidad de cierre.' },
      { id: 'c', label: 'Evitar el seguimiento post-reunión.' },
    ],
    correct: 'b',
  },
];

export function StepQuiz({ answers, errors, onAnswer }) {
  const answeredCount = Object.keys(answers).length;

  return (
    <div className="animate-step-in">
      <div className="flex items-center justify-between">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#057c3f]">
          Paso 3 de 4 · Evaluación Comercial
        </p>
        <span className="text-xs font-medium text-slate-400">
          {answeredCount}/5 respondidas
        </span>
      </div>

      <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
        5 preguntas rápidas de criterio comercial
      </h2>
      <p className="mt-2 text-sm text-slate-500">
        No hay respuestas técnicas complejas: queremos conocer cómo piensas y resuelves situaciones de venta.
      </p>

      <div className="mt-6 space-y-6">
        {QUIZ_QUESTIONS.map((q) => {
          const selected = answers[q.id];
          return (
            <div
              key={q.id}
              className="rounded-2xl border border-slate-200/80 bg-white p-4 sm:p-5"
            >
              <p className="text-sm font-semibold text-slate-900 leading-snug">
                {q.question}
              </p>
              <div className="mt-3 space-y-2">
                {q.options.map((opt) => {
                  const isSelected = selected === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => onAnswer(q.id, opt.id)}
                      className={`flex w-full items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-left text-xs sm:text-sm transition-all cursor-pointer ${
                        isSelected
                          ? 'border-[#057c3f] bg-[#057c3f]/[0.05] font-medium text-slate-900'
                          : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                      }`}
                    >
                      <span>{opt.label}</span>
                      {isSelected && (
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#057c3f] text-white">
                          <Check className="h-3 w-3" strokeWidth={3} />
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {errors.quiz && (
        <p className="mt-4 text-xs font-medium text-rose-600">{errors.quiz}</p>
      )}
    </div>
  );
}
