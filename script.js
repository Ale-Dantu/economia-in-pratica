const makeEntry = (title, detail, rows) => ({ title, detail, rows });
const debit = (account, amount) => ({ account, side: 'Dare', amount });
const credit = (account, amount) => ({ account, side: 'Avere', amount });

const plans = {
  3: {
    kicker: 'VOLUME 3 · TERZO ANNO',
    title: 'Contabilità generale e gestione aziendale',
    description: 'Dalla gestione dell’impresa individuale alle scritture di assestamento e chiusura.',
    areas: [
      {
        title: 'Organizzazione e gestione aziendale',
        description: 'L’impresa come sistema sostenibile, funzioni aziendali, struttura organizzativa e forme giuridiche.',
        concepts: ['Impresa e ambiente', 'Funzioni aziendali', 'Organizzazione', 'Forme giuridiche']
      },
      {
        title: 'Sistema informativo e contabilità generale',
        description: 'Metodo della partita doppia, piano dei conti e rilevazioni delle operazioni di gestione: acquisti, vendite, regolamenti, banca e personale.',
        concepts: ['Partita doppia', 'Acquisti e vendite', 'Regolamenti', 'Banca e personale'],
        entries: [
          makeEntry('Conferimento iniziale in banca', 'L’imprenditore versa € 10.000 sul conto aziendale.', [debit('Banca c/c', 10000), credit('Capitale netto', 10000)]),
          makeEntry('Acquisto di merci a credito', 'Fattura di € 1.000 + IVA ordinaria 22%.', [debit('Merci c/acquisti', 1000), debit('IVA ns/credito', 220), credit('Debiti v/fornitori', 1220)]),
          makeEntry('Acquisto di un servizio a credito', 'Fattura per servizi di € 300 + IVA ordinaria 22%.', [debit('Costi per servizi', 300), debit('IVA ns/credito', 66), credit('Debiti v/fornitori', 366)]),
          makeEntry('Vendita di merci a credito', 'Fattura di € 1.500 + IVA ordinaria 22%.', [debit('Crediti v/clienti', 1830), credit('Merci c/vendite', 1500), credit('IVA ns/debito', 330)]),
          makeEntry('Vendita con incasso immediato', 'Corrispettivo d’esempio di € 500 + IVA ordinaria 22%, incassato in cassa.', [debit('Cassa', 610), credit('Merci c/vendite', 500), credit('IVA ns/debito', 110)]),
          makeEntry('Reso di merci al fornitore', 'Nota di credito per € 100 + IVA 22%.', [debit('Debiti v/fornitori', 122), credit('Resi su acquisti', 100), credit('IVA ns/credito', 22)]),
          makeEntry('Reso di merci dal cliente', 'Nota di credito per € 100 + IVA 22%.', [debit('Resi su vendite', 100), debit('IVA ns/debito', 22), credit('Crediti v/clienti', 122)]),
          makeEntry('Pagamento di un fornitore', 'Saldo di una fattura tramite banca: € 1.220.', [debit('Debiti v/fornitori', 1220), credit('Banca c/c', 1220)]),
          makeEntry('Incasso da un cliente', 'Incasso tramite banca: € 1.830.', [debit('Banca c/c', 1830), credit('Crediti v/clienti', 1830)]),
          makeEntry('Versamento di contanti in banca', 'Versamento dalla cassa al conto corrente: € 500.', [debit('Banca c/c', 500), credit('Cassa', 500)]),
          makeEntry('Rilevazione delle retribuzioni lorde', 'Scrittura semplificata delle retribuzioni lorde del periodo: € 1.200.', [debit('Salari e stipendi', 1200), credit('Dipendenti c/retribuzioni', 1200)]),
          makeEntry('Liquidazione IVA a debito', 'Dopo resi e servizi: IVA sulle vendite € 418 meno IVA sugli acquisti € 264.', [debit('IVA ns/debito', 418), credit('IVA ns/credito', 264), credit('Erario c/IVA', 154)]),
          makeEntry('Pagamento dell’IVA', 'Versamento all’Erario del debito IVA di € 154.', [debit('Erario c/IVA', 154), credit('Banca c/c', 154)])
        ]
      },
      {
        title: 'Immobilizzazioni e finanziamenti',
        description: 'Acquisizione, utilizzo e dismissione dei beni strumentali; finanziamenti propri e di terzi.',
        concepts: ['Acquisto dei beni strumentali', 'Ammortamento', 'Dismissione', 'Capitale e mutui'],
        entries: [
          makeEntry('Acquisto di un’attrezzatura a credito', 'Fattura di € 8.000 + IVA ordinaria 22%.', [debit('Attrezzature', 8000), debit('IVA ns/credito', 1760), credit('Debiti v/fornitori', 9760)]),
          makeEntry('Accensione di un mutuo', 'La banca accredita il finanziamento di € 15.000.', [debit('Banca c/c', 15000), credit('Mutui passivi', 15000)]),
          makeEntry('Ammortamento dell’attrezzatura', 'Quota annua d’ammortamento d’esempio: € 1.600.', [debit('Ammortamento attrezzature', 1600), credit('Fondo ammortamento attrezzature', 1600)]),
          makeEntry('Dismissione di un’attrezzatura', 'Costo storico € 10.000, fondo ammortamento € 8.000; vendita a € 1.500 + IVA 22%.', [debit('Banca c/c', 1830), debit('Fondo ammortamento attrezzature', 8000), debit('Minusvalenza da alienazione', 500), credit('Attrezzature', 10000), credit('IVA ns/debito', 330)])
        ]
      },
      {
        title: 'Assestamento e chiusura dei conti',
        description: 'Scritture di completamento, integrazione, rettifica e ammortamento; risultato economico e bilancio dell’impresa individuale.',
        concepts: ['Ratei e risconti', 'Rimanenze e fondi', 'Chiusura dei conti', 'Risultato e bilancio'],
        entries: [
          makeEntry('Rilevazione delle rimanenze finali', 'Valore delle merci in magazzino a fine esercizio: € 6.000.', [debit('Rimanenze finali di merci', 6000), credit('Variazione rimanenze merci', 6000)]),
          makeEntry('Rilevazione di un risconto attivo', 'Dei € 1.200 di premio annuale, € 900 sono di competenza futura.', [debit('Risconti attivi', 900), credit('Premi assicurativi', 900)]),
          makeEntry('Rilevazione di un rateo passivo', 'Interessi maturati e non ancora pagati: € 240.', [debit('Interessi passivi', 240), credit('Ratei passivi', 240)]),
          makeEntry('Accantonamento al fondo svalutazione crediti', 'Svalutazione presunta dei crediti: € 450.', [debit('Svalutazione crediti', 450), credit('Fondo svalutazione crediti', 450)]),
          makeEntry('Chiusura esemplificativa dei ricavi', 'Epilogo didattico dei ricavi di vendita: € 20.000.', [debit('Merci c/vendite', 20000), credit('Conto economico', 20000)]),
          makeEntry('Chiusura esemplificativa dei costi', 'Epilogo didattico dei costi: acquisti € 12.000 e servizi € 3.000.', [debit('Conto economico', 15000), credit('Merci c/acquisti', 12000), credit('Costi per servizi', 3000)]),
          makeEntry('Rilevazione dell’utile d’esercizio', 'Nel caso semplificato: ricavi € 20.000 meno costi € 15.000.', [debit('Conto economico', 5000), credit('Utile d’esercizio', 5000)])
        ]
      }
    ]
  },
  4: {
    kicker: 'VOLUME 4 · QUARTO ANNO',
    title: 'Società, bilanci e gestione finanziaria',
    description: 'Società commerciali, amministrazione del personale, bilancio d’esercizio e strumenti finanziari e di marketing.',
    areas: [
      {
        title: 'Società di persone e di capitali',
        description: 'Costituzione, riparto degli utili, copertura delle perdite, variazioni del capitale e prestiti obbligazionari nelle S.p.A.',
        concepts: ['Costituzione', 'Utili e perdite', 'Capitale sociale', 'Prestiti obbligazionari'],
        entries: [
          makeEntry('Sottoscrizione del capitale sociale', 'I soci sottoscrivono capitale per € 20.000.', [debit('Soci c/sottoscrizione', 20000), credit('Capitale sociale', 20000)]),
          makeEntry('Versamento del capitale sottoscritto', 'I soci versano € 20.000 sul conto corrente della società.', [debit('Banca c/c', 20000), credit('Soci c/sottoscrizione', 20000)]),
          makeEntry('Emissione di un prestito obbligazionario', 'La società colloca obbligazioni per € 10.000 alla pari.', [debit('Banca c/c', 10000), credit('Prestiti obbligazionari', 10000)]),
          makeEntry('Riparto dell’utile ai soci', 'Esempio didattico: utile € 10.000 assegnato a riserva straordinaria e dividendi.', [debit('Utile d’esercizio', 10000), credit('Riserva straordinaria', 2000), credit('Soci c/dividendi', 8000)]),
          makeEntry('Copertura di una perdita con riserva', 'La riserva straordinaria copre una perdita di € 5.000.', [debit('Riserva straordinaria', 5000), credit('Perdita d’esercizio', 5000)]),
          makeEntry('Aumento di capitale sottoscritto', 'Nuovo capitale sottoscritto dai soci: € 12.000.', [debit('Soci c/sottoscrizione', 12000), credit('Capitale sociale', 12000)])
        ]
      },
      {
        title: 'Gestione delle risorse umane',
        description: 'Amministrazione del personale, retribuzioni, contributi previdenziali e assicurativi, TFR e relative scritture.',
        concepts: ['Retribuzioni', 'Contributi', 'Ritenute', 'TFR'],
        entries: [
          makeEntry('Rilevazione delle retribuzioni lorde', 'Retribuzioni lorde del periodo: € 2.400.', [debit('Salari e stipendi', 2400), credit('Dipendenti c/retribuzioni', 2400)]),
          makeEntry('Contributi sociali a carico azienda', 'Oneri sociali del periodo: € 650.', [debit('Oneri sociali', 650), credit('INPS c/competenze', 650)]),
          makeEntry('Pagamento delle retribuzioni nette', 'Lordo € 2.400; trattenute INPS € 220 e fiscali € 360.', [debit('Dipendenti c/retribuzioni', 2400), credit('INPS c/competenze', 220), credit('Erario c/ritenute', 360), credit('Banca c/c', 1820)]),
          makeEntry('Versamento dei contributi INPS', 'Contributi azienda € 650 e dipendenti € 220.', [debit('INPS c/competenze', 870), credit('Banca c/c', 870)]),
          makeEntry('Versamento delle ritenute fiscali', 'Pagamento delle ritenute operate ai dipendenti: € 360.', [debit('Erario c/ritenute', 360), credit('Banca c/c', 360)]),
          makeEntry('Accantonamento al fondo TFR', 'Quota di trattamento di fine rapporto maturata: € 1.300.', [debit('Accantonamento TFR', 1300), credit('Fondo TFR', 1300)])
        ]
      },
      {
        title: 'Bilancio d’esercizio delle società',
        description: 'Normativa civilistica, principi contabili, Stato Patrimoniale, Conto Economico, Nota Integrativa, Relazione sulla gestione e rendicontazione di sostenibilità.',
        concepts: ['Norme e principi contabili', 'Stato Patrimoniale', 'Conto Economico', 'Nota integrativa e sostenibilità']
      },
      {
        title: 'Gestione finanziaria e marketing',
        description: 'Fabbisogno finanziario, fonti di finanziamento, mercati finanziari e marketing operativo e strategico.',
        concepts: ['Fabbisogno finanziario', 'Fonti e mercati', 'Marketing strategico', 'Marketing operativo'],
        entries: [
          makeEntry('Accensione di un finanziamento bancario', 'La banca accredita un finanziamento di € 15.000.', [debit('Banca c/c', 15000), credit('Mutui passivi', 15000)]),
          makeEntry('Pagamento degli interessi sul mutuo', 'Interessi periodici addebitati sul conto: € 450.', [debit('Interessi passivi', 450), credit('Banca c/c', 450)]),
          makeEntry('Fattura per una campagna pubblicitaria', 'Servizi pubblicitari € 1.000 + IVA ordinaria 22%.', [debit('Spese pubblicitarie', 1000), debit('IVA ns/credito', 220), credit('Debiti v/fornitori', 1220)])
        ]
      }
    ]
  },
  5: {
    kicker: 'VOLUME 5 · QUINTO ANNO',
    title: 'Analisi di bilancio, fisco e controllo',
    description: 'Interpretazione dei dati aziendali, fiscalità, controllo dei costi e pianificazione in vista dell’Esame di Stato.',
    areas: [
      {
        title: 'Analisi di bilancio',
        description: 'Riclassificazione dello Stato Patrimoniale e del Conto Economico; indici di redditività, liquidità e solidità; analisi per flussi e Rendiconto Finanziario.',
        concepts: ['Riclassificazione', 'Indici di bilancio', 'Redditività e liquidità', 'Rendiconto finanziario']
      },
      {
        title: 'Fiscalità d’impresa',
        description: 'Reddito fiscale e variazioni rispetto al reddito civilistico, IRES, IRAP, determinazione delle imposte e dichiarazioni fiscali.',
        concepts: ['Reddito civilistico e fiscale', 'Variazioni fiscali', 'IRES e IRAP', 'Imposte e dichiarazioni'],
        entries: [
          makeEntry('Rilevazione delle imposte IRES e IRAP', 'Importi ipotetici già determinati nell’esercizio: IRES € 5.000 e IRAP € 1.500.', [debit('Imposte IRES', 5000), debit('IRAP', 1500), credit('Debiti tributari', 6500)]),
          makeEntry('Pagamento delle imposte', 'Versamento tramite banca di imposte dovute per € 6.500.', [debit('Debiti tributari', 6500), credit('Banca c/c', 6500)])
        ]
      },
      {
        title: 'Contabilità gestionale e controllo dei costi',
        description: 'Classificazione dei costi, Direct Costing, Full Costing, Break-Even Analysis e decisioni aziendali di breve periodo.',
        concepts: ['Costi fissi e variabili', 'Direct Costing', 'Full Costing', 'Punto di pareggio e decisioni']
      },
      {
        title: 'Pianificazione, programmazione e controllo',
        description: 'Strategie e analisi SWOT, business plan, budget economico, finanziario e degli investimenti, analisi degli scostamenti.',
        concepts: ['Strategia e SWOT', 'Business plan', 'Budget', 'Scostamenti e controllo']
      }
    ]
  }
};

