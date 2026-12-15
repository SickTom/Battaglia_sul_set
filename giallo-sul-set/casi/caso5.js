(window.CASI = window.CASI || []).push({
  id: "pianosequenza",
  titolo: "Il piano sequenza spezzato",
  mistero: "Il film doveva avere un unico, spettacolare piano sequenza di quattro minuti. Alla proiezione di prova c’è un taglio nascosto. Chi ha spezzato il piano sequenza?",
  sospettati: [
    { n: "Sandro Lupo", ruolo: "direttore di produzione", alibi: "Mi sono limitato a controllare che le riprese rispettassero il budget." },
    { n: "Rita Fenu", ruolo: "operatrice steadicam", alibi: "Ho girato il piano sequenza intero, dal primo all’ultimo secondo." },
    { n: "Luca Pace", ruolo: "montatore", alibi: "Il materiale che mi hanno dato era già in due pezzi." }
  ],
  colpevole: 0,
  stanze: [
    { n: "Sala proiezione", oggetti: [
      { n: "Il fotogramma del taglio", t: "A 2:40 il colore della luce cambia di colpo e un lampione si sposta di mezzo metro: in quel punto c’è un taglio nascosto.",
        q: { d: "Che cos’è un piano sequenza?", o: ["Una scena girata in un’unica ripresa, senza tagli", "Una scena montata con molti tagli rapidi", "Una scena con una sola inquadratura fissa"], s: "Nel piano sequenza la macchina segue l’azione senza interruzioni." } },
      { n: "I file video", t: "I file sono due: 30A, durata 2:40, e 30B, durata 1:20. Sono stati uniti il giorno dopo le riprese." }
    ] },
    { n: "Ufficio produzione", oggetti: [
      { n: "La shot list", t: "Scena 30: «piano sequenza, 4 minuti». In fondo c’è una nota a penna: «Spezzare a 2:40, troppo costoso rifare la ripresa intera». Firmata S.L.", key: true },
      { n: "L’ordine di lavoro", t: "Rita ha timbrato le ore: ha girato il piano sequenza intero in due prese, e la presa buona, la numero 2, dura quattro minuti.",
        q: { d: "Quale film di Sokurov (2002) è girato in un unico piano sequenza, senza tagli?", o: ["Arca russa", "Nodo alla gola", "Birdman"], s: "Arca russa dura circa 96 minuti, senza tagli. Nodo alla gola e Birdman nascondono i tagli." } }
    ] },
    { n: "Sala montaggio", oggetti: [
      { n: "Il registro del montatore", t: "Luca ha ricevuto da Sandro due file separati via e-mail alle 9:15, con la richiesta: «uniscili senza che si veda».", key: true },
      { n: "La timeline", t: "Il punto di unione è mascherato da un movimento di macchina rapido, così il taglio sembra invisibile.",
        q: { d: "Che cos’è il montaggio invisibile?", o: ["Un montaggio che non attira l’attenzione e rende fluida la narrazione", "Un montaggio fatto senza computer", "Un montaggio senza tagli"], s: "È lo stile classico di Hollywood: lo spettatore segue la storia senza accorgersi dei tagli." } }
    ] },
    { n: "Documenti di produzione", oggetti: [
      { n: "Decoupage tecnico", t: "Scena 30, inquadratura unica: piano sequenza di 4 minuti con steadicam. Nota: «nessun taglio».",
        q: { d: "Che cos’è il decoupage tecnico?", o: ["La scomposizione della sceneggiatura in inquadrature, con tutte le indicazioni tecniche", "Il piano dei costi del film", "L’elenco del cast"], s: "Qui il decoupage prevede una sola inquadratura lunga quattro minuti." } },
      { n: "Shot list (ultima versione)", t: "Scena 30 modificata in due parti: 30A (2 minuti e 40) e 30B (1 minuto e 20). Modifica approvata da S. Lupo. Il decoupage non è stato aggiornato.", key: true },
      { n: "Fabbisogno tecnico", t: "Risparmio previsto: una giornata di steadicam in meno e due ore di straordinari. Firmato S. Lupo, direttore di produzione.",
        q: { d: "A che cosa serve il fabbisogno tecnico?", o: ["A indicare attrezzature e risorse necessarie, per costi e organizzazione", "A scrivere la trama", "A scegliere il titolo"], s: "Collega le scelte creative ai costi di produzione." } }
    ] }
  ],
  verita: "Sandro ha spezzato il piano sequenza per risparmiare: ha scritto la nota nella shot list e ha chiesto a Luca di unire i file senza che si vedesse."
});
