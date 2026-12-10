import { Building2, Car, Check, FileText, Upload, X } from 'lucide-react';
import { extractTextFromFile } from '../utils/cvAnalyzer';

const ROLES = [
  {
    id: 'Asesor Comercial - Inmuebles',
    title: 'Asesor Comercial',
    line: 'Inmuebles',
    icon: Building2,
  },
  {
    id: 'Asesor Comercial - Vehicular',
    title: 'Asesor Comercial',
    line: 'Vehicular',
    icon: Car,
  },
];

export function StepProfile({ data, onChange }) {
  const charCount = data.experience.trim().length;

  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await extractTextFromFile(file);
    onChange('cvFileName', file.name);
    onChange('cvText', text);
  };

  const clearFile = () => {
    onChange('cvFileName', '');
    onChange('cvText', '');
  };

  return (
    <div className="animate-step-in">
      <p className="text-xs font-semibold uppercase tracking-wider text-[#057c3f]">
        Paso 2 de 4
      </p>
      <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
        Tu perfil comercial
      </h2>
      <p className="mt-2 text-sm text-slate-500">
        Cuéntanos a qué línea te gustaría postular y un poco de tu experiencia.
      </p>

      <div className="mt-7 space-y-6">
        <div>
          <label className="block text-sm font-medium text-slate-700">
            Puesto al que postula
          </label>
          <div className="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {ROLES.map(({ id, title, line, icon: Icon }) => {
              const selected = data.role === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => onChange('role', id)}
                  className={`relative flex items-center gap-3 rounded-2xl border p-4 text-left transition-all cursor-pointer ${
                    selected
                      ? 'border-[#057c3f] bg-[#057c3f]/[0.04] ring-1 ring-[#057c3f]'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <div
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                      selected
                        ? 'bg-[#057c3f] text-white'
                        : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="pr-5">
                    <p className="text-sm font-semibold text-slate-900">
                      {title}
                    </p>
                    <p className="text-xs font-medium text-[#057c3f]">{line}</p>
                  </div>
                  {selected && (
                    <span className="absolute right-3 top-3 flex h-5 w-5 items-center justify-center rounded-full bg-[#057c3f] text-white">
                      <Check className="h-3 w-3" strokeWidth={3} />
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between">
            <label
              htmlFor="experience"
              className="block text-sm font-medium text-slate-700"
            >
              Experiencia en ventas
            </label>
            <span className="text-xs text-slate-400">
              {charCount} / 120+ caracteres sugeridos
            </span>
          </div>
          <textarea
            id="experience"
            rows={4}
            placeholder="Cuéntanos brevemente qué has vendido antes o cuál ha sido tu mayor logro comercial..."
            value={data.experience}
            onChange={(e) => onChange('experience', e.target.value)}
            className="mt-1.5 w-full resize-none rounded-xl border border-slate-200 bg-white px-4 py-3 text-base text-slate-900 placeholder:text-slate-400 focus:border-[#057c3f] focus:outline-none focus:ring-2 focus:ring-[#057c3f]/15 transition-colors"
          />
          <p className="mt-1.5 text-xs text-slate-400">
            No te preocupes si estás empezando: valoramos tu actitud y ganas de crecer.
          </p>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700">
            Adjuntar CV <span className="text-xs font-normal text-slate-400">(Opcional · PDF o TXT)</span>
          </label>
          {!data.cvFileName ? (
            <label className="mt-1.5 flex cursor-pointer items-center justify-center gap-2.5 rounded-xl border border-dashed border-slate-300 bg-white px-4 py-4 text-sm text-slate-600 transition-colors hover:border-[#057c3f] hover:bg-[#057c3f]/[0.02]">
              <Upload className="h-4 w-4 text-[#057c3f]" />
              <span>Subir mi CV para evaluación rápida</span>
              <input
                type="file"
                accept=".pdf,.txt,.doc,.docx"
                onChange={handleFileUpload}
                className="hidden"
              />
            </label>
          ) : (
            <div className="mt-1.5 flex items-center justify-between rounded-xl border border-[#057c3f]/30 bg-[#057c3f]/[0.04] px-4 py-3">
              <div className="flex items-center gap-2.5 text-sm font-medium text-slate-800">
                <FileText className="h-4 w-4 text-[#057c3f]" />
                <span className="truncate max-w-[220px] sm:max-w-xs">{data.cvFileName}</span>
              </div>
              <button
                type="button"
                onClick={clearFile}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-200/60 hover:text-slate-700 cursor-pointer"
                title="Quitar archivo"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