const tabs = [...document.querySelectorAll('.year-tab')];
const panel = document.querySelector('#year-panel');
const entryList = document.querySelector('#entry-list');
const searchInput = document.querySelector('#entry-search');
const countLabel = document.querySelector('#entry-count');
const pianoLink = document.querySelector('.top-cta');
const planSection = document.querySelector('#piano-conti');
const solverSection = document.querySelector('#risolutore');
const mainNavLinks = [...document.querySelectorAll('.main-nav .nav-link')];
let activeYear = 3;

const euro = new Intl.NumberFormat('it-IT', { style: 'currency', currency: 'EUR', minimumFractionDigits: 2 });

const solverForm = document.querySelector('#exercise-solver');
const exerciseText = document.querySelector('#exercise-text');
const solverResult = document.querySelector('#solver-result');
const solverEmpty = document.querySelector('#solver-empty');
const solverMode = document.querySelector('#solver-mode');
const solverSubmit = document.querySelector('.solver-submit');
let aiReady = false;
let aiUnavailableMessage = 'Per risolvere testi liberi serve avviare il server AI.';

function normalizeText(value) {
  return value.toLocaleLowerCase('it-IT').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

function roundMoney(value) {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

function readItalianAmount(value) {
  const compact = value.replace(/[\s€]/g, '');
  if (compact.includes(',')) return Number(compact.replace(/\./g, '').replace(',', '.'));
  return Number(compact.replace(/\.(?=\d{3}(?:$|\.))/g, ''));
}

function describeExpenseAccount(text) {
  if (/impiant/.test(text)) return 'Impianti';
  if (/automezz|veicol|autovettur/.test(text)) return 'Automezzi';
  if (/arred/.test(text)) return 'Mobili e arredi';
  if (/computer|elaborator/.test(text)) return 'Macchine d’ufficio';
  if (/macchin/.test(text)) return 'Macchinari';
  if (/attrezz/.test(text)) return 'Attrezzature';
  return null;
}

function buildExerciseSolution(rawText) {
  const text = normalizeText(rawText);
  const amountPattern = /(?:\d{1,3}(?:[.\s]\d{3})+|\d+)(?:,\d{1,2})?/g;
  const amounts = [...rawText.matchAll(amountPattern)]
    .filter((match) => {
      const before = rawText.slice(0, match.index).trimEnd();
      const after = rawText.slice(match.index + match[0].length);
      const isYear = /^(?:19|20)\d{2}$/.test(match[0]);
      const hasCurrencyUnit = /€\s*$/.test(before) || /^\s*(?:€|euro)\b/i.test(after);
      return !/^\s*(?:%|per\s+cento\b)/i.test(after) && !/\/\s*$/.test(before) && !/^\s*\//.test(after) && !(isYear && !hasCurrencyUnit);
    })
    .map((match) => ({ index: match.index, value: readItalianAmount(match[0]) }));

  if (!amounts.length || !Number.isFinite(amounts[0].value) || amounts[0].value <= 0) {
    return { error: 'Non trovo un importo valido. Aggiungi un valore, per esempio “1.000 euro”.' };
  }

  const vatAmountMatch = rawText.match(/\biva\b(?:\s+(?:pari\s+a|di|per))?\s*(?:€\s*)?(\d{1,3}(?:[.\s]\d{3})+|\d+)(?:,\d{1,2})?(?!\s*%)/i);
  let baseAmount = amounts[0].value;
  let explicitVatAmount = null;
  if (amounts.length > 1) {
    if (amounts.length === 2 && vatAmountMatch) {
      const vatIndex = rawText.indexOf(vatAmountMatch[1]);
      const vatValue = readItalianAmount(vatAmountMatch[1]);
      const base = amounts.find((item) => item.index < vatIndex);
      if (base && vatValue >= 0 && vatValue <= base.value) {
        baseAmount = base.value;
        explicitVatAmount = vatValue;
      } else {
        return { error: 'La traccia contiene più importi e non riesco a distinguerli con sicurezza. Indica l’imponibile e l’IVA in modo esplicito, oppure descrivi una sola operazione.' };
      }
    } else {
      return { error: 'La traccia contiene più importi. Per ora risolvo una sola operazione alla volta: specifica quale importo usare o invia le operazioni separatamente.' };
    }
  }

  const vatMentioned = /\biva\b/.test(text);
  const vatRateMatch = rawText.match(/\biva\b[^%\n]{0,28}?(\d{1,2}(?:[,.]\d+)?)\s*(?:%|per\s+cento\b)/i);
  let vatRate = vatMentioned ? (vatRateMatch ? Number(vatRateMatch[1].replace(',', '.')) : 22) : 0;
  const vatIncluded = /iva\s*(?:compresa|compreso|inclusa|incluso)|comprensiv\w*\s+di\s+iva/.test(text);
  let vat = explicitVatAmount ?? 0;
  let taxable = baseAmount;
  let gross = baseAmount;

  if (explicitVatAmount !== null) {
    if (vatIncluded) {
      gross = baseAmount;
      taxable = roundMoney(gross - vat);
    }
    if (taxable <= 0) return { error: 'L’importo IVA non può essere uguale o superiore al totale della fattura.' };
    if (!vatRateMatch && taxable > 0) vatRate = roundMoney(vat / taxable * 100);
    if (vatRateMatch && Math.abs(roundMoney(taxable * vatRate / 100) - explicitVatAmount) > 0.02) {
      return { error: 'L’aliquota indicata e l’importo IVA non coincidono. Controlla i valori nella traccia.' };
    }
    if (!vatIncluded) gross = roundMoney(taxable + vat);
  } else if (vatRate > 0 && vatIncluded) {
    taxable = roundMoney(baseAmount / (1 + vatRate / 100));
    vat = roundMoney(baseAmount - taxable);
    gross = baseAmount;
  } else if (vatRate > 0) {
    vat = roundMoney(taxable * vatRate / 100);
    gross = roundMoney(taxable + vat);
  }

  const purchase = /\b(acquist\w*|compr\w*)/.test(text);
  const sale = /\b(vend\w*|ced\w*|cessione)\b/.test(text);
  const supplierPayment = !purchase && /\b(pagat\w*|pagament\w*|sald\w*|liquidat\w*)/.test(text) && /fornitor|fattur|debit/.test(text);
  const customerReceipt = !sale && /\b(incass\w*|riscoss\w*)/.test(text) && /client|credit|credito/.test(text);
  const depreciation = /\bammort\w*/.test(text);
  const payroll = /\b(retribuz\w*|stipend\w*|salari\w*)/.test(text);
  const financing = /\b(mutuo\w*|finanziament\w*)/.test(text);
  const contribution = /\b(confer\w*|apport\w*)/.test(text) || (/\bversament\w*/.test(text) && /socio|titolare|imprenditor|capitale/.test(text));

  const candidates = [
    purchase && 'purchase', sale && 'sale', supplierPayment && 'supplier-payment',
    customerReceipt && 'customer-receipt', depreciation && 'depreciation',
    payroll && 'payroll', financing && 'financing', contribution && 'contribution'
  ].filter(Boolean);

  if (candidates.length !== 1) {
    return { error: candidates.length > 1
      ? 'Ho individuato più operazioni nella stessa traccia. Separale in esercizi distinti così posso costruire ogni scrittura senza confondere i passaggi.'
      : 'Non riconosco ancora il tipo di operazione. Prova con un acquisto, una vendita, il pagamento di un fornitore, l’incasso di un cliente, un mutuo, un conferimento o un ammortamento.' };
  }

  const kind = candidates[0];
  if (kind === 'sale' && /attrezz|impiant|automezz|bene strumental|macchin/.test(text)) {
    return { error: 'La vendita di un bene strumentale richiede anche il costo storico e il fondo ammortamento. Aggiungi questi dati: la scrittura non si ricava dal solo prezzo di vendita.' };
  }
  if ((kind === 'purchase' || kind === 'sale') && /assicuraz|esente|non imponibil|reverse charge|intracomunitar|esportaz/.test(text)) {
    return { error: 'La traccia sembra riguardare un’operazione con un trattamento IVA particolare. Indica aliquota e regime IVA, oppure usa una scrittura ordinaria.' };
  }
  if (vat > 0 && !['purchase', 'sale', 'supplier-payment', 'customer-receipt'].includes(kind)) {
    return { error: 'L’IVA non si applica direttamente a questa scrittura. Rimuovi il riferimento all’IVA o separa la fattura dall’operazione descritta.' };
  }
  if (kind === 'payroll' && /netto|contribut|ritenut|tfr|irpef|inps|inail/.test(text)) {
    return { error: 'Questa traccia include contributi, ritenute o TFR. Per evitare una scrittura incompleta, per ora il risolutore gestisce solo la rilevazione semplificata delle retribuzioni lorde.' };
  }
  if (kind === 'financing' && /interess|rata|rimbor|estin/.test(text)) {
    return { error: 'Sono presenti interessi o rimborsi del finanziamento. La traccia va separata tra erogazione del mutuo e pagamento della rata.' };
  }

  const cash = /contant|in cassa|cassa/.test(text);
  const bank = /bonific|banca|conto corrente|\bc\/c\b/.test(text);
  const settlementAccount = cash ? 'Cassa' : bank ? 'Banca c/c' : null;
  let rows = [];
  let title = '';
  let explanation = [];
  let note = '';

  if (kind === 'purchase') {
    const assetAccount = describeExpenseAccount(text);
    const service = /serviz|consulenz|trasport|pubblicit|assicuraz/.test(text);
    const costAccount = assetAccount || (service ? 'Costi per servizi' : 'Merci c/acquisti');
    const counterAccount = settlementAccount || 'Debiti v/fornitori';
    title = assetAccount ? 'Acquisto di un bene strumentale' : service ? 'Acquisto di un servizio' : 'Acquisto di merci';
    rows = [debit(costAccount, taxable)];
    if (vat > 0) rows.push(debit('IVA ns/credito', vat));
    rows.push(credit(counterAccount, gross));
    explanation = [
      `${costAccount} aumenta in Dare${assetAccount ? ' perché entra un bene strumentale' : ' come costo di acquisto'}.`,
      ...(vat > 0 ? ['L’IVA sugli acquisti è un credito verso l’Erario e va in Dare.'] : []),
      `${counterAccount} va in Avere per il totale da pagare o già pagato.`
    ];
    note = settlementAccount ? `La traccia indica il pagamento tramite ${settlementAccount === 'Cassa' ? 'cassa' : 'banca'}.` : 'Non è indicato un pagamento immediato: ho considerato l’acquisto a credito verso il fornitore.';
  } else if (kind === 'sale') {
    const service = /serviz|consulenz|trasport/.test(text);
    const revenueAccount = service ? 'Ricavi per servizi' : 'Merci c/vendite';
    const collectionAccount = settlementAccount || 'Crediti v/clienti';
    title = service ? 'Vendita di un servizio' : 'Vendita di merci';
    rows = [debit(collectionAccount, gross), credit(revenueAccount, taxable)];
    if (vat > 0) rows.push(credit('IVA ns/debito', vat));
    explanation = [
      `${collectionAccount} va in Dare per il totale incassato o ancora da riscuotere.`,
      `${revenueAccount} aumenta in Avere per l’imponibile.`,
      ...(vat > 0 ? ['L’IVA sulle vendite è un debito verso l’Erario e va in Avere.'] : [])
    ];
    note = settlementAccount ? `La traccia indica l’incasso tramite ${settlementAccount === 'Cassa' ? 'cassa' : 'banca'}.` : 'Non è indicato un incasso immediato: ho considerato la vendita a credito verso il cliente.';
  } else if (kind === 'supplier-payment') {
    const paymentAccount = settlementAccount || 'Banca c/c';
    title = 'Pagamento di un fornitore';
    rows = [debit('Debiti v/fornitori', gross), credit(paymentAccount, gross)];
    explanation = ['Il debito verso il fornitore diminuisce in Dare.', `${paymentAccount} diminuisce in Avere per l’importo pagato.`];
    note = settlementAccount ? `La traccia specifica il pagamento tramite ${settlementAccount === 'Cassa' ? 'cassa' : 'banca'}.` : 'Non è indicato il mezzo di pagamento: ho assunto un pagamento tramite banca.';
  } else if (kind === 'customer-receipt') {
    const receiptAccount = settlementAccount || 'Banca c/c';
    title = 'Incasso da un cliente';
    rows = [debit(receiptAccount, gross), credit('Crediti v/clienti', gross)];
    explanation = [`${receiptAccount} aumenta in Dare per l’incasso.`, 'Il credito verso il cliente si chiude in Avere.'];
    note = settlementAccount ? `La traccia specifica l’incasso tramite ${settlementAccount === 'Cassa' ? 'cassa' : 'banca'}.` : 'Non è indicato il mezzo d’incasso: ho assunto un accredito in banca.';
  } else if (kind === 'financing') {
    const received = /ricev|accredit|erogat|acces|accension|concess|ottenut/.test(text);
    if (!received) note = 'Ho interpretato l’importo come un finanziamento appena ricevuto; verifica che la traccia descriva l’erogazione.';
    const cashAccount = settlementAccount || 'Banca c/c';
    const debtAccount = /mutuo/.test(text) ? 'Mutui passivi' : 'Debiti per finanziamenti';
    title = 'Erogazione di un finanziamento';
    rows = [debit(cashAccount, baseAmount), credit(debtAccount, baseAmount)];
    explanation = [`${cashAccount} aumenta in Dare perché l’impresa riceve denaro.`, `${debtAccount} aumenta in Avere per il debito verso il finanziatore.`];
    if (!received) note += ' Se invece la traccia riguarda una rata o un rimborso, inserisci anche quella frase.';
  } else if (kind === 'contribution') {
    const cashAccount = settlementAccount || 'Banca c/c';
    const equityAccount = /societ|socio|srl|s\.p\.a\.|capitale sociale/.test(text) ? 'Capitale sociale' : 'Capitale netto';
    title = 'Conferimento di capitale';
    rows = [debit(cashAccount, baseAmount), credit(equityAccount, baseAmount)];
    explanation = [`${cashAccount} aumenta in Dare per il denaro conferito.`, `${equityAccount} aumenta in Avere per l’apporto del titolare o dei soci.`];
    note = settlementAccount ? `Il conferimento è registrato in ${settlementAccount === 'Cassa' ? 'cassa' : 'banca'}.` : 'Non è indicato dove viene versato il conferimento: ho assunto un accredito in banca.';
  } else if (kind === 'payroll') {
    if (/netto/.test(text)) return { error: 'È indicato un importo netto. Per la scrittura completa servono anche retribuzione lorda, ritenute e contributi.' };
    title = 'Rilevazione semplificata delle retribuzioni';
    rows = [debit('Salari e stipendi', baseAmount), credit('Dipendenti c/retribuzioni', baseAmount)];
    explanation = ['Il costo lordo del personale aumenta in Dare.', 'Il debito verso i dipendenti aumenta in Avere per lo stesso importo.'];
    note = 'Scrittura didattica semplificata: non include contributi, ritenute o pagamento del netto.';
  } else {
    const asset = describeExpenseAccount(text) || 'attrezzature';
    const assetLabel = asset.toLocaleLowerCase('it-IT');
    const expenseLabel = asset === 'Automezzi' ? 'automezzi' : asset === 'Impianti' ? 'impianti' : asset === 'Mobili e arredi' ? 'mobili e arredi' : asset === 'Macchine d’ufficio' ? 'macchine d’ufficio' : assetLabel;
    title = 'Rilevazione della quota di ammortamento';
    rows = [debit(`Ammortamento ${expenseLabel}`, baseAmount), credit(`Fondo ammortamento ${expenseLabel}`, baseAmount)];
    explanation = ['La quota di ammortamento è un costo d’esercizio e va in Dare.', 'Il fondo ammortamento aumenta in Avere e rettifica il valore del bene.'];
    note = 'La traccia deve indicare la quota dell’esercizio, non il costo storico del bene.';
  }

  const taxNote = vat > 0
    ? (vatIncluded ? `Importo IVA inclusa: scorporo al ${vatRate}% per ricavare imponibile e IVA.` : explicitVatAmount !== null && !vatRateMatch ? `IVA esplicitata nella traccia: aliquota ricavata pari al ${vatRate}%.` : `IVA calcolata al ${vatRate}% sull’imponibile.`)
    : 'La traccia non menziona l’IVA: ho registrato solo gli importi indicati.';
  note = [note, taxNote].filter(Boolean).join(' ');
  const totalDare = roundMoney(rows.filter((row) => row.side === 'Dare').reduce((sum, row) => sum + row.amount, 0));
  const totalAvere = roundMoney(rows.filter((row) => row.side === 'Avere').reduce((sum, row) => sum + row.amount, 0));
  return {
    title,
    rows,
    explanation,
    note,
    taxable,
    vat,
    gross,
    vatRate,
    vatIncluded,
    balanced: Math.abs(totalDare - totalAvere) < 0.005,
    totalDare,
    totalAvere
  };
}

function addSolverText(parent, tag, className, value) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  element.textContent = value;
  parent.append(element);
  return element;
}

async function requestAiSolution(text) {
  let response;
  try {
    response = await fetch('/api/solve', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text })
    });
  } catch {
    const error = new Error('Il server del risolutore non è raggiungibile.');
    error.code = 'AI_SERVER_UNAVAILABLE';
    throw error;
  }
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error(payload.message || 'Il risolutore AI non è disponibile.');
    error.code = payload.code || 'AI_REQUEST_FAILED';
    throw error;
  }
  return payload.solution;
}

