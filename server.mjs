import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));
const port = Number(process.env.PORT) || 4173;
const host = process.env.HOST || '127.0.0.1';
const requestLimit = 12_000;
const recentRequests = new Map();
const files = new Map([
  ['/', ['index.html', 'text/html; charset=utf-8']],
  ['/index.html', ['index.html', 'text/html; charset=utf-8']],
  ['/style.css', ['style.css', 'text/css; charset=utf-8']],
  ['/script.js', ['script.js', 'text/javascript; charset=utf-8']]
]);

const solutionSchema = {
  type: 'object',
  additionalProperties: false,
  required: ['status', 'title', 'interpretation', 'answer', 'entries', 'calculations', 'explanation', 'assumptions', 'questions'],
  properties: {
    status: { type: 'string', enum: ['solved', 'need_info', 'not_accounting'] },
    title: { type: 'string' },
    interpretation: { type: 'string' },
    answer: { type: 'string' },
    entries: {
      type: 'array',
      items: {
        type: 'object',
        additionalProperties: false,
        required: ['title', 'description', 'rows'],
        properties: {
          title: { type: 'string' },
          description: { type: 'string' },
          rows: {
            type: 'array',
            items: {
              type: 'object',
              additionalProperties: false,
              required: ['account', 'side', 'amount'],
              properties: {
                account: { type: 'string' },
                side: { type: 'string', enum: ['Dare', 'Avere'] },
                amount: { type: 'number' }
              }
            }
          }
        }
      }
    },
    calculations: {
      type: 'array',
      items: {
        type: 'object',
        additionalProperties: false,
        required: ['label', 'amount', 'formula'],
        properties: {
          label: { type: 'string' },
          amount: { type: 'number' },
          formula: { type: 'string' }
        }
      }
    },
    explanation: { type: 'array', items: { type: 'string' } },
    assumptions: { type: 'array', items: { type: 'string' } },
    questions: { type: 'array', items: { type: 'string' } }
  }
};

const tutorInstructions = `Sei un tutor di economia aziendale per il triennio di un istituto superiore italiano. Leggi l'intera traccia in italiano, anche se contiene più periodi o più operazioni. Individua tutte le registrazioni contabili richieste, nell'ordine corretto, e prepara una scrittura separata per ogni rilevazione in partita doppia.

Regole:
- Usa nomi di conti adatti alla contabilità italiana e indica per ogni riga se va in Dare o in Avere. Importi numerici in euro, con segno positivo.
- Ricava imponibili, IVA, totali, ritenute, interessi, quote e scadenze solo dai dati della traccia o da assunzioni didattiche esplicitamente dichiarate. Non inventare importi mancanti.
- Per l'IVA ordinaria nazionale puoi usare il 22% se la traccia descrive chiaramente un'operazione imponibile ma omette l'aliquota; dichiaralo tra le ipotesi. Se il regime o l'aliquota non sono chiari, chiedi il dato.
- Se l'importo è IVA inclusa, scorpora l'imponibile. Se è a credito, non confondere la fattura con il successivo pagamento; registra il pagamento separatamente solo se richiesto.
- Per acquisti/vendite di beni strumentali, assestamenti, personale, società, imposte e chiusure, considera tutti i dati e i passaggi richiesti, non solo il primo movimento.
- Controlla la quadratura di ogni scrittura. Non forzare l'equilibrio con conti o importi inventati.
- Se manca un dato essenziale, imposta status a need_info, descrivi cosa hai capito e poni domande brevi e specifiche. Non presentare una soluzione incompleta come definitiva.
- Se la traccia non riguarda economia aziendale o non chiede alcuna elaborazione contabile, usa not_accounting e spiegalo brevemente.
- Rispondi in italiano. Fornisci una spiegazione didattica breve e i calcoli essenziali, senza esporre ragionamenti interni o catene di pensiero.
- Usa solo la struttura JSON richiesta.`;

function sendJson(response, status, value) {
  response.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff'
  });
  response.end(JSON.stringify(value));
}

function sendError(response, status, code, message) {
  sendJson(response, status, { code, message });
}

function isRateLimited(request) {
  const now = Date.now();
  const address = request.socket.remoteAddress || 'local';
  const bucket = recentRequests.get(address);
  if (!bucket || now - bucket.startedAt >= 60_000) {
    recentRequests.set(address, { startedAt: now, count: 1 });
    return false;
  }
  bucket.count += 1;
  return bucket.count > 10;
}

function readJsonBody(request) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    let tooLarge = false;
    request.on('data', (chunk) => {
      if (tooLarge) return;
      size += chunk.length;
      if (size > requestLimit) {
        tooLarge = true;
        chunks.length = 0;
        return;
      }
      chunks.push(chunk);
    });
    request.on('end', () => {
      if (tooLarge) {
        reject(Object.assign(new Error('Request too large'), { statusCode: 413 }));
        return;
      }
      try {
        resolve(JSON.parse(Buffer.concat(chunks).toString('utf8')));
      } catch {
        reject(Object.assign(new Error('Invalid JSON'), { statusCode: 400 }));
      }
    });
    request.on('error', reject);
  });
}

function validSolution(solution) {
  if (!solution || !['solved', 'need_info', 'not_accounting'].includes(solution.status)) return false;
  if (typeof solution.title !== 'string' || typeof solution.interpretation !== 'string' || typeof solution.answer !== 'string') return false;
  if (!Array.isArray(solution.entries) || solution.entries.length > 20) return false;
  if (!Array.isArray(solution.calculations) || !Array.isArray(solution.explanation) || !Array.isArray(solution.assumptions) || !Array.isArray(solution.questions)) return false;
  return solution.entries.every((entry) =>
    typeof entry.title === 'string' && typeof entry.description === 'string' && Array.isArray(entry.rows) && entry.rows.length <= 40 &&
    entry.rows.every((row) => typeof row.account === 'string' && row.account.length <= 120 && ['Dare', 'Avere'].includes(row.side) && Number.isFinite(row.amount) && row.amount >= 0 && row.amount <= 1_000_000_000_000)
  ) && solution.calculations.every((item) => typeof item.label === 'string' && Number.isFinite(item.amount) && typeof item.formula === 'string');
}

