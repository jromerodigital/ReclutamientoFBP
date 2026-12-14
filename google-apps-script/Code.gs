/**
 * Google Apps Script - Backend de Reclutamiento Fonbienes Perú
 *
 * INSTRUCCIONES DE DESPLIEGUE:
 * 1. Abre tu Google Sheet -> Extensiones -> Apps Script.
 * 2. Pega este código y guarda.
 * 3. Haz clic en "Implementar" -> "Nueva implementación" -> Tipo: "Aplicación web".
 * 4. Ejecutar como: "Yo" | Quién tiene acceso: "Cualquier usuario".
 * 5. Copia la URL generada y pégala en tu archivo .env como VITE_WEBHOOK_URL.
 */

const SHEET_RESULTS = 'Postulaciones';
const SHEET_USERS = 'Usuarios';

/**
 * Ejecuta esta función UNA SOLA VEZ desde el editor de Apps Script
 * para guardar tu API Key de Gemini de forma segura en ScriptProperties.
 */
function setupApiKey() {
  PropertiesService.getScriptProperties().setProperty(
    'GEMINI_API_KEY',
    'TU_API_KEY_DE_GEMINI_AQUI'
  );
}

/**
 * Analiza el CV y experiencia con Google Gemini (si GEMINI_API_KEY está configurada
 * en Propiedades del Script de Apps Script). Si no, usa el análisis local del frontend.
 */
function analyzeWithGemini(cvText, experienceText, role, fallback) {
  const apiKey = PropertiesService.getScriptProperties().getProperty('GEMINI_API_KEY');
  if (!apiKey || (!cvText && !experienceText)) {
    return fallback;
  }

  const prompt = [
    'Eres un Headhunter experto en ventas para Fonbienes Perú (EAFC - Fondos Colectivos).',
    'Evalúa el siguiente perfil para el puesto: ' + (role || 'Asesor Comercial') + '.',
    'Suma alto valor si ha trabajado como agente inmobiliario, asesor inmobiliario o en fondos colectivos (Pandero, Maquisistema, Maquimas, Fonbienes, Autoplan, El Clan, Opción) o en banca hipotecaria, seguros, CRM y cierre de ventas.',
    'Devuelve SOLO un JSON válido con este formato exacto:',
    '{"cvScore": numero_0_a_100, "cvKeywords": ["kw1", "kw2"], "cvSummary": "Resumen ejecutivo de max 25 palabras"}',
    '',
    'Experiencia declarada: ' + (experienceText || 'No especificada'),
    'Texto del CV: ' + String(cvText || '').slice(0, 4000),
  ].join('\n');

  try {
    const url =
      'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=' +
      encodeURIComponent(apiKey);
    const res = UrlFetchApp.fetch(url, {
      method: 'post',
      contentType: 'application/json',
      payload: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { responseMimeType: 'application/json' },
      }),
      muteHttpExceptions: true,
    });

    if (res.getResponseCode() !== 200) return fallback;
    const json = JSON.parse(res.getContentText());
    const text = json.candidates[0].content.parts[0].text;
    const parsed = JSON.parse(text);
    return {
      cvScore: Number(parsed.cvScore) || fallback.cvScore,
      cvKeywords: Array.isArray(parsed.cvKeywords) ? parsed.cvKeywords : fallback.cvKeywords,
      cvSummary: parsed.cvSummary || fallback.cvSummary,
    };
  } catch (err) {
    return fallback;
  }
}

function getOrCreateSheets() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();

  let resultsSheet = ss.getSheetByName(SHEET_RESULTS);
  if (!resultsSheet) {
    resultsSheet = ss.insertSheet(SHEET_RESULTS);
    resultsSheet.appendRow([
      'ID',
      'Fecha Registro',
      'Hora Registro',
      'Nombres y Apellidos',
      'Celular',
      'Correo',
      'Puesto',
      'Experiencia',
      'Score Quiz (0-5)',
      'Score CV (0-100)',
      'Score Total (0-100)',
      'Keywords Detectadas',
      'Resumen IA',
      'Fecha Entrevista',
      'Hora Entrevista',
      'Estado',
    ]);
    resultsSheet.getRange(1, 1, 1, 16).setFontWeight('bold');
  }

  let usersSheet = ss.getSheetByName(SHEET_USERS);
  if (!usersSheet) {
    usersSheet = ss.insertSheet(SHEET_USERS);
    usersSheet.appendRow(['Usuario', 'Password', 'Nombre', 'Rol']);
    usersSheet.getRange(1, 1, 1, 4).setFontWeight('bold');
    // Usuario administrador por defecto
    usersSheet.appendRow(['admin', 'fonbienes2027', 'Reclutador Fonbienes', 'admin']);
  }

  return { resultsSheet, usersSheet };
}