async function checkAiAvailability() {
  try {
    const response = await fetch('/api/health');
    const status = await response.json();
    aiReady = response.ok && status.aiReady === true;
    aiUnavailableMessage = response.ok
      ? 'Il server è avviato ma non trova OPENAI_API_KEY nel file .env.'
      : 'Il server AI non è pronto: avvialo e controlla la configurazione.';
    solverMode.textContent = aiReady ? 'Risolutore AI pronto' : 'AI non attiva · esempi locali';
  } catch {
    aiReady = false;
    aiUnavailableMessage = 'Per interpretare testi liberi avvia il server locale e configura la chiave API.';
    solverMode.textContent = 'AI non collegata · esempi locali';
  }
}

function renderLocalFallback(text, message) {
  const localSolution = buildExerciseSolution(text);
  if (localSolution.error) {
    renderSolverResult({ error: `${message} ${localSolution.error}` });
  } else {
    localSolution.localFallback = true;
    localSolution.note = `${localSolution.note} ${message} Questo svolgimento usa solo le regole locali per le operazioni comuni.`;
    renderSolverResult(localSolution);
  }
  solverMode.textContent = 'Modalità locale · AI non collegata';
}

function renderAiSolverResult(solution) {
  solverResult.replaceChildren();
  solverEmpty.hidden = true;
  solverResult.hidden = false;

  if (solution.status !== 'solved') {
    const message = document.createElement('div');
    message.className = 'solver-error';
    message.setAttribute('role', 'status');
    addSolverText(message, 'span', 'solver-error-icon', '↗');
    addSolverText(message, 'b', '', solution.status === 'need_info' ? 'Mi servono altri dati' : 'Traccia non riconosciuta come esercizio contabile');
    addSolverText(message, 'p', '', solution.interpretation);
    (solution.questions || []).forEach((question) => addSolverText(message, 'p', 'solver-question', question));
    solverResult.append(message);
    return;
  }

  const header = document.createElement('div');
  header.className = 'solver-result-header ai-result-header';
  addSolverText(header, 'span', 'solver-result-kicker', 'SVOLGIMENTO AI · CONTROLLA I DATI');
  addSolverText(header, 'h3', '', solution.title);
  solverResult.append(header);
  if (solution.interpretation) addSolverText(solverResult, 'p', 'ai-interpretation', solution.interpretation);
  if (solution.answer) {
    const answer = document.createElement('div');
    answer.className = 'ai-answer';
    addSolverText(answer, 'span', 'solver-result-kicker', solution.entries.length ? 'RISULTATO' : 'RISPOSTA');
    addSolverText(answer, 'p', '', solution.answer);
    solverResult.append(answer);
  }
  if (!solution.entries.length) addSolverText(solverResult, 'p', 'ai-no-entry', 'La traccia non richiede una registrazione contabile in partita doppia.');

  if (solution.calculations?.length) {
    const calculations = document.createElement('div');
    calculations.className = 'solver-calculations';
    solution.calculations.forEach((calculation) => {
      const item = document.createElement('div');
      item.className = 'solver-calculation';
      addSolverText(item, 'span', '', calculation.label);
      addSolverText(item, 'b', '', Number.isFinite(calculation.amount) ? euro.format(calculation.amount) : calculation.amount);
      if (calculation.formula) addSolverText(item, 'small', '', calculation.formula);
      calculations.append(item);
    });
    solverResult.append(calculations);
  }

  (solution.entries || []).forEach((entry, index) => {
    const section = document.createElement('section');
    section.className = 'ai-journal-entry';
    const entryHeader = document.createElement('div');
    entryHeader.className = 'ai-journal-heading';
    const headingCopy = document.createElement('div');
    addSolverText(headingCopy, 'span', 'ai-entry-index', `SCRITTURA ${String(index + 1).padStart(2, '0')}`);
    addSolverText(headingCopy, 'h4', '', entry.title);
    if (entry.description) addSolverText(headingCopy, 'p', '', entry.description);
    const totalDare = roundMoney(entry.rows.filter((row) => row.side === 'Dare').reduce((sum, row) => sum + row.amount, 0));
    const totalAvere = roundMoney(entry.rows.filter((row) => row.side === 'Avere').reduce((sum, row) => sum + row.amount, 0));
    const balanced = Math.abs(totalDare - totalAvere) < 0.005;
    addSolverText(entryHeader, 'span', `solver-balance ${balanced ? 'is-balanced' : 'is-unbalanced'}`, balanced ? '✓ Quadrata' : '! Da verificare');
    entryHeader.prepend(headingCopy);
    section.append(entryHeader);

    const tableWrap = document.createElement('div');
    tableWrap.className = 'journal-table-wrap solver-table-wrap';
    const table = document.createElement('table');
    table.className = 'journal-table solver-table';
    table.innerHTML = '<thead><tr><th>Conto</th><th>Dare</th><th>Avere</th></tr></thead>';
    const body = document.createElement('tbody');
    entry.rows.forEach((row) => {
      const tr = document.createElement('tr');
      const account = document.createElement('td');
      account.textContent = row.account;
      const dare = document.createElement('td');
      dare.className = `money ${row.side === 'Dare' ? 'has-value dare-value' : ''}`;
      dare.textContent = row.side === 'Dare' ? euro.format(row.amount) : '—';
      const avere = document.createElement('td');
      avere.className = `money ${row.side === 'Avere' ? 'has-value avere-value' : ''}`;
      avere.textContent = row.side === 'Avere' ? euro.format(row.amount) : '—';
      tr.append(account, dare, avere);
      body.append(tr);
    });
    table.append(body);
    const footer = document.createElement('tfoot');
    const totals = document.createElement('tr');
    [
      ['Totale', ''],
      [euro.format(totalDare), 'money'],
      [euro.format(totalAvere), 'money']
    ].forEach(([value, className]) => {
      const cell = document.createElement('td');
      cell.className = className;
      cell.textContent = value;
      totals.append(cell);
    });
    footer.append(totals);
    table.append(footer);
    tableWrap.append(table);
    section.append(tableWrap);
    solverResult.append(section);
  });

  if (solution.explanation?.length || solution.assumptions?.length) {
    const explanation = document.createElement('div');
    explanation.className = 'solver-explanation';
    addSolverText(explanation, 'span', 'solver-result-kicker', 'SPIEGAZIONE E IPOTESI');
    (solution.explanation || []).forEach((step, index) => addSolverText(explanation, 'p', '', `${index + 1}. ${step}`));
    (solution.assumptions || []).forEach((assumption) => addSolverText(explanation, 'p', 'solver-assumption', assumption));
    solverResult.append(explanation);
  }
}

