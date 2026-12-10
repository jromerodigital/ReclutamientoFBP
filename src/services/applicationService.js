import { analyzeCandidateProfile, computeTotalScore } from '../utils/cvAnalyzer';

export const OFFICE_ADDRESS =
  import.meta.env.VITE_OFFICE_ADDRESS ||
  'Av. Nicolás Arriola N.° 225, Urb. Santa Catalina, La Victoria – Lima';

const RECRUITER_WHATSAPP =
  import.meta.env.VITE_RECRUITER_WHATSAPP || '51984718555';

const RECRUITER_EMAIL =
  import.meta.env.VITE_RECRUITER_EMAIL || 'jromeroa@fonbienes.com.pe';

const DEFAULT_WEBHOOK_URL =
  'https://script.google.com/macros/s/AKfycbxLgUHuxnLf1-ZuLr8_70qzrJHXmlvKhvBot1M5d6O3IrcR_QlOgY42Fy501_cVSN5U/exec';

const getWebhookUrl = () => import.meta.env.VITE_WEBHOOK_URL || DEFAULT_WEBHOOK_URL;

const LOCAL_STORAGE_KEY = 'fonbienes_local_applications';

/**
 * Envía la postulación al Google Apps Script (VITE_WEBHOOK_URL) o la guarda localmente en modo prueba.
 */
export async function submitApplication(candidateData) {
  const webhookUrl = getWebhookUrl();
  const { cvScore, cvKeywords, cvSummary } = analyzeCandidateProfile(
    candidateData.cvText,
    candidateData.experience
  );
  const totalScore = computeTotalScore(candidateData.quizScore, cvScore);

  const payload = {
    action: 'submit',
    ...candidateData,
    cvScore,
    cvKeywords,
    cvSummary,
    totalScore,
    submittedAt: new Date().toISOString(),
    source: 'web-postulacion-fonbienes',
  };

  if (!webhookUrl) {
    await new Promise((resolve) => setTimeout(resolve, 500));
    const now = new Date();
    const localRecord = {
      ID: `FB-${now.toISOString().slice(0, 10).replace(/-/g, '')}-${Math.floor(1000 + Math.random() * 9000)}`,
      'Fecha Registro': now.toLocaleDateString('es-PE'),
      'Hora Registro': now.toLocaleTimeString('es-PE'),
      'Nombres y Apellidos': candidateData.fullName,
      Celular: `+51 ${candidateData.phone}`,
      Correo: candidateData.email,
      Puesto: candidateData.role,
      Experiencia: candidateData.experience,
      'Score Quiz (0-5)': candidateData.quizScore,
      'Score CV (0-100)': cvScore,
      'Score Total (0-100)': totalScore,
      'Keywords Detectadas': cvKeywords.join(', '),
      'Resumen IA': cvSummary,
      'Fecha Entrevista': candidateData.interviewDateLabel,
      'Hora Entrevista': candidateData.interviewTime,
      Estado: 'Citado',
    };
    const existing = JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY) || '[]');
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify([localRecord, ...existing]));
    return { ok: true, simulated: true, data: payload };
  }

  const response = await fetch(webhookUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error(`Error al enviar postulación (${response.status})`);
  }

  return { ok: true, simulated: false, data: payload };
}

/**
 * Obtiene la lista de postulaciones desde Google Sheets o localStorage.
 */
export async function fetchApplications() {
  const webhookUrl = getWebhookUrl();
  if (!webhookUrl) {
    return JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY) || '[]');
  }
  const response = await fetch(`${webhookUrl}?action=list`);
  const json = await response.json();
  if (!json.ok) throw new Error(json.error || 'No se pudieron cargar los registros');
  return json.records || [];
}

/**
 * Valida credenciales de administrador contra Google Sheets (hoja Usuarios) o fallback local.
 */
export async function loginAdmin(username, password) {
  const webhookUrl = getWebhookUrl();
  if (!webhookUrl) {
    if (username === 'admin' && password === 'fonbienes2027') {
      return { ok: true, user: { username: 'admin', name: 'Reclutador Fonbienes', role: 'admin' } };
    }
    return { ok: false, error: 'Usuario o contraseña incorrectos (Prueba: admin / fonbienes2027)' };
  }
  const response = await fetch(webhookUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify({ action: 'login', username, password }),
  });
  return response.json();
}

/**
 * Actualiza el estado de un candidato en Google Sheets o localStorage.
 */
export async function updateApplicationStatus(id, status) {
  const webhookUrl = getWebhookUrl();
  if (!webhookUrl) {
    const existing = JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY) || '[]');
    const updated = existing.map((r) => (r.ID === id ? { ...r, Estado: status } : r));
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated));
    return { ok: true };
  }
  const response = await fetch(webhookUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify({ action: 'updateStatus', id, status }),
  });
  return response.json();
}

export function buildWhatsAppUrl(candidateData) {
  const scoreText =
    typeof candidateData.quizScore === 'number'
      ? `${candidateData.quizScore}/5`
      : 'Completado';

  const message = [
    `*Postulación Inmuebles 2027 - Ventas*`,
    ``,
    `Hola Fonbienes Perú, acabo de completar mi postulación para *${candidateData.role}*.`,
    ``,
    `*Nombre:* ${candidateData.fullName}`,
    `*Celular:* +51 ${candidateData.phone}`,
    `*Correo:* ${candidateData.email}`,
    `*Evaluación comercial:* ${scoreText}`,
    `*Fecha de entrevista:* ${candidateData.interviewDateLabel}`,
    `*Hora elegida:* ${candidateData.interviewTime}`,
    `*Sede:* ${OFFICE_ADDRESS}`,
    ``,
    `Confirmo mi asistencia presencial. ¡Muchas gracias!`,
  ].join('\n');

  return `https://wa.me/${RECRUITER_WHATSAPP}?text=${encodeURIComponent(message)}`;
}

export function buildGoogleCalendarUrl(candidateData) {
  if (!candidateData.interviewDateISO || !candidateData.interviewTime24) {
    return '#';
  }

  const [year, month, day] = candidateData.interviewDateISO.split('-').map(Number);
  const [hour, minute] = candidateData.interviewTime24.split(':').map(Number);

  const pad = (n) => String(n).padStart(2, '0');
  const start = `${year}${pad(month)}${pad(day)}T${pad(hour)}${pad(minute)}00`;
  const endHour = hour + 1;
  const end = `${year}${pad(month)}${pad(day)}T${pad(endHour)}${pad(minute)}00`;

  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: `Entrevista Presencial - Fonbienes Perú (${candidateData.fullName})`,
    dates: `${start}/${end}`,
    details: `Entrevista presencial para ${candidateData.role}.\nCandidato: ${candidateData.fullName}\nCelular: +51 ${candidateData.phone}\nEvaluación: ${candidateData.quizScore ?? 0}/5`,
    location: OFFICE_ADDRESS,
    ctz: 'America/Lima',
    add: RECRUITER_EMAIL,
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}