function jsonResponse(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON
  );
}

function doGet(e) {
  try {
    const action = (e && e.parameter && e.parameter.action) || 'list';
    if (action === 'list') {
      const { resultsSheet } = getOrCreateSheets();
      const rows = resultsSheet.getDataRange().getValues();
      if (rows.length <= 1) {
        return jsonResponse({ ok: true, records: [] });
      }
      const headers = rows[0];
      const records = rows.slice(1).map((row) => {
        const item = {};
        headers.forEach((h, idx) => {
          item[h] = row[idx];
        });
        return item;
      });
      return jsonResponse({ ok: true, records: records.reverse() });
    }
    return jsonResponse({ ok: false, error: 'Acción GET no soportada' });
  } catch (err) {
    return jsonResponse({ ok: false, error: err.toString() });
  }
}

function doPost(e) {
  try {
    const body = JSON.parse(e.postData.contents || '{}');
    const action = body.action || 'submit';
    const { resultsSheet, usersSheet } = getOrCreateSheets();

    if (action === 'login') {
      const users = usersSheet.getDataRange().getValues().slice(1);
      const found = users.find(
        (u) => String(u[0]).trim() === String(body.username).trim() && String(u[1]) === String(body.password)
      );
      if (!found) {
        return jsonResponse({ ok: false, error: 'Credenciales incorrectas' });
      }
      return jsonResponse({
        ok: true,
        user: { username: found[0], name: found[2], role: found[3] },
      });
    }

    if (action === 'updateStatus') {
      const rows = resultsSheet.getDataRange().getValues();
      for (let i = 1; i < rows.length; i++) {
        if (String(rows[i][0]) === String(body.id)) {
          resultsSheet.getRange(i + 1, 16).setValue(body.status);
          return jsonResponse({ ok: true });
        }
      }
      return jsonResponse({ ok: false, error: 'ID no encontrado' });
    }

    // action === 'submit'
    const now = new Date();
    const tz = 'America/Lima';
    const fecha = Utilities.formatDate(now, tz, 'dd/MM/yyyy');
    const hora = Utilities.formatDate(now, tz, 'HH:mm:ss');
    const id =
      'FB-' +
      Utilities.formatDate(now, tz, 'yyyyMMdd') +
      '-' +
      Math.floor(1000 + Math.random() * 9000);

    const fallbackAI = {
      cvScore: body.cvScore ?? 0,
      cvKeywords: body.cvKeywords || [],
      cvSummary: body.cvSummary || '',
    };
    const aiResult = analyzeWithGemini(
      body.cvText,
      body.experience,
      body.role,
      fallbackAI
    );
    const quizPercent = ((body.quizScore ?? 0) / 5) * 100;
    const finalTotalScore = Math.round(quizPercent * 0.5 + aiResult.cvScore * 0.5);

    resultsSheet.appendRow([
      id,
      fecha,
      hora,
      body.fullName || '',
      body.phone ? "'+51 " + body.phone : '',
      body.email || '',
      body.role || '',
      body.experience || '',
      body.quizScore ?? 0,
      aiResult.cvScore,
      finalTotalScore,
      aiResult.cvKeywords.join(', '),
      aiResult.cvSummary,
      body.interviewDateLabel || '',
      body.interviewTime || '',
      'Citado',
    ]);

    return jsonResponse({ ok: true, id, fecha, hora });
  } catch (err) {
    return jsonResponse({ ok: false, error: err.toString() });
  }
}