function renderSolverResult(solution) {
  solverResult.replaceChildren();
  solverEmpty.hidden = true;
  solverResult.hidden = false;

  if (solution.error) {
    const error = document.createElement('div');
    error.className = 'solver-error';
    error.setAttribute('role', 'status');
    addSolverText(error, 'span', 'solver-error-icon', '↗');
    addSolverText(error, 'b', '', 'Mi serve un dettaglio in più');
    addSolverText(error, 'p', '', solution.error);
    solverResult.append(error);
    return;
  }

  const header = document.createElement('div');
  header.className = 'solver-result-header';
  addSolverText(header, 'span', 'solver-result-kicker', solution.localFallback ? 'MODALITÀ LOCALE · CASO RICONOSCIUTO' : 'SCRITTURA PROPOSTA');
  addSolverText(header, 'h3', '', solution.title);
  const badge = addSolverText(header, 'span', `solver-balance ${solution.balanced ? 'is-balanced' : 'is-unbalanced'}`, solution.balanced ? '✓ Quadrata' : '! Da controllare');
  badge.setAttribute('aria-label', solution.balanced ? 'Scrittura in quadratura' : 'Scrittura non quadrata');
  solverResult.append(header);

  if (solution.vat > 0) {
    const calculations = document.createElement('div');
    calculations.className = 'solver-calculations';
    const values = [
      ['Imponibile', solution.taxable],
      [`IVA${solution.vatRate ? ` · ${solution.vatRate}%` : ''}`, solution.vat],
      ['Totale', solution.gross]
    ];
    values.forEach(([label, amount]) => {
      const item = document.createElement('div');
      item.className = 'solver-calculation';
      addSolverText(item, 'span', '', label);
      addSolverText(item, 'b', '', euro.format(amount));
      calculations.append(item);
    });
    solverResult.append(calculations);
  }

  const tableWrap = document.createElement('div');
  tableWrap.className = 'journal-table-wrap solver-table-wrap';
  const table = document.createElement('table');
  table.className = 'journal-table solver-table';
  table.innerHTML = '<thead><tr><th>Conto</th><th>Dare</th><th>Avere</th></tr></thead>';
  const body = document.createElement('tbody');
  solution.rows.forEach((row) => {
    const tr = document.createElement('tr');
    const account = document.createElement('td');
    account.textContent = row.account;
    const dare = document.createElement('td');
    dare.className = `money ${row.side === 'Dare' ? 'has-value dare-value' : ''}`;
    dare.textContent = row.side === 'Dare' ? euro.format(row.amount) : '—';
    const avere = document.createElement('td');
    avere.className = `money ${row.side === 'Avere' ? 'has-value avere-value' : ''}`;
    avere.textContent = row.side === 'Avere' ? euro.format(row.amount) : '—';
    tr.append(account, dare, avere);
    body.append(tr);
  });
  table.append(body);
  const footer = document.createElement('tfoot');
  const totals = document.createElement('tr');
  const totalLabel = document.createElement('td');
  totalLabel.textContent = 'Totale';
  const totalDare = document.createElement('td');
  totalDare.className = 'money';
  totalDare.textContent = euro.format(solution.totalDare);
  const totalAvere = document.createElement('td');
  totalAvere.className = 'money';
  totalAvere.textContent = euro.format(solution.totalAvere);
  totals.append(totalLabel, totalDare, totalAvere);
  footer.append(totals);
  table.append(footer);
  tableWrap.append(table);
  solverResult.append(tableWrap);

  const explanation = document.createElement('div');
  explanation.className = 'solver-explanation';
  addSolverText(explanation, 'span', 'solver-result-kicker', 'COME SI LEGGE');
  solution.explanation.forEach((step, index) => {
    const item = document.createElement('p');
    const number = document.createElement('b');
    number.textContent = `${index + 1}. `;
    item.append(number, document.createTextNode(step));
    explanation.append(item);
  });
  const note = addSolverText(explanation, 'p', 'solver-assumption', solution.note);
  if (solution.vatRate === 22 && /IVA calcolata|scorporo/.test(solution.note)) {
    const source = document.createElement('a');
    source.href = 'https://agenziaentrate.gov.it/portale/web/english/general-vat-rules-and-rates';
    source.target = '_blank';
    source.rel = 'noopener noreferrer';
    source.textContent = 'Aliquote IVA · Agenzia delle Entrate';
    note.append(' ', source);
  }
  solverResult.append(explanation);
}

solverForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  const text = exerciseText.value.trim();
  const submitLabel = document.querySelector('#solver-submit-label');
  solverSubmit.disabled = true;
  submitLabel.textContent = 'Analisi in corso…';
  if (!aiReady) {
    renderLocalFallback(text, aiUnavailableMessage);
    solverSubmit.disabled = false;
    submitLabel.textContent = 'Risolvi esercizio';
    return;
  }
  solverMode.textContent = 'Sto analizzando la traccia con l’AI';
  try {
    renderAiSolverResult(await requestAiSolution(text));
    solverMode.textContent = 'Analisi AI completata';
  } catch (error) {
    const connectionMessage = error.code === 'AI_KEY_MISSING'
      ? 'Il collegamento AI non è attivo: manca la chiave API sul server.'
      : error.code === 'AI_AUTH_FAILED'
        ? 'La chiave API configurata sul server non è valida.'
        : error.code === 'AI_QUOTA_OR_LIMIT'
          ? 'Il servizio AI non ha crediti disponibili o ha raggiunto un limite.'
          : 'Il server AI non è raggiungibile in questo momento.';
    aiReady = false;
    aiUnavailableMessage = connectionMessage;
    renderLocalFallback(text, connectionMessage);
  } finally {
    solverSubmit.disabled = false;
    submitLabel.textContent = 'Risolvi esercizio';
  }
});

