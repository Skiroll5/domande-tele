window.QUIZ_QUESTIONS = [
  {
    id: 1,
    topic: "Segnali e Fourier",
    sessions: "19 Feb 2019; 23 Feb 2017; file Domande esame telecomunicazioni.pdf",
    type: "mcq",
    question: "Una funzione x(t), continua o discreta nei valori, periodica di periodo T, NON può essere rappresentata da:",
    options: [
      "Serie di Fourier in forma esponenziale",
      "Integrale di Fourier",
      "Sviluppo in serie di seni e coseni"
    ],
    correctIndex: 1,
    explanation: "L'integrale (trasformata) di Fourier è definito per segnali aperiodici ad energia finita; i segnali periodici si sviluppano in serie di Fourier."
  },
  {
    id: 2,
    topic: "Segnali e Fourier",
    sessions: "24 Gen 2019; 19 Lug 2017; 22 Giu 2017; file Domande esame telecomunicazioni.pdf",
    type: "mcq",
    question: "La funzione x(t) è a potenza finita e quindi:",
    options: [
      "è trasformabile secondo Fourier",
      "ha la condizione necessaria ma non sufficiente per essere F-trasformabile",
      "non ammette trasformata di Fourier"
    ],
    correctIndex: 2,
    explanation: "I segnali a potenza finita hanno energia infinita, quindi non soddisfano la condizione di assoluta integrabilità per la trasformata di Fourier in senso ordinario."
  },
  {
    id: 3,
    topic: "Segnali e Fourier",
    sessions: "19 Feb 2019; 19 Lug 2017; file Domande esame telecomunicazioni.pdf",
    type: "mcq",
    question: "Spettro di energia e funzione di autocorrelazione sono legate tra di loro, a meno di una costante moltiplicativa, da:",
    options: [
      "Convoluzione temporale",
      "Trasformazione secondo Fourier",
      "Antitrasformazione secondo Fourier"
    ],
    correctIndex: 1,
    explanation: "Per il teorema di Wiener-Khinchin, lo spettro di energia (o densità spettrale di potenza) è la trasformata di Fourier della funzione di autocorrelazione."
  },
  {
    id: 4,
    topic: "Processi Stocastici",
    sessions: "8 Sett 2021; 11 Apr 2017; 14 Sett 2017; 26 Gen 2017; file Domande esame telecomunicazioni.pdf",
    type: "mcq",
    question: "Per avere la conoscenza completa dal punto di vista energetico di una funzione aleatoria occorre conoscere:",
    options: [
      "la densità di probabilità del primo ordine",
      "la densità di probabilità del secondo ordine",
      "la densità di probabilità di ordine n, se il processo è stazionario di ordine n"
    ],
    correctIndex: 1,
    explanation: "Per calcolare la funzione di autocorrelazione Rₓ(t₁, t₂) e quindi lo spettro di potenza è necessaria la densità di probabilità congiunta del secondo ordine."
  },
  {
    id: 5,
    topic: "Processi Stocastici",
    sessions: "16 Lug 2019; 24 Gen 2019; 23 Feb 2017; file Domande esame telecomunicazioni.pdf",
    type: "mcq",
    question: "La stazionarietà di un processo stocastico è condizione ________ affinché il processo sia ergodico:",
    options: [
      "Sufficiente",
      "Necessaria e sufficiente",
      "Necessaria"
    ],
    correctIndex: 2,
    explanation: "Ogni processo ergodico deve essere stazionario, ma non tutti i processi stazionari sono ergodici."
  },
  {
    id: 6,
    topic: "Filtri",
    sessions: "20 Lug 2021; 22 Giu 2017; 23 Feb 2017; file Domande esame telecomunicazioni.pdf",
    type: "mcq",
    question: "Un filtro elettrico ricorrente ha una funzione di trasferimento con:",
    options: [
      "Zeri e poli",
      "Solo zeri",
      "Solo poli"
    ],
    correctIndex: 0,
    explanation: "Un filtro ricorrente (IIR) generico ha sia un numeratore (zeri) sia un denominatore (poli) nella funzione di trasferimento H(ω)."
  },
  {
    id: 7,
    topic: "Filtri",
    sessions: "file Domande esame telecomunicazioni.pdf",
    type: "mcq",
    question: "Un filtro puramente ricorrente ha una funzione di trasferimento con:",
    options: [
      "Solo poli",
      "Zeri e poli",
      "Solo zeri"
    ],
    correctIndex: 0,
    explanation: "In un filtro puramente ricorrente (all-pole), il numeratore è costante e la risposta dipende solo dai poli dovuti alla retroazione."
  },
  {
    id: 8,
    topic: "Filtri",
    sessions: "file Domande esame telecomunicazioni.pdf",
    type: "mcq",
    question: "Un filtro trasversale presenta:",
    options: [
      "Solo poli",
      "Zeri e poli",
      "Solo zeri"
    ],
    correctIndex: 2,
    explanation: "Un filtro trasversale (FIR) non ha retroazione, quindi la sua funzione di trasferimento è un polinomio che presenta solo zeri."
  },
  {
    id: 9,
    topic: "Nyquist e ISI",
    sessions: "16 Lug 2019; 20 Lug 2021; file Domande esame telecomunicazioni.pdf",
    type: "mcq",
    question: "La banda di Nyquist è:",
    options: [
      "La banda passante di un filtro trasversale",
      "La banda minima di una funzione che assume valore x₀ per n=0 e 0 altrove",
      "La banda minima per evitare il fenomeno dell'aliasing"
    ],
    correctIndex: 1,
    explanation: "Corrisponde alla minima larghezza di banda necessaria per rispettare il primo criterio di Nyquist (Bₙ = 1/(2T))."
  },
  {
    id: 10,
    topic: "Nyquist e ISI",
    sessions: "file Domande esame telecomunicazioni.pdf",
    type: "recall",
    question: "Il criterio di Nyquist enuncia una condizione per:",
    expectedAnswer: "annullare l'interferenza intersimbolo",
    explanation: "Impone che la risposta complessiva del canale campioni a x₀ nell'istante n=0 e a 0 in tutti gli altri multipli di T."
  },
  {
    id: 11,
    topic: "Modulazioni",
    sessions: "file Domande esame telecomunicazioni.pdf",
    type: "mcq",
    question: "Un'oscillazione modulata è un segnale passa-banda:",
    options: [
      "mai",
      "sempre"
    ],
    correctIndex: 1,
    explanation: "La modulazione trasla lo spettro del segnale utile intorno a una frequenza portante ω₀ molto maggiore della banda del segnale."
  },
  {
    id: 12,
    topic: "Modulazioni",
    sessions: "16 Lug 2019; 19 Feb 2019; 20 Lug 2021; 14 Sett 2017; 19 Lug 2017; file Domande esame telecomunicazioni.pdf",
    type: "mcq",
    question: "L'oscillazione AM viene anche chiamata:",
    options: [
      "Single side band (SSB)",
      "Vestigial side band (VSB)",
      "Double side band (DSB)",
      "Double side band - Suppressed Carrier (DSB-SC)"
    ],
    correctIndex: 2,
    explanation: "La modulazione AM standard genera entrambe le bande laterali attorno alla portante."
  },
  {
    id: 13,
    topic: "Modulazioni",
    sessions: "22 Giu 2017; Foto; file Domande esame telecomunicazioni.pdf",
    type: "mcq",
    question: "Un'oscillazione modulata a prodotto ha uno spettro di ampiezza che è:",
    options: [
      "Con due bande laterali a cavallo del doppio della frequenza massima del segnale utile",
      "Con due bande laterali a cavallo del doppio della frequenza della portante",
      "Con due bande laterali a cavallo della frequenza della portante"
    ],
    correctIndex: 2,
    explanation: "La moltiplicazione per cos(ω₀t) trasla lo spettro del segnale in banda base in ±ω₀."
  },
  {
    id: 14,
    topic: "Modulazioni",
    sessions: "24 Gen 2019; 14 Sett 2017; 23 Feb 2017; file Domande esame telecomunicazioni.pdf",
    type: "mcq",
    question: "La simmetria dello spettro di ampiezza e l'antisimmetria di quello di fase sono condizione necessaria e sufficiente perché:",
    options: [
      "un segnale passa-banda sia un'oscillazione modulata in frequenza",
      "un segnale passa-banda sia un'oscillazione modulata a prodotto",
      "un segnale passa-banda sia un'oscillazione modulata in angolo"
    ],
    correctIndex: 1,
    explanation: "È la proprietà caratteristica dello spettro di un segnale modulato a prodotto rispetto alla frequenza portante ω₀."
  },
  {
    id: 15,
    topic: "Modulazioni",
    sessions: "22 Giu 2021; file Domande esame telecomunicazioni.pdf",
    type: "mcq",
    question: "La conversione di frequenza è una modulazione di tipo:",
    options: [
      "Single side band (SSB)",
      "Double side band - suppressed carrier (DSB-SC)",
      "Vestigial side band (VSB)",
      "Single side band - suppressed carrier (SSB-SC)"
    ],
    correctIndex: 3,
    explanation: "Una traslazione in frequenza ideale mantiene una sola banda laterale senza portante."
  },
  {
    id: 16,
    topic: "Modulazioni",
    sessions: "26 Gen 2017; Foto; file Domande esame telecomunicazioni.pdf",
    type: "mcq",
    question: "La modulazione SSB-SC è sinonimo di:",
    options: [
      "Modulazione a prodotto",
      "Modulazione d'angolo",
      "Conversione di frequenza in salita"
    ],
    correctIndex: 2,
    explanation: "Traslare un segnale in frequenza mantenendo una sola banda laterale corrisponde a una modulazione SSB-SC."
  },
  {
    id: 17,
    topic: "Demodulazione",
    sessions: "4 Nov 2021; 22 Giu 2021; 11 Apr 2017; file Domande esame telecomunicazioni.pdf",
    type: "mcq",
    question: "Un demodulatore coerente:",
    options: [
      "Non usa la portante del segnale modulato",
      "Opera in modo coerente alla banda del segnale modulato",
      "Fa uso della portante del segnale modulato"
    ],
    correctIndex: 2,
    explanation: "Richiede una portante locale sincronizzata in frequenza e fase con quella del trasmettitore."
  },
  {
    id: 18,
    topic: "Demodulazione",
    sessions: "file Domande esame telecomunicazioni.pdf",
    type: "mcq",
    question: "Un demodulatore non coerente:",
    options: [
      "Opera sulla sola oscillazione modulata",
      "Opera in modo coerente alla banda del segnale",
      "Opera in modo coerente alla banda del segnale modulato"
    ],
    correctIndex: 0,
    explanation: "Non necessita della rigenerazione locale della portante (es. rivelatore di inviluppo)."
  },
  {
    id: 19,
    topic: "Modulazioni d'Angolo",
    sessions: "8 Sett 2021; 11 Apr 2017; 14 Sett 2017; 26 Gen 2017; file Domande esame telecomunicazioni.pdf",
    type: "mcq",
    question: "Un modulatore PM diventa un modulatore FM:",
    options: [
      "anteponendoci una rete derivatrice",
      "posponendoci una rete integratrice",
      "anteponendoci una rete integratrice"
    ],
    correctIndex: 2,
    explanation: "In FM la fase è proporzionale all'integrale del segnale modulante; anteporre un integratore a un modulatore PM realizza un modulatore FM."
  },
  {
    id: 20,
    topic: "Modulazioni d'Angolo",
    sessions: "22 Giu 2021; file Domande esame telecomunicazioni.pdf",
    type: "mcq",
    question: "Un modulatore di fase si ottiene da un modulatore di frequenza:",
    options: [
      "Aggiungendo prima del modulatore di frequenza un modulatore a prodotto",
      "Aggiungendo prima del modulatore di frequenza una rete derivatrice",
      "Aggiungendo prima del modulatore di frequenza una rete integratrice"
    ],
    correctIndex: 1,
    explanation: "In PM la frequenza istantanea è proporzionale alla derivata del segnale modulante; anteponendo un derivatore a un modulatore FM si ottiene un modulatore PM."
  },
  {
    id: 21,
    topic: "Modulazioni d'Angolo",
    sessions: "file Domande esame telecomunicazioni.pdf",
    type: "mcq",
    question: "Un modulatore FM diventa un modulatore PM:",
    options: [
      "anteponendoci una rete derivatrice",
      "posponendoci una rete integratrice",
      "anteponendoci una rete integratrice"
    ],
    correctIndex: 0,
    explanation: "Formulazione equivalente alla precedente: si deriva il segnale modulante prima di inviarlo al modulatore FM."
  },
  {
    id: 22,
    topic: "Modulazioni d'Angolo",
    sessions: "24 Gen 2019; 20 Lug 2021; 19 Lug 2017; 22 Giu 2017; file Domande esame telecomunicazioni.pdf",
    type: "mcq",
    question: "La formula di Carson esprime:",
    options: [
      "la larghezza di banda minima per evitare l'aliasing",
      "la larghezza di banda di un segnale modulato d'angolo (centrato su ω₀)",
      "la larghezza di banda di un segnale modulato in ampiezza"
    ],
    correctIndex: 1,
    explanation: "Stima la banda occupata dal 98% circa della potenza di un segnale modulato in frequenza o fase."
  },
  {
    id: 23,
    topic: "Modulazioni d'Angolo",
    sessions: "14 Sett 2017; file Domande esame telecomunicazioni.pdf",
    type: "recall",
    question: "Scrivere l'espressione della Formula di Carson:",
    expectedAnswer: "Bω = 2(Δωmax + ωm) con Δωmax = max|Δω(t)|  (in frequenza: B = 2(Δfmax + fm))",
    explanation: "La formula di Carson stima la banda di un segnale modulato d'angolo (circa il 98% della potenza) a partire dalla massima deviazione di pulsazione/frequenza e dalla banda del segnale modulante."
  },
  {
    id: 24,
    topic: "Codici",
    sessions: "16 Lug 2019; 11 Apr 2017; 19 Lug 2017; file Domande esame telecomunicazioni.pdf",
    type: "mcq",
    question: "Un codice si dice sistematico se:",
    options: [
      "viene rappresentato con un sistema matriciale",
      "quando i k bit di informazione sono distinti dagli r bit di ridondanza",
      "quando i k bit di informazione NON sono distinti dagli r bit di ridondanza"
    ],
    correctIndex: 1,
    explanation: "Nei codici sistematici la parola di codice contiene i bit informativi inalterati seguiti (o preceduti) dai bit di controllo."
  },
  {
    id: 25,
    topic: "Reti e ISO-OSI",
    sessions: "24 Gen 2019; file Domande esame telecomunicazioni.pdf",
    type: "mcq",
    question: "Lo strato 4 del modello ISO-OSI è:",
    options: [
      "Strato di Rete",
      "Strato di Sessione",
      "Strato di Presentazione",
      "Strato di Trasporto"
    ],
    correctIndex: 3,
    explanation: "Gestisce la comunicazione end-to-end affidabile tra processi."
  },
  {
    id: 26,
    topic: "Reti e ISO-OSI",
    sessions: "26 Gen 2017; file Domande esame telecomunicazioni.pdf",
    type: "mcq",
    question: "Lo strato 5 del modello ISO-OSI è:",
    options: [
      "Strato di Rete",
      "Strato di Sessione",
      "Strato di Presentazione",
      "Strato di Linea"
    ],
    correctIndex: 1,
    explanation: "Gestisce apertura, controllo e chiusura delle sessioni tra applicazioni."
  },
  {
    id: 27,
    topic: "Reti e Protocolli",
    sessions: "4 Nov 2021; 22 Giu 2017; file Domande esame telecomunicazioni.pdf",
    type: "mcq",
    question: "Il parametro a nelle reti di telecomunicazioni può generare problemi di comunicazioni quando è:",
    options: [
      "molto piccolo, prossimo a zero",
      "uguale a 0.1",
      "grande, maggiore di uno"
    ],
    correctIndex: 2,
    explanation: "Il parametro a = tₚ / tₜ (rapporto tra tempo di propagazione e tempo di trasmissione) riduce fortemente l'efficienza dei protocolli quando diventa elevato."
  },
  {
    id: 28,
    topic: "Reti e Protocolli",
    sessions: "22 Giu 2021; 23 Feb 2017; file Domande esame telecomunicazioni.pdf",
    type: "mcq",
    question: "Le prestazioni delle reti possono essere compromesse quando il rapporto tra il tempo di propagazione e il tempo di trasmissione è:",
    options: [
      "minore di 0.01",
      "compreso tra 0.01 e 0.1",
      "maggiore di 0.1"
    ],
    correctIndex: 2,
    explanation: "Già per a > 0.1 il tempo di propagazione inizia a incidere sensibilmente su efficienza e throughput."
  },
  {
    id: 29,
    topic: "Accesso Multiplo",
    sessions: "26 Gen 2017; file Domande esame telecomunicazioni.pdf",
    type: "mcq",
    question: "Il protocollo di accesso multiplo Slotted ALOHA ha un valore massimo di throughput normalizzato pari a:",
    options: [
      "1/(2e)",
      "0.5",
      "1/e"
    ],
    correctIndex: 2,
    explanation: "Il throughput massimo Smax = 1/e ≈ 0.368 si raggiunge per G = 1."
  },
  {
    id: 30,
    topic: "Accesso Multiplo",
    sessions: "file Domande esame telecomunicazioni.pdf",
    type: "mcq",
    question: "Il throughput normalizzato dello Slotted ALOHA è:",
    options: [
      "uguale a quello del 1-persistent CSMA",
      "doppio dell'ALOHA",
      "metà dell'ALOHA"
    ],
    correctIndex: 1,
    explanation: "Poiché SSlotted = G·e^(−G) e SALOHA = G·e^(−2G), il massimo passa da 1/(2e) a 1/e."
  },
  {
    id: 31,
    topic: "Accesso Multiplo",
    sessions: "4 Nov 2021; 19 Feb 2019; file Domande esame telecomunicazioni.pdf",
    type: "mcq",
    question: "Il ritardo che un pacchetto subisce in un sistema TDMA rispetto a un sistema FDMA è:",
    options: [
      "minore",
      "uguale",
      "maggiore"
    ],
    correctIndex: 0,
    explanation: "In condizioni di traffico equivalente, il ritardo medio in TDMA risulta inferiore rispetto a FDMA (a meno di un termine costante trascurabile per molti utenti/pacchetti)."
  },
  {
    id: 32,
    topic: "Accesso Multiplo",
    sessions: "Foto; file Domande esame telecomunicazioni.pdf",
    type: "mcq",
    question: "Dal punto di vista della velocità di trasmissione, la tecnica FDMA rispetto alla TDMA è:",
    options: [
      "superiore",
      "uguale / hanno le stesse prestazioni",
      "inferiore",
      "non sono confrontabili"
    ],
    correctIndex: 1,
    explanation: "A parità di banda totale disponibile B e numero di utenti M, la capacità complessiva e la velocità media assegnata a ciascun utente coincidono tra FDMA e TDMA."
  }
];
