export function StepContact({ data, errors, onChange }) {
  return (
    <div className="animate-step-in">
      <p className="text-xs font-semibold uppercase tracking-wider text-[#057c3f]">
        Paso 1 de 3
      </p>
      <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
        Tus datos de contacto
      </h2>
      <p className="mt-2 text-sm text-slate-500">
        Usaremos estos datos para enviarte la confirmación de tu entrevista.
      </p>

      <div className="mt-7 space-y-5">
        <div>
          <label
            htmlFor="fullName"
            className="block text-sm font-medium text-slate-700"
          >
            Nombres y Apellidos <span className="text-rose-500">*</span>
          </label>
          <input
            id="fullName"
            type="text"
            autoFocus
            autoComplete="name"
            placeholder="Ej. María Fernanda Quispe"
            value={data.fullName}
            onChange={(e) => onChange('fullName', e.target.value)}
            className={`mt-1.5 w-full rounded-xl border bg-white px-4 py-3.5 text-base text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-colors ${
              errors.fullName
                ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-500/20'
                : 'border-slate-200 focus:border-[#057c3f] focus:ring-[#057c3f]/15'
            }`}
          />
          {errors.fullName && (
            <p className="mt-1.5 text-xs font-medium text-rose-600">
              {errors.fullName}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="phone"
            className="block text-sm font-medium text-slate-700"
          >
            Celular / WhatsApp <span className="text-rose-500">*</span>
          </label>
          <div className="mt-1.5 flex">
            <span className="inline-flex items-center rounded-l-xl border border-r-0 border-slate-200 bg-slate-50 px-3.5 text-sm font-medium text-slate-600">
              🇵🇪 +51
            </span>
            <input
              id="phone"
              type="tel"
              inputMode="numeric"
              maxLength={9}
              autoComplete="tel-national"
              placeholder="987654321"
              value={data.phone}
              onChange={(e) =>
                onChange('phone', e.target.value.replace(/\D/g, '').slice(0, 9))
              }
              className={`w-full rounded-r-xl border bg-white px-4 py-3.5 text-base text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-colors ${
                errors.phone
                  ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-500/20'
                  : 'border-slate-200 focus:border-[#057c3f] focus:ring-[#057c3f]/15'
              }`}
            />
          </div>
          {errors.phone && (
            <p className="mt-1.5 text-xs font-medium text-rose-600">
              {errors.phone}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="email"
            className="block text-sm font-medium text-slate-700"
          >
            Correo Electrónico <span className="text-rose-500">*</span>
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="ejemplo@correo.com"
            value={data.email}
            onChange={(e) => onChange('email', e.target.value)}
            className={`mt-1.5 w-full rounded-xl border bg-white px-4 py-3.5 text-base text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-colors ${
              errors.email
                ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-500/20'
                : 'border-slate-200 focus:border-[#057c3f] focus:ring-[#057c3f]/15'
            }`}
          />
          {errors.email && (
            <p className="mt-1.5 text-xs font-medium text-rose-600">
              {errors.email}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