document.querySelectorAll('[data-example]').forEach((button) => {
  button.addEventListener('click', () => {
    exerciseText.value = button.dataset.example;
    exerciseText.focus();
    solverEmpty.hidden = false;
    solverResult.hidden = true;
    solverResult.replaceChildren();
  });
});
checkAiAvailability();

function renderEntries() {
  const plan = plans[activeYear];
  const query = searchInput.value.trim().toLocaleLowerCase('it-IT');
  let visibleCount = 0;
  const areas = plan.areas.map((area, areaIndex) => {
    const areaText = `${area.title} ${area.description} ${(area.concepts || []).join(' ')}`.toLocaleLowerCase('it-IT');
    const matchingEntries = (area.entries || []).filter((item) => `${item.title} ${item.detail} ${item.rows.map((row) => row.account).join(' ')}`.toLocaleLowerCase('it-IT').includes(query));
    const areaMatches = query && areaText.includes(query);
    if (query && !areaMatches && !matchingEntries.length) return '';
    const entriesToShow = areaMatches && query ? (area.entries || []) : matchingEntries;
    visibleCount += entriesToShow.length;
    const entriesMarkup = entriesToShow.length
        ? `<div class="topic-entry-grid">${entriesToShow.map((item) => {
          const index = area.entries.indexOf(item) + 1;
          const explanationId = `exercise-${activeYear}-${areaIndex}-${index}`;
          const totalDare = item.rows.filter((row) => row.side === 'Dare').reduce((sum, row) => sum + row.amount, 0);
          const totalAvere = item.rows.filter((row) => row.side === 'Avere').reduce((sum, row) => sum + row.amount, 0);
          const balanced = Math.abs(totalDare - totalAvere) < 0.005;
          const dareAccounts = item.rows.filter((row) => row.side === 'Dare').map((row) => row.account).join(', ');
          const avereAccounts = item.rows.filter((row) => row.side === 'Avere').map((row) => row.account).join(', ');
          return `<article class="entry-card" style="--entry-order:${index}">
            <div class="entry-card-head"><span class="entry-number">${String(index).padStart(2, '0')}</span><div class="entry-heading"><h4>${item.title}</h4><p>${item.detail}</p></div><span class="entry-check ${balanced ? '' : 'not-balanced'}" title="${balanced ? 'Scrittura quadrata' : 'Controllare la quadratura'}">${balanced ? '✓' : '!'}</span></div>
            <div class="journal-table-wrap"><table class="journal-table"><thead><tr><th>Conto</th><th>Dare</th><th>Avere</th></tr></thead><tbody>
              ${item.rows.map((row) => `<tr><td>${row.account}</td><td class="money ${row.side === 'Dare' ? 'has-value dare-value' : ''}">${row.side === 'Dare' ? euro.format(row.amount) : '—'}</td><td class="money ${row.side === 'Avere' ? 'has-value avere-value' : ''}">${row.side === 'Avere' ? euro.format(row.amount) : '—'}</td></tr>`).join('')}
            </tbody><tfoot><tr><td>Totale</td><td class="money">${euro.format(totalDare)}</td><td class="money">${euro.format(totalAvere)}</td></tr></tfoot></table></div>
            <button type="button" class="exercise-toggle" aria-expanded="false" aria-controls="${explanationId}">Visualizza esercizio <span aria-hidden="true">＋</span></button>
            <div class="exercise-explanation" id="${explanationId}" hidden><span class="explanation-label">SVOLGIMENTO GUIDATO</span><p><b>1.</b> Parti dal fatto amministrativo: ${item.detail}</p><p><b>2.</b> Rileva in <strong>Dare</strong> ${dareAccounts}; in <strong>Avere</strong> ${avereAccounts}.</p><p class="rule-tip"><b>Regola utile:</b> gli aumenti di attività e costi vanno di norma in Dare; gli aumenti di debiti, patrimonio netto e ricavi in Avere. Per rettifiche e chiusure considera la variazione specifica del conto.</p><div class="explanation-balance"><span>DARE <b>${euro.format(totalDare)}</b></span><i aria-hidden="true">＝</i><span>AVERE <b>${euro.format(totalAvere)}</b></span></div><p class="explanation-result"><b>3.</b> Controlla che Dare e Avere si pareggino${balanced ? ': la scrittura è quadrata.' : '.'}</p></div>
          </article>`;
        }).join('')}</div>`
      : `<div class="area-study"><span class="study-star">✳</span><div><b>Area di studio</b><p>${(area.concepts || []).join(' · ')}</p></div></div>`;
    return `<section class="topic-area"><div class="topic-area-head"><span class="area-spark">✳</span><div><h4>${area.title}</h4><p>${area.description}</p></div><span class="area-total">${(area.entries || []).length ? `${entriesToShow.length || area.entries.length} SCRITTURE` : 'MODULO'}</span></div>${entriesMarkup}</section>`;
  }).join('');
  const visibleAreas = areas.length ? areas : '';
  countLabel.textContent = `${visibleCount} scritture · ${plan.areas.filter((area) => !query || `${area.title} ${area.description} ${(area.concepts || []).join(' ')}`.toLocaleLowerCase('it-IT').includes(query) || (area.entries || []).some((item) => `${item.title} ${item.detail} ${item.rows.map((row) => row.account).join(' ')}`.toLocaleLowerCase('it-IT').includes(query))).length} aree`;
  entryList.innerHTML = visibleAreas || '<div class="empty-state"><span>⌕</span><b>Nessun argomento trovato</b><p>Prova con il nome di un’operazione, un conto o un tema del programma.</p></div>';
}

