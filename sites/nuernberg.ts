import { page, text, profiles } from "./content";

export const nuernberg = [
  page("/unser-vorstand", "Unser Vorstand", [
    {
      type: "TextBlock",
      props: {
        id: "",
        heading: "",
        body:
          "<p>Der Vorstand des RCDS Nürnberg wird jährlich auf der Mitgliederversammlung im Wintersemester gewählt. Er ist für die Planung und Organisation unserer Events verantwortlich, vertritt die Interessen des Vereins neben der Hochschule auch auf Landes- und Bundesebene des RCDS und sammelt täglich neue Ideen, um euer Hochschulleben zu verbessern!</p>" +
          "<p>Wenn ihr Ideen für Veranstaltungen, hochschulpolitische Anliegen oder sonst etwas auf dem Herzen habt, ist der gesamte Vorstand jederzeit für euch da. Meldet euch gerne bei uns!</p>" +
          "<p>Beste Grüße</p>" +
          "<p>Euer Finn Wirner</p>" +
          "<p><em>Gruppenvorsitzender</em></p>",
        justify: true,
      },
    },
    profiles([
      { personId: "", name: "Finn Wirner", role: "Vorsitzender" },
      {
        personId: "",
        name: "Leon Tuchscherer",
        role: "1. Stellvertretender Vorsitzender",
      },
      {
        personId: "",
        name: "Johannes Lorz",
        role: "2. Stellvertretender Vorsitzender",
      },
      { personId: "", name: "Alina Bartholme", role: "Geschäftsführerin" },
      { personId: "", name: "Linus Kraus", role: "Schatzmeister" },
      { personId: "", name: "David Brandl", role: "Schriftführer" },
    ]),
  ]),
  page("/wir-ueber-uns", "Wir über uns:", [
    {
      type: "TextBlock",
      props: {
        id: "",
        heading: "",
        body:
          "<p>Wir als Hochschulgruppe Nürnberg des Ring Christlich Demokratischer Studenten (RCDS Nürnberg) sind eine selbständige, überkonfessionelle Studentengruppe, die sich mit Angelegenheiten der Hochschule sowie Problemen des öffentlichen Lebens im Allgemeinen, die den Hochschulbereich unmittelbar oder mittelbar betreffen, auseinandersetzt. Dabei orientieren wir uns an den Normen des demokratischen und sozialen Rechtsstaates sowie an christlichen Grundsätzen.</p>" +
          "<p>Wir treten auch zu den alljährlichen Hochschulwahlen an und unsere Mitglieder engagieren sich in den verschiedenen Gremien wie dem studentischen Konvent und dem Fakultätsrat der Rechts- und Wirtschaftswissenschaftlichen Fakultät.</p>" +
          "<p>Wir als Hochschulgruppe sind sowohl auf Landesebene (RCDS in Bayern), als auch auf Bundesebene Mitglied und nehmen an Delegiertenversammlungen sowie an Landesausschüssen zur Hochschulpolitik teil.</p>" +
          "<p>Eines unserer vorrangigen Ziele ist der Kontakt mit Studenten. Tipps für das Studium, Informationsveranstaltungen und Kennenlernabende stehen hierbei im Mittelpunkt, sodass neben der Hochschulpolitik auch das Knüpfen von Kontakten nicht zu kurz kommt.</p>",
        illustration: {
          src: "/nuernberg/wir-ueber-uns-1.webp",
          alt: "Mitglieder des RCDS Nürnberg auf einer festlich geschmückten Treppe",
        },
      },
    },
  ]),
  page(
    "/aktuelles/aktuelles-details/beerpong-regeln",
    "BEERBONG TUNIER REGELN",
    [
      text(
        "<h4><strong>GENERELLER SPIELABLAUF</strong></h4>" +
          "<p>Beer Pong spielen in der Regel zwei Teams mit je 2-3 Personen. Alle Teammitglieder versuchen pro Runde mit 2 Bällen in die Becher des Gegnerteams zu werfen. Wird ein Becher getroffen, so muss dieser nach dem Wurf beider Bälle weggestellt werden und jeder Trink einen großen Schluck. Das Team, das zuerst alle Becher der Gegnerischen Mannschaft trifft, hat gewonnen. (Auch wenn das gegnerische Team insgesamt einmal weniger geworfen hat!)</p>" +
          "<p>Da es viele verschiedene Abwandlungen von Beer Pong gibt sollte man kurz vor dem Spiel noch einmal die Spezialregeln erwähnen, damit sich auch alle über diese einig sind.</p>" +
          "<h4><strong>ENTSCHEIDEN WER ANFÄNGT</strong></h4>" +
          "<p>Es wird eine Runde Schere, Stein, Papier (ohne Brunen) gespielt das Team was gewinnt darf entscheiden welches Team beginnt.</p>" +
          "<p>Oder</p>" +
          "<p>Per Münzwurf</p>" +
          "<h4><strong>ELLENBOGEN REGEL</strong></h4>" +
          "<p>Der Oberkörper, die Arme, die Hände und der Kopf des Werfenden dürfen über die Tischkante hinaus über und/oder neben den Tisch ragen.</p>" +
          "<h4><strong>BALLS BACK <u>(OPTIONAL, MUSS VORHER ABGEKLÄRT WERDEN)</u></strong></h4>" +
          "<p>Treffen beide Teammitglieder in derselben Runde so erhält das Team die Bälle zurück und darf nochmal werfen. Die Becher werden vor dem zweiten Wurf entfernt.</p>" +
          "<h4><strong>ZUSAMMENSTELLEN</strong></h4>" +
          "<p>Einmal pro Spiel darf man Zusammenstellen.</p>" +
          "<h4><strong>AUFSETZER/ WEGHAUEN</strong></h4>" +
          "<p>Wirft ein Spieler den Ball mit einem Aufsetzer über die Tischplatte oder einen anderen Becher in einen Becher hinein, so muss das Gegnerteam zwei Becher trinken.</p>" +
          "<p>Um Aufsetzer zu vermeiden, darf der Ball nach der ersten Tisch- oder Becher-Berührung weggehauen oder gefangen werden.</p>" +
          "<h4><strong>RICHTEN</strong></h4>" +
          "<p>Während des Spielablaufs dürfen Spieler verlangen, dass das gegnerische Team dessen Becher wieder in Form bringt, wenn sie nicht stehen wie sie sollten.</p>" +
          "<h4><strong>WEG BLASEN</strong></h4>" +
          "<p>Wenn ein Ball noch in einem Becher herumkreist und noch nicht das Bier berührt hat, so kann dieser herausgepustet werden um den Treffer ungültig zu machen.</p>" +
          "<h4><strong>TRICKSHOT</strong></h4>" +
          "<p>Wenn ein Spieler den Ball wirft und er über den Tisch auf die eigene Seite zurückrollt und man ihn fängt (ohne den Boden zu berühren), so ist der Werfer erneut dran. Der Wurf muss aber ein Trickshot sein. Heißt: Augen zu/ mit Links/ hinter dem Rücken/ etc.</p>" +
          "<h4><strong>BOMBE</strong></h4>" +
          '<p>Treffen beide Teammitglieder in den selben Becher, so gilt die "Bombe" Regel. Es werden 3 Becher auf der gegnerischen Seite entfernt und das Team erhält beide Bälle zurück (Balls Back)* und darf erneut werfen.</p>' +
          '<p><a href="/">Zurück</a></p>',
      ),
    ],
  ),
];
