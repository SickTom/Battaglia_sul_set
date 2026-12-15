(window.CASI = window.CASI || []).push({
  id: "suono",
  titolo: "Il suono che non torna",
  mistero: "Nella scena della radio, la canzone parte prima che l’attore giri la manopola. Qualcuno ha spostato la musica in montaggio e ha rovinato la scena più importante del film.",
  sospettati: [
    { n: "Ivo Serra", ruolo: "fonico", alibi: "Io registro le voci in presa diretta e non tocco mai la musica." },
    { n: "Elena Valli", ruolo: "compositrice", alibi: "Ho consegnato la musica alle 18 e non ho più aperto la sessione." },
    { n: "Bruno Neri", ruolo: "rumorista", alibi: "Io faccio solo i rumori in sala Foley: passi, porte, bicchieri." }
  ],
  colpevole: 2,
  stanze: [
    { n: "Sala mixer", oggetti: [
      { n: "Il log della sessione", t: "La traccia della canzone è stata spostata alle 23:10 con l’accesso «B. Neri». Elena e Ivo non si sono collegati dopo le 19.", key: true },
      { n: "La timeline delle tracce", t: "Sulla timeline la canzone parte tre secondi prima del gesto dell’attore sulla manopola.",
        q: { d: "Che tipo di suono è la musica di una radio accesa in scena?", o: ["Diegetico", "Extradiegetico", "Fuori campo"], s: "È diegetico perché la sorgente è nel mondo del film. La musica che solo lo spettatore sente è extradiegetica." } }
    ] },
    { n: "Sala Foley", oggetti: [
      { n: "La tavola dei rumori", t: "Sul tavolo ci sono scarpe, bicchieri e una vecchia radio smontata, con le manopole consumate.",
        q: { d: "Che cosa fa un rumorista (Foley artist)?", o: ["Ricrea in studio i rumori di scena, come passi e porte", "Compone la colonna sonora", "Doppia le voci degli attori"], s: "I rumori sono aggiunti in post-produzione, in sincrono con le immagini." } },
      { n: "Il quaderno di Bruno", t: "Una nota scritta a mano da Bruno: «Scena 18: la musica della radio sembra lenta, anticipare di 3 secondi.»", key: true }
    ] },
    { n: "Ufficio produzione", oggetti: [
      { n: "La sceneggiatura tecnica", t: "Scena 18: «L’attore accende la radio, POI parte la canzone, in sincrono con il gesto.»",
        q: { d: "Che cos’è la sceneggiatura tecnica?", o: ["Il copione con le indicazioni su inquadrature, movimenti e suoni", "Il budget del film", "La locandina"], s: "Contiene anche le indicazioni sonore che il montaggio deve rispettare." } },
      { n: "Il cartellino di Elena", t: "Elena ha timbrato l’uscita alle 18:20 e non è rientrata: il suo alibi regge." }
    ] },
    { n: "Documenti di produzione", oggetti: [
      { n: "Decoupage tecnico", t: "Scena 18, inquadratura 2: primo piano della mano sulla manopola della radio. Colonna sonora: la canzone parte DOPO il gesto.", key: true,
        q: { d: "Che cos’è il decoupage tecnico?", o: ["La scomposizione della sceneggiatura in inquadrature, con tutte le indicazioni tecniche, anche sonore", "Il piano dei costi del film", "L’elenco del cast"], s: "Il decoupage indica anche i suoni di ogni inquadratura." } },
      { n: "Shot list", t: "Scena 18: ripresa di registrazione in presa diretta alle 15:20. Fonico: I. Serra, tracce consegnate alle 19:00.",
        q: { d: "Che cos’è la presa diretta?", o: ["Il suono registrato sul set mentre si gira", "Il suono aggiunto in post-produzione", "La musica della colonna sonora"], s: "La presa diretta registra le voci e l’ambiente sul set." } },
      { n: "Fabbisogno tecnico", t: "Sala Foley prenotata per tre giorni a nome di B. Neri. Richiesti: scarpe, bicchieri e una radio d’epoca." }
    ] }
  ],
  verita: "Bruno diceva di occuparsi solo dei rumori, ma il log della sessione mostra che alle 23:10 ha spostato la canzone, e il suo quaderno lo conferma."
});