function showPlan(year) {
  activeYear = Number(year);
  const plan = plans[activeYear];
  tabs.forEach((tab) => {
    const active = tab.dataset.year === String(activeYear);
    tab.classList.toggle('selected', active);
    tab.setAttribute('aria-selected', String(active));
    tab.tabIndex = active ? 0 : -1;
  });
  panel.setAttribute('aria-labelledby', `tab-${activeYear}`);
  document.querySelector('#panel-kicker').textContent = plan.kicker;
  document.querySelector('#panel-title').textContent = plan.title;
  document.querySelector('#panel-description').textContent = plan.description;
  renderEntries();
}

tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => showPlan(tab.dataset.year));
  tab.addEventListener('keydown', (event) => {
    if (!['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    const next = event.key === 'Home' ? 0 : event.key === 'End' ? tabs.length - 1 : (index + (event.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length;
    tabs[next].focus();
    showPlan(tabs[next].dataset.year);
  });
});

searchInput.addEventListener('input', renderEntries);
function syncNavigation() {
  const scrollPosition = window.scrollY + 110;
  const activeHash = scrollPosition >= planSection.offsetTop ? '#piano-conti' : scrollPosition >= solverSection.offsetTop ? '#risolutore' : '#home';
  mainNavLinks.forEach((link) => {
    const active = link.hash === activeHash;
    link.classList.toggle('active', active);
    if (active) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll', syncNavigation, { passive: true });
window.addEventListener('hashchange', syncNavigation);
pianoLink.addEventListener('click', (event) => {
  const destination = document.querySelector(pianoLink.getAttribute('href'));
  if (!destination) return;
  event.preventDefault();
  destination.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
  history.replaceState(null, '', pianoLink.getAttribute('href'));
});
entryList.addEventListener('click', (event) => {
  const button = event.target.closest('.exercise-toggle');
  if (!button) return;
  const explanation = document.getElementById(button.getAttribute('aria-controls'));
  const expanded = button.getAttribute('aria-expanded') === 'true';
  button.setAttribute('aria-expanded', String(!expanded));
  explanation.hidden = expanded;
  button.innerHTML = expanded ? 'Visualizza esercizio <span aria-hidden="true">＋</span>' : 'Nascondi svolgimento <span aria-hidden="true">−</span>';
});
showPlan(3);
syncNavigation();
