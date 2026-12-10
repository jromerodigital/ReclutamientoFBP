/**
 * Motor de análisis de CV y scoring para Ejecutivo Comercial (Fonbienes Perú).
 * Evalúa palabras clave de alto valor del rubro inmobiliario y fondos colectivos.
 */

const HIGH_VALUE_KEYWORDS = [
  // Fondos colectivos / EAFC
  { term: 'pandero', label: 'Pandero', weight: 18 },
  { term: 'maquisistema', label: 'Maquisistema', weight: 18 },
  { term: 'maquimas', label: 'Maquimas', weight: 18 },
  { term: 'fonbienes', label: 'Fonbienes', weight: 20 },
  { term: 'autoplan', label: 'Autoplan', weight: 18 },
  { term: 'el clan', label: 'El Clan', weight: 18 },
  { term: 'opción', label: 'Opción', weight: 15 },
  { term: 'opcion', label: 'Opción', weight: 15 },
  { term: 'fondos colectivos', label: 'Fondos Colectivos', weight: 18 },
  { term: 'eafc', label: 'EAFC', weight: 16 },
  // Inmobiliario y finanzas
  { term: 'agente inmobiliario', label: 'Agente Inmobiliario', weight: 16 },
  { term: 'asesor inmobiliario', label: 'Asesor Inmobiliario', weight: 16 },
  { term: 'inmobiliaria', label: 'Inmobiliaria', weight: 12 },
  { term: 'bienes raíces', label: 'Bienes Raíces', weight: 12 },
  { term: 'bienes raices', label: 'Bienes Raíces', weight: 12 },
  { term: 'banca hipotecaria', label: 'Banca Hipotecaria', weight: 14 },
  { term: 'seguros', label: 'Seguros', weight: 10 },
  // Habilidades comerciales y ecosistema digital
  { term: 'crm', label: 'CRM', weight: 10 },
  { term: 'venta consultiva', label: 'Venta Consultiva', weight: 10 },
  { term: 'prospección', label: 'Prospección', weight: 8 },
  { term: 'prospeccion', label: 'Prospección', weight: 8 },
  { term: 'cierre', label: 'Cierre de ventas', weight: 8 },
  { term: 'leads', label: 'Gestión de Leads', weight: 8 },
];

export const AI_EVALUATION_PROMPT = `Evalúa el CV para Ejecutivo Comercial Inmobiliario en Fonbienes Perú (EAFC). Suma alto valor si menciona experiencia como agente inmobiliario, asesor inmobiliario o en fondos colectivos (Pandero, Maquisistema, Maquimas, Fonbienes, Autoplan, El Clan, Opción) o banca/seguros/CRM.`;

/**
 * Extrae texto legible de un archivo (.txt o .pdf básico) en el navegador.
 */
export async function extractTextFromFile(file) {
  if (!file) return '';
  const text = await file.text();
  // Si es PDF, limpiamos caracteres no imprimibles para rescatar palabras clave
  if (file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf')) {
    return text.replace(/[^\x20-\x7EÁÉÍÓÚáéíóúÑñ\n]/g, ' ').replace(/\s+/g, ' ');
  }
  return text;
}

/**
 * Analiza el texto del CV + experiencia escrita y devuelve score (0-100),
 * keywords detectadas y un resumen ejecutivo para el reclutador.
 */
export function analyzeCandidateProfile(cvText = '', experienceText = '') {
  const combined = `${cvText} ${experienceText}`.toLowerCase();
  if (!combined.trim()) {
    return {
      cvScore: 0,
      cvKeywords: [],
      cvSummary: 'Sin CV adjunto; evaluar en entrevista.',
    };
  }

  const detectedMap = new Map();
  let rawScore = 20; // base por presentar información

  for (const item of HIGH_VALUE_KEYWORDS) {
    if (combined.includes(item.term) && !detectedMap.has(item.label)) {
      detectedMap.set(item.label, item.weight);
      rawScore += item.weight;
    }
  }

  const cvScore = Math.min(100, rawScore);
  const cvKeywords = Array.from(detectedMap.keys());

  let cvSummary = '';
  if (cvKeywords.length >= 3) {
    cvSummary = `Perfil altamente compatible: experiencia en ${cvKeywords.slice(0, 4).join(', ')}.`;
  } else if (cvKeywords.length > 0) {
    cvSummary = `Perfil con afinidad comercial (${cvKeywords.join(', ')}).`;
  } else {
    cvSummary = 'Sin palabras clave del rubro detectadas; validar potencial comercial en entrevista.';
  }

  return { cvScore, cvKeywords, cvSummary };
}

/**
 * Calcula el Score Total (0-100) combinando Quiz (50%) y CV/Experiencia (50%).
 */
export function computeTotalScore(quizScore = 0, cvScore = 0) {
  const quizPercent = (quizScore / 5) * 100;
  return Math.round(quizPercent * 0.5 + cvScore * 0.5);
}
