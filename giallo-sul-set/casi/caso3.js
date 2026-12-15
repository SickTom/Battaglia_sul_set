(window.CASI = window.CASI || []).push({
  id: "carrellata",
  titolo: "La carrellata che non c’era",
  mistero: "Il carrello con i binari per la scena 21 è sparito. Qualcuno giura di aver girato la carrellata prevista, ma qualcosa non quadra: bisogna leggere bene i documenti di produzione.",
  sospettati: [
    { n: "Lia Conti", ruolo: "aiuto regista", alibi: "Ho controllato il set per tutta la giornata: il carrello era al suo posto alle 16." },
    { n: "Tito Bassi", ruolo: "operatore di macchina", alibi: "Ho girato la carrellata esattamente come scritto nel decoupage." },
    { n: "Nora Elia", ruolo: "segretaria di edizione", alibi: "Ho annotato due riprese per la scena 21, tutte nel rapporto." }
  ],
  colpevole: 1,
  stanze: [
    { n: "Ufficio produzione", oggetti: [
      { n: "Il decoupage tecnico", t: "Scena 21, inquadratura 3: «carrellata laterale sul protagonista che attraversa la piazza».",
        q: { d: "Che cos’è una carrellata laterale?", o: ["La macchina si sposta parallelamente al soggetto, su binari o carrello", "La macchina ruota sul cavalletto senza spostarsi", "L’obiettivo cambia focale"], s: "La carrellata sposta fisicamente la macchina da presa." } },
      { n: "Il fabbisogno tecnico", t: "Carrello e binari richiesti per la scena 21: risultano ritirati dal magazzino alle 14:00 con la sigla «T.B.».", key: true }
    ] },
    { n: "Set", oggetti: [
      { n: "Il girato", t: "Nelle riprese la macchina ruota sul proprio asse restando ferma: è una panoramica, non una carrellata.", key: true,
        q: { d: "Qual è la differenza tra panoramica e carrellata?", o: ["La panoramica ruota la macchina sul posto, la carrellata la sposta", "Sono la stessa cosa", "La panoramica cambia la focale, la carrellata no"], s: "Con la panoramica la prospettiva non cambia, con la carrellata sì." } },
      { n: "Il ciak", t: "Il ciak segna scena 21, ripresa 2. Nora ha annotato due riprese: il suo rapporto è corretto." }
    ] },
    { n: "Camion attrezzatura", oggetti: [
      { n: "La cassa vuota", t: "La cassa dei binari è vuota e porta l’etichetta della scena 21. Il lucchetto è stato forzato." },
      { n: "Il registro di carico", t: "Lia ha firmato il carico del carrello sul camion alle 15:50: il suo alibi regge.",
        q: { d: "Che cos’è la steadicam?", o: ["Un sistema di stabilizzazione per movimenti fluidi con la macchina portata a spalla", "Un tipo di pellicola", "Un obiettivo grandangolare"], s: "Fu inventata da Garrett Brown e resa celebre da film come Shining." } }
    ] },
    { n: "Documenti di produzione", oggetti: [
      { n: "Decoupage tecnico (scena 21)", t: "Inquadratura 1: campo lungo della piazza. Inquadratura 2: piano medio. Inquadratura 3: carrellata laterale. Inquadratura 4: primo piano.",
        q: { d: "Che cos’è il decoupage tecnico?", o: ["La scomposizione della sceneggiatura in inquadrature, con tutte le indicazioni tecniche", "Il piano dei costi del film", "L’elenco del cast"], s: "Ogni inquadratura ha scala, movimento e durata." } },
      { n: "Shot list", t: "Scena 21, inquadratura 3: operatore T. Bassi. Nota: «pronto in 20 minuti, binari già montati». I binari però risultano mai montati." },
      { n: "Fabbisogno tecnico", t: "Richiesti per la scena 21: carrello, 12 metri di binari, un cavalletto. Ritirati con la sigla T.B., ma sul set è comparso solo il cavalletto.", key: true,
        q: { d: "Che cos’è il fabbisogno tecnico?", o: ["L’elenco di attrezzature e mezzi che servono per girare", "La lista dei dialoghi", "Il calendario delle proiezioni"], s: "Serve a prenotare in anticipo tutto ciò che serve sul set." } }
    ] }
  ],
  verita: "Tito sosteneva di aver girato la carrellata come nel decoupage, ma nel girato c’è solo una panoramica, e il fabbisogno tecnico mostra che il carrello è stato ritirato con la sua sigla."
});
