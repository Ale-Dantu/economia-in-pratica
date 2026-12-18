# Economia in pratica

## Avviare il risolutore AI

Il sito funziona anche senza il servizio AI: restano disponibili gli esempi e alcune scritture comuni. Per interpretare tracce libere serve una chiave OpenAI API, che viene letta solo dal server e non va inserita nel codice della pagina.

1. Installa Node.js 20.6 o successivo.
2. Copia `.env.example` in `.env` e inserisci la tua chiave in `OPENAI_API_KEY`.
3. Da PowerShell, nella cartella del progetto, avvia `node --env-file=.env server.mjs`.
4. Apri `http://127.0.0.1:4173` nel browser.

L'uso dell'API è fatturato separatamente dall'abbonamento ChatGPT. Non condividere la chiave e non aggiungere `.env` a repository pubblici.
