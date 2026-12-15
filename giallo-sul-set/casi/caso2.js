(window.CASI = window.CASI || []).push({
  id: "luci",
  titolo: "Le luci tradiscono",
  mistero: "Durante la notte qualcuno è entrato nel teatro di posa e ha manomesso l’illuminazione della scena più importante del film. Le luci non mentono: bisogna solo saperle leggere.",
  sospettati: [
    { n: "Viola Neri", ruolo: "attrice", alibi: "Sono andata via alle 18 e ho passato la serata a casa a studiare il copione." },
    { n: "Gino Fabbri", ruolo: "direttore della fotografia", alibi: "Ho smontato le luci e sono uscito alle 19." },
    { n: "Paolo Riva", ruolo: "scenografo", alibi: "Ho chiuso il magazzino alle 20 e sono tornato a casa." }
  ],
  colpevole: 1,
  stanze: [
    { n: "Teatro di posa", oggetti: [
      { n: "Il riflettore", t: "La lampada è ancora tiepida e ha una gelatina arancione. Nel verbale delle 19:00 la gelatina era blu: qualcuno ha cambiato la luce dopo che la troupe è andata via.", key: true,
        q: { d: "In quale unità si misura la temperatura colore della luce?", o: ["Kelvin", "Decibel", "Hertz"], s: "Valori bassi in Kelvin danno luce calda e arancione, valori alti luce fredda e azzurra." } },
      { n: "Il pavimento", t: "Sul pavimento ci sono pezzi di nastro segnaposto strappati, ma nessuna impronta chiara. Qualcuno ha spostato anche i segni degli attori." }
    ] },
    { n: "Magazzino luci", oggetti: [
      { n: "Il lucchetto", t: "Il lucchetto del bancale luci è stato aperto con un codice personale alle 21:05. Il codice è quello di Gino.", key: true },
      { n: "Il cartellino del magazzino", t: "Paolo ha timbrato l’uscita alle 20:05: il cartellino conferma il suo alibi.",
        q: { d: "A che cosa serve la luce di riempimento (fill light)?", o: ["Ammorbidire le ombre create dalla luce principale", "Illuminare solo lo sfondo", "Creare il controluce"], s: "Meno luce di riempimento significa più contrasto." } }
    ] },
    { n: "Ufficio sicurezza", oggetti: [
      { n: "Il video delle 21:00", t: "Nella telecamera del set compare un’ombra lunga e netta, proiettata da una luce che arriva da dietro: una sagoma con il cappello da operatore.",
        q: { d: "Come si chiama una luce posta dietro il soggetto, che lo stacca dallo sfondo?", o: ["Controluce", "Luce di riempimento", "Luce zenitale"], s: "Il controluce disegna i contorni e dà profondità." } },
      { n: "Lo scontrino", t: "Una farmacia vicino a casa di Viola ha emesso uno scontrino alle 20:30, con il suo nome: il suo alibi regge." }
    ] },
    { n: "Documenti di produzione", oggetti: [
      { n: "Decoupage tecnico", t: "Scena 9: luce fredda e azzurra, finestra a 5600 Kelvin con gelatina blu, nessuna fonte calda in campo.", key: true,
        q: { d: "Che cos’è il decoupage tecnico?", o: ["La scomposizione della sceneggiatura in inquadrature, con tutte le indicazioni tecniche", "Il piano dei costi del film", "L’elenco del cast"], s: "Nel decoupage ci sono anche le indicazioni di luce di ogni inquadratura." } },
      { n: "Shot list", t: "Scena 9: ultima ripresa finita alle 18:40. Luci spente e cavi arrotolati alle 19:00 da G. Fabbri.",
        q: { d: "A che cosa serve la shot list?", o: ["A organizzare in che ordine girare le inquadrature durante la giornata", "A scrivere i dialoghi", "A scegliere le musiche"], s: "Non segue l’ordine della storia, ma quello più comodo per il set." } },
      { n: "Fabbisogno tecnico", t: "Gelatine richieste per la scena 9: 4 blu. Gelatine arancioni richieste: nessuna. Qualcuno ne ha portata una da fuori." }
    ] }
  ],
  verita: "Gino aveva detto di essere uscito alle 19, ma alle 21:05 ha aperto il lucchetto delle luci con il suo codice e ha cambiato la gelatina da blu ad arancione."
});
