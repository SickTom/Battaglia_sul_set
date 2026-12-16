(window.CASI = window.CASI || []).push({
  id: "bobina",
  titolo: "La bobina sparita",
  mistero: "Dal set del film «Notte a Cinecittà» è sparita la bobina della scena 12. Senza quella bobina il film non esce. Il capo della polizia cinematografica vi manda a scoprire chi è stato.",
  sospettati: [
    { n: "Dario Rossi", ruolo: "montatore", alibi: "Sono stato in sala montaggio tutta la sera a rivedere la scena 7." },
    { n: "Marta Greco", ruolo: "segretaria di edizione", alibi: "Ho compilato i rapporti di continuità fino alle 22 e poi sono andata a casa." },
    { n: "Ivo Serra", ruolo: "fonico", alibi: "Sono rimasto in cabina audio a sistemare i rumori fino a tardi." }
  ],
  colpevole: 0,
  stanze: [
    { n: "Sala montaggio", oggetti: [
      { n: "Il monitor", t: "Sul monitor è aperta la scena 12, non la 7. L’ultima modifica risale alle 22:10, dal computer di Dario.", key: true,
        q: { d: "Nella scena 12 c’è un raccordo sul movimento: che cos’è?", o: ["Un taglio fatto durante un gesto, che dà continuità all’azione", "Un taglio tra due luoghi lontani", "Una dissolvenza al nero"], s: "Il movimento nasconde il taglio e fa sembrare continua l’azione." } },
      { n: "Il cestino", t: "Un biglietto stropicciato: «Portare la bobina 12 nel magazzino B». È firmato solo con la lettera D." }
    ] },
    { n: "Magazzino B", oggetti: [
      { n: "Lo scaffale", t: "La scatola della bobina 12 è vuota. L’etichetta dice: scena 12, campo lungo.",
        q: { d: "Che cosa mostra di solito un campo lungo?", o: ["L’ambiente, con la figura umana piccola", "Solo il volto di un personaggio", "Un particolare, come una mano"], s: "Il campo lungo serve a mostrare dove si svolge l’azione." } },
      { n: "Il registro ingressi", t: "L’ultima firma è delle 22:45: «D. Rossi». Dopo di lui nessuno è entrato.", key: true }
    ] },
    { n: "Ufficio produzione", oggetti: [
      { n: "Il rapporto di continuità", t: "Marta ha firmato il rapporto completo alle 22:00 e ha timbrato l’uscita: il suo alibi regge.",
        q: { d: "In quale ordine, dal più lontano al più vicino, vanno campo lungo, piano medio e primo piano?", o: ["Campo lungo, piano medio, primo piano", "Primo piano, campo lungo, piano medio", "Piano medio, primo piano, campo lungo"], s: "Più ci si avvicina al soggetto, meno ambiente si vede." } },
      { n: "Il registro audio", t: "Ivo ha consegnato le tracce alle 21:30 e ha timbrato l’uscita alle 21:35. Ha mentito sull’orario, ma non era più sul set quando la bobina è sparita." }
    ] },
    { n: "Documenti di produzione", oggetti: [
      { n: "Decoupage tecnico", t: "Scena 12, inquadratura 1: campo lungo del magazzino, camera fissa. Nota a margine: «una sola bobina, nessun duplicato».",
        q: { d: "Che cos’è il decoupage tecnico?", o: ["La scomposizione della sceneggiatura in inquadrature, con tutte le indicazioni tecniche", "Il piano dei costi del film", "L’elenco del cast"], s: "Il decoupage descrive inquadratura per inquadratura che cosa si gira e come." } },
      { n: "Shot list", t: "Scena 12: 4 inquadrature previste, 4 girate. Ultima ripresa conclusa alle 20:30 e bobina consegnata al montatore Dario Rossi.", key: true,
        q: { d: "Che cos’è la shot list?", o: ["L’elenco ordinato delle inquadrature da girare in una giornata", "L’elenco dei costumi", "L’elenco delle musiche"], s: "La shot list organizza il lavoro sul set, inquadratura per inquadratura." } },
      { n: "Fabbisogno tecnico", t: "Per la scena 12 serve una sola bobina da 35 mm. Non è previsto nessun duplicato: se sparisce, il film non esce." }
    ] }
  ],
  verita: "Dario aveva detto di essere stato sempre a rivedere la scena 7, ma ha lavorato sulla scena 12 e ha firmato il registro del magazzino alle 22:45."
});
