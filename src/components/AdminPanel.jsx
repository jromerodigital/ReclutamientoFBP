import { useState, useEffect } from 'react';
import {
  ArrowLeft,
  Award,
  Calendar,
  Loader2,
  Lock,
  LogOut,
  MessageCircle,
  RefreshCw,
  Search,
  Sparkles,
  Users,
} from 'lucide-react';
import {
  fetchApplications,
  loginAdmin,
  updateApplicationStatus,
} from '../services/applicationService';

const STATUS_OPTIONS = ['Citado', 'Evaluado', 'Contratado', 'Descartado'];

function getScoreBadge(score) {
  const num = Number(score) || 0;
  if (num >= 75) return 'bg-emerald-50 text-emerald-700 border-emerald-200';
  if (num >= 50) return 'bg-amber-50 text-amber-700 border-amber-200';
  return 'bg-slate-100 text-slate-600 border-slate-200';
}

export function AdminPanel({ onClose }) {
  const [user, setUser] = useState(null);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  const [records, setRecords] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('Todos');

  const loadRecords = async () => {
    setIsLoading(true);
    try {
      const data = await fetchApplications();
      setRecords(data);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (user) {
      loadRecords();
    }
  }, [user]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setIsLoggingIn(true);
    setAuthError('');
    try {
      const res = await loginAdmin(username, password);
      if (res.ok) {
        setUser(res.user);
      } else {
        setAuthError(res.error || 'Credenciales inválidas');
      }
    } catch {
      setAuthError('Error al conectar con el servidor');
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleStatusChange = async (id, nextStatus) => {
    setRecords((prev) =>
      prev.map((r) => (r.ID === id ? { ...r, Estado: nextStatus } : r))
    );
    await updateApplicationStatus(id, nextStatus);
  };

  if (!user) {
    return (
      <div className="animate-step-in mx-auto w-full max-w-md py-8">
        <button
          type="button"
          onClick={onClose}
          className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-slate-900 cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          Volver a postulación
        </button>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
          <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-[#057c3f]/10 text-[#057c3f]">
            <Lock className="h-5 w-5" />
          </div>
          <h2 className="text-xl font-bold text-slate-900">
            Panel de Reclutamiento
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Ingresa con tu usuario de Google Sheets para ver candidatos y scores.
          </p>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label className="block text-xs font-medium text-slate-700">
                Usuario
              </label>
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="admin"
                className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-[#057c3f] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700">
                Contraseña
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-[#057c3f] focus:outline-none"
              />
            </div>

            {authError && (
              <p className="text-xs font-medium text-rose-600">{authError}</p>
            )}

            <button
              type="submit"
              disabled={isLoggingIn}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#057c3f] px-4 py-3 text-sm font-semibold text-white hover:bg-[#046835] disabled:opacity-60 cursor-pointer"
            >
              {isLoggingIn ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Verificando...
                </>
              ) : (
                'Ingresar al Panel'
              )}
            </button>
          </form>
        </div>
      </div>
    );
  }

  const filtered = records.filter((r) => {
    const matchesSearch =
      !search ||
      String(r['Nombres y Apellidos'] || '')
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      String(r['Keywords Detectadas'] || '')
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      String(r.ID || '')
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === 'Todos' || r.Estado === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const avgScore =
    records.length > 0
      ? Math.round(
          records.reduce((acc, r) => acc + (Number(r['Score Total (0-100)']) || 0), 0) /
            records.length
        )
      : 0;

  return (
    <div className="animate-step-in mx-auto w-full max-w-5xl py-6">
      {/* Topbar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div className="flex items-center gap-3">
          <img
            src={`${import.meta.env.BASE_URL}logo-fonbienes.png`}
            alt="Fonbienes"
            className="h-8 w-auto object-contain"
          />
          <div>
            <h1 className="text-lg font-bold text-slate-900">
              Headhunter · Postulantes
            </h1>
            <p className="text-xs text-slate-500">
              Sesión: {user.name}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={loadRecords}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${isLoading ? 'animate-spin' : ''}`} />
            Actualizar
          </button>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            <LogOut className="h-3.5 w-3.5" />
            Salir
          </button>
        </div>
      </div>

      {/* KPIs */}
      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-4">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
            <Users className="h-4 w-4 text-[#057c3f]" />
            Total Postulantes
          </div>
          <p className="mt-1 text-2xl font-bold text-slate-900">{records.length}</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-4">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
            <Award className="h-4 w-4 text-[#057c3f]" />
            Score Promedio
          </div>
          <p className="mt-1 text-2xl font-bold text-slate-900">{avgScore} / 100</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-4">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
            <Calendar className="h-4 w-4 text-[#005483]" />
            Citados a Entrevista
          </div>
          <p className="mt-1 text-2xl font-bold text-slate-900">
            {records.filter((r) => r.Estado === 'Citado').length}
          </p>
        </div>
      </div>

      {/* Filtros */}
      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar por nombre, ID o palabra clave (ej. Pandero, Inmobiliario)..."
            className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm focus:border-[#057c3f] focus:outline-none"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-700 focus:border-[#057c3f] focus:outline-none"
        >
          <option value="Todos">Todos los estados</option>
          {STATUS_OPTIONS.map((st) => (
            <option key={st} value={st}>
              {st}
            </option>
          ))}
        </select>
      </div>

      {/* Lista de candidatos estilo Indeed/Computrabajo */}
      <div className="mt-5 space-y-3">
        {isLoading ? (
          <div className="flex items-center justify-center rounded-2xl border border-slate-200 bg-white py-12 text-sm text-slate-500">
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Cargando postulaciones...
          </div>
        ) : filtered.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white py-12 text-center text-sm text-slate-500">
            No hay postulantes registrados con esos filtros.
          </div>
        ) : (
          filtered.map((item) => {
            const totalScore = item['Score Total (0-100)'] ?? 0;
            const phoneClean = String(item.Celular || '').replace(/\D/g, '');
            return (
              <div
                key={item.ID}
                className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 transition-colors hover:border-slate-300"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-mono text-slate-400">
                        {item.ID}
                      </span>
                      <span className="text-xs text-slate-400">
                        · {item['Fecha Registro']} {item['Hora Registro']}
                      </span>
                    </div>
                    <h3 className="mt-1 text-base font-bold text-slate-900">
                      {item['Nombres y Apellidos']}
                    </h3>
                    <p className="text-xs font-medium text-[#057c3f]">
                      {item.Puesto}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <span
                      className={`inline-flex items-center gap-1 rounded-full border px-3 py-1 text-xs font-bold ${getScoreBadge(
                        totalScore
                      )}`}
                    >
                      <Sparkles className="h-3 w-3" />
                      Score: {totalScore}/100
                    </span>

                    <select
                      value={item.Estado || 'Citado'}
                      onChange={(e) => handleStatusChange(item.ID, e.target.value)}
                      className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 focus:outline-none"
                    >
                      {STATUS_OPTIONS.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {item['Resumen IA'] && (
                  <p className="mt-3 rounded-xl bg-slate-50 px-3.5 py-2.5 text-xs text-slate-600">
                    <span className="font-semibold text-slate-800">Análisis IA: </span>
                    {item['Resumen IA']}
                  </p>
                )}

                {item['Keywords Detectadas'] && (
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {String(item['Keywords Detectadas'])
                      .split(',')
                      .map((kw) => kw.trim())
                      .filter(Boolean)
                      .map((kw) => (
                        <span
                          key={kw}
                          className="rounded-md bg-[#057c3f]/10 px-2 py-0.5 text-[11px] font-medium text-[#057c3f]"
                        >
                          {kw}
                        </span>
                      ))}
                  </div>
                )}

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3 text-xs text-slate-500">
                  <div className="flex flex-wrap items-center gap-4">
                    <span>
                      <strong>Entrevista:</strong> {item['Fecha Entrevista']} ·{' '}
                      {item['Hora Entrevista']}
                    </span>
                    <span>
                      <strong>Quiz:</strong> {item['Score Quiz (0-5)']}/5
                    </span>
                    <span>{item.Correo}</span>
                  </div>

                  {phoneClean && (
                    <a
                      href={`https://wa.me/${phoneClean}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#25D366]/10 px-3 py-1.5 font-semibold text-[#128C7E] hover:bg-[#25D366]/20"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      WhatsApp
                    </a>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