async function handleSolve(request, response) {
  if (request.method !== 'POST') {
    sendError(response, 405, 'METHOD_NOT_ALLOWED', 'Usa una richiesta POST.');
    return;
  }
  if (!process.env.OPENAI_API_KEY) {
    sendError(response, 503, 'AI_KEY_MISSING', 'Configura OPENAI_API_KEY nel file .env locale e riavvia il server.');
    return;
  }
  if (isRateLimited(request)) {
    sendError(response, 429, 'AI_RATE_LIMITED', 'Hai inviato molte richieste. Attendi un minuto e riprova.');
    return;
  }
  const contentLength = Number(request.headers['content-length'] || 0);
  if (contentLength > requestLimit) {
    request.resume();
    sendError(response, 413, 'INPUT_TOO_LONG', 'La traccia è troppo lunga. Dividila in parti più brevi.');
    return;
  }

  let userText;
  try {
    const body = await readJsonBody(request);
    userText = typeof body.text === 'string' ? body.text.trim() : '';
  } catch (error) {
    sendError(response, error.statusCode || 400, 'INVALID_REQUEST', error.statusCode === 413 ? 'La traccia è troppo lunga.' : 'La richiesta non è valida.');
    return;
  }
  if (!userText) {
    sendError(response, 400, 'EMPTY_INPUT', 'Inserisci il testo dell’esercizio.');
    return;
  }
  if (userText.length > 10_000) {
    sendError(response, 413, 'INPUT_TOO_LONG', 'La traccia supera il limite di 10.000 caratteri. Dividila in parti più brevi.');
    return;
  }

  try {
    const upstream = await fetch('https://api.openai.com/v1/responses', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
        'Content-Type': 'application/json'
      },
      signal: AbortSignal.timeout(60_000),
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL || 'gpt-6.2-sol',
        instructions: tutorInstructions,
        input: userText,
        store: false,
        max_output_tokens: 5000,
        text: {
          format: {
            type: 'json_schema',
            name: 'accounting_solution',
            strict: true,
            schema: solutionSchema
          }
        }
      })
    });

    if (!upstream.ok) {
      if (upstream.status === 401 || upstream.status === 403) {
        sendError(response, 502, 'AI_AUTH_FAILED', 'La chiave API non è valida o non è abilitata.');
      } else if (upstream.status === 429) {
        sendError(response, 503, 'AI_QUOTA_OR_LIMIT', 'Il servizio AI ha raggiunto un limite o non ha crediti disponibili.');
      } else {
        console.error(`[solver] OpenAI API returned HTTP ${upstream.status}`);
        sendError(response, 502, 'AI_REQUEST_FAILED', 'Il servizio AI non ha potuto elaborare la traccia.');
      }
      return;
    }

    const payload = await upstream.json();
    const content = (payload.output || []).flatMap((item) => item.content || []);
    const refusal = content.find((item) => item.type === 'refusal');
    if (refusal) {
      sendError(response, 422, 'AI_REFUSAL', 'Non è stato possibile elaborare questa traccia.');
      return;
    }
    const outputText = content.find((item) => item.type === 'output_text')?.text;
    if (!outputText) {
      sendError(response, 502, 'AI_EMPTY_RESPONSE', 'Il servizio AI non ha restituito una soluzione leggibile.');
      return;
    }
    const solution = JSON.parse(outputText);
    if (!validSolution(solution)) {
      sendError(response, 502, 'AI_INVALID_RESPONSE', 'La risposta del servizio AI non ha il formato atteso.');
      return;
    }
    sendJson(response, 200, { solution });
  } catch (error) {
    if (error.name === 'TimeoutError' || error.name === 'AbortError') {
      sendError(response, 504, 'AI_TIMEOUT', 'L’analisi sta impiegando troppo tempo. Riprova con una traccia più breve.');
      return;
    }
    console.error('[solver] AI request failed:', error.name || 'Error');
    sendError(response, 502, 'AI_REQUEST_FAILED', 'Connessione al servizio AI non riuscita.');
  }
}

const server = createServer(async (request, response) => {
  const url = new URL(request.url, `http://${host}:${port}`);
  if (url.pathname === '/api/health' && request.method === 'GET') {
    sendJson(response, 200, { aiReady: Boolean(process.env.OPENAI_API_KEY) });
    return;
  }
  if (url.pathname === '/api/solve') {
    await handleSolve(request, response);
    return;
  }
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    sendError(response, 405, 'METHOD_NOT_ALLOWED', 'Metodo non supportato.');
    return;
  }
  const file = files.get(url.pathname);
  if (!file) {
    response.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8', 'X-Content-Type-Options': 'nosniff' });
    response.end('Pagina non trovata');
    return;
  }
  try {
    const contents = await readFile(path.join(root, file[0]));
    response.writeHead(200, {
      'Content-Type': file[1],
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
      'X-Frame-Options': 'DENY'
    });
    response.end(request.method === 'HEAD' ? undefined : contents);
  } catch {
    response.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
    response.end('Errore nella lettura dei file del progetto');
  }
});

server.listen(port, host, () => {
  console.log(`Economia in pratica disponibile su http://${host}:${port}`);
  if (!process.env.OPENAI_API_KEY) console.log('Modalità locale: configura OPENAI_API_KEY in .env per attivare il risolutore AI.');
});
