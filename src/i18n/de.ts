import type { Messages } from "./en";

export const de: Messages = {
  common: {
    close: "Schließen",
    back: "Zurück",
    loading: "Wird geladen",
    mood: "Stimmung",
    future: "Zukunft",
    organizer: "Organisator",
    player: "Spieler",
    invite: "Spieler einladen",
    signOut: "Abmelden",
  },
  cards: {
    mood: {
      happy: { label: "Froh", description: "Ich habe ein gutes Gefühl" },
      neutral: { label: "Neutral", description: "Ich habe keine klare Meinung" },
      sad: { label: "Traurig", description: "Das müssen wir lösen" },
    },
    future: {
      up: { label: "Steigt", description: "Wir sind auf gutem Weg" },
      neutral: { label: "Unklar", description: "Kann so oder so ausgehen" },
      down: { label: "Sinkt", description: "Sieht düster aus" },
    },
  },
  menu: {
    title: "Menü",
    report: "Spielbericht",
    help: "Spielregeln",
    language: "Sprache",
    myRooms: "Zurück zu meinen Räumen",
  },
  errors: {
    popupBlocked:
      "Dein Browser hat das Anmeldefenster blockiert. Erlaube es und versuche es erneut.",
    signInFailed: "Anmeldung fehlgeschlagen. Bitte versuche es erneut.",
    roomUnavailable: "Du bist nicht mehr in diesem Raum. Tritt erneut bei.",
    nameAndAvatar: "Bitte gib deinen Namen ein und wähle einen Avatar.",
    cooldown: "Bitte warte 30 Sekunden, bevor du einen weiteren Raum erstellst.",
    invalidCode: "Dieser Raumcode ist ungültig.",
    roomNotFound:
      "Raum nicht gefunden. Prüfe den Code oder bitte um einen neuen Link.",
    roomNotOpened:
      "Der Raum konnte nicht geöffnet werden. Vielleicht wurde er gelöscht; du kannst ihn aus deiner Liste entfernen.",
    forgetFailed:
      "Der Raum konnte nicht entfernt werden. Bitte versuche es erneut.",
    generic: "Etwas ist schiefgelaufen. Bitte versuche es erneut.",
  },
  signIn: {
    tagline:
      "Setz dich an den Tisch und finde heraus, wie es deinem Team wirklich geht. Kostenlos.",
    practise: "Ohne Anmeldung ausprobieren",
    practiseNote:
      "Ein kurzes Übungsspiel. Nichts wird gespeichert oder gesendet.",
    google: "Mit Google anmelden",
    privacy:
      "Andere sehen nur den Namen und Avatar, die du wählst, nicht deine E-Mail-Adresse.",
  },
  lobby: {
    loadingSeat: "Dein Platz wird geladen",
    playingAs: "Du spielst als",
    change: "Ändern",
    yourRooms: "Deine Räume",
    invited: "Du bist eingeladen",
    newTable: "Neuer Tisch",
    createOrJoin: "Raum erstellen oder beitreten",
    createTab: "Raum erstellen",
    joinTab: "Beitreten",
    roomName: "Raumname (optional)",
    roomCode: "Raumcode oder Link",
    create: "Raum erstellen",
    join: "Raum beitreten",
  },
  seat: {
    name: "Spielername",
    nameHelp: "Für alle im Raum sichtbar",
    selectAvatar: "Avatar wählen",
    avatar: (number) => `Avatar ${number}`,
  },
  pastRooms: {
    untitled: (code) => `Raum ${code}`,
    remove: (room) => `${room} aus deinen Räumen entfernen`,
    confirmTitle: "Aus deinen Räumen entfernen?",
    confirmText:
      "Der Raum bleibt für dein Team offen. Um zurückzukommen, brauchst du den Link.",
    keep: "Behalten",
    confirm: "Entfernen",
  },
  room: {
    linkCopied: "Einladungslink kopiert.",
    copyFailed: "Der Einladungslink konnte nicht kopiert werden.",
    waitingForRound: "Warten, bis der Organisator eine Runde öffnet",
  },
  table: {
    ready: "Bereit",
    didNotPlay: "Nicht gespielt",
    played: "Gespielt",
    choosing: "Wählt...",
    you: "(du)",
    across: "Spieler gegenüber",
    yourSide: "Spieler auf deiner Seite",
  },
  topic: {
    inviteTitle: "Lade dein Team ein und wähle ein Thema",
    inviteText: "Teile den Link mit deinem Team.",
    waitingTitle: "Warten auf das erste Thema",
    waitingText: "Der Organisator startet das Spiel gleich.",
    roundOpen: "Runde offen",
    roundClosed: "Runde beendet",
    votes: (votes, players) => `${votes} von ${players} haben gespielt`,
    discuss: "Besprecht Höhen und Tiefen im Team",
    about: "Über dieses Thema",
    imageCredit: "Bildquelle: freepik.com",
    loadingPicture: "Bild wird geladen",
    pictureFailed:
      "Das Bild konnte nicht geladen werden. Prüfe deine Verbindung.",
  },
  rounds: {
    reveal: "Aufdecken",
    choose: "Thema wählen",
    confirmTitle: "Karten jetzt aufdecken?",
    confirmText: (missing) =>
      `${
        missing === 1
          ? "1 Spieler hat noch nicht gespielt."
          : `${missing} Spieler haben noch nicht gespielt.`
      } Mit dem Ende der Runde endet die Abstimmung.`,
    keepWaiting: "Noch warten",
    confirm: "Aufdecken",
    wasPlayed: "Gespielt",
    start: "Starten",
    restart: "Neu starten",
    startTopic: (id) => `Thema ${id} starten`,
    restartTopic: (id) => `Thema ${id} neu starten`,
    startFailed: "Die Runde konnte nicht gestartet werden.",
    closeFailed: "Die Runde konnte nicht beendet werden.",
  },
  vote: {
    play: "Karten spielen",
    change: "Karten ändern",
    title: "Spiele deine Karten",
    submit: "Spielen",
    chooseBoth: "Wähle zwei Karten",
    chooseMood: "Wähle eine Stimmung",
    chooseFuture: "Wähle eine Zukunft",
    moodQuestion: "Wie ist es heute?",
    futureQuestion: "Wohin entwickelt es sich?",
    failed:
      "Deine Karten konnten nicht gespielt werden. Bitte versuche es erneut.",
  },
  report: {
    failed: "Der Bericht konnte nicht geladen werden.",
    loading: "Bericht wird geladen...",
    empty: "In einer beendeten Runde hat noch niemand abgestimmt.",
    unknownPlayer: "Unbekannter Spieler",
    warning: "⚠️ Kann in künftigen Sprints zum Problem werden",
    name: "Name",
    arrow: (mood, future) => `Stimmung: ${mood}, Zukunft: ${future}`,
  },
  help: {
    next: "Weiter",
    done: "Alles klar",
    pages: [
      {
        title: "Nimm Platz",
        text: [
          "Wer den Raum erstellt, ist der Organisator und spielt mit.",
          "Lade dein Team mit dem Link ein, über die Menü-Schaltfläche oben rechts.",
          "Alle melden sich mit Google an. Andere sehen nur den Namen und Avatar, die du wählst, nie deine E-Mail-Adresse.",
          "Räume, denen du beigetreten bist, stehen auf deiner Startseite; den Code brauchst du nicht.",
        ],
      },
      {
        title: "Spiele eine Runde",
        text: [
          "Der Organisator wählt ein Thema: eine Aussage über dein Team.",
          "Spiele zwei Karten: wie du es heute empfindest und wohin es sich deiner Meinung nach entwickelt.",
          "Niemand sieht deine Karten, bevor die Runde endet. Bis dahin kannst du sie ändern.",
        ],
      },
      {
        title: "Aufdecken und reden",
        text: [
          "Deckt der Organisator die Karten auf, sehen sie alle.",
          "Wie beim Planning Poker sprecht ihr über Höhen und Tiefen, um zu verstehen, was wirklich los ist.",
          "Der Organisator kann ein Thema jederzeit neu starten. Nur deine letzten Karten zählen; setzt du die neue Runde aus, bleiben die früheren bestehen.",
        ],
      },
      {
        title: "Lies den Bericht",
        text: [
          "Jedes Thema bekommt einen Pfeil: Die Farbe ist die häufigste Stimmung, die Richtung die häufigste Zukunft.",
          "Mit ⚠️ markierte Themen können zum Problem werden.",
          "Es gibt 20 Themen, aber ihr könnt jederzeit aufhören. Der Bericht steht im Menü, sobald eine Runde beendet ist.",
          "Räume können nach 90 Tagen ohne neue Runde gelöscht werden.",
        ],
      },
    ],
  },
  practice: {
    you: "Du",
    table: "Übungstisch",
    exit: "Übung verlassen",
    seeReport: "Bericht ansehen",
    finish: "Übung beenden",
    seatedTitle: "Dein Team sitzt am Tisch",
    seatedText: "Wähle das erste Thema, um die Karten auszuteilen.",
  },
  coach: {
    start: {
      title: "Setz dich dazu",
      text: "Du bist der Organisator, und Ana, Bruno und Carla sind Übungskollegen. Jede Runde dreht sich um eine Aussage über dein Team. Tippe auf „Thema wählen“.",
    },
    choose: {
      title: "Du bist dran",
      text: "Tippe auf „Karten spielen“ und wähle zwei: wie es heute steht und wohin es geht. Die anderen spielen verdeckt: Du siehst, wer gespielt hat, nicht was.",
    },
    waiting: {
      title: "Karten liegen",
      text: "Deine Kollegen überlegen noch. Du kannst deine Karten ändern, bis aufgedeckt wird.",
    },
    reveal: {
      title: "Alle haben gespielt",
      text: "Niemand hat die Karten der anderen gesehen, also wurde keine Meinung beeinflusst. Tippe als Organisator auf „Aufdecken“.",
    },
    result: "Was der Tisch sagt",
    explain: "Erklären",
    seeCards: "Karten",
    nobodyPlayed:
      "Vor dem Aufdecken hat niemand gespielt, es gibt nichts abzulesen.",
    afterFirst: "Wähle jetzt ein zweites Thema: Das läuft nicht so gut.",
    afterNext:
      "Öffne den Bericht für die ganze Sitzung oder spiele weiter.",
  },
  explain: {
    colors: { happy: "grün", neutral: "gelb", sad: "rot" },
    directions: {
      up: "nach oben",
      neutral: "geradeaus",
      down: "nach unten",
    },
    today: (tally, tie, color, mood) =>
      `Heute: ${tally}. ${
        tie
          ? "Bei Gleichstand zählt die schlechtere Stimmung, also"
          : "Also"
      } ist der Pfeil ${color} (${mood}).`,
    heading: (tally, tie, direction, future) =>
      `Richtung: ${tally}. ${
        tie ? "Bei Gleichstand zählt Unklar, also" : "Also"
      } zeigt er ${direction} (${future}).`,
    noWarning:
      "Keine Warnung: Macht weiter, was funktioniert, und fragt die Abweichenden, warum.",
    worse:
      "⚠️ Das Team rechnet mit einer Verschlechterung. Vereinbart eine Änderung.",
    unclear:
      "⚠️ Die Zukunft ist unklar und das Team heute nicht froh. Redet darüber.",
  },
  subjects: {
    1: {
      name: "Die Lieferplanung des Teams findet in idealem Rhythmus statt.",
      area: "Planung",
      description:
        "Das Team hat einen guten Rhythmus für seine Planungstreffen gefunden, der Vorbereitung und Anpassungsfähigkeit ausbalanciert. So bleibt das Liefertempo stabil und es gibt kaum Änderungen in letzter Minute.",
    },
    2: {
      name: "Die Arbeit des Teams liefert hohen Geschäftswert.",
      area: "Geschäft",
      description:
        "Das Team hat Arbeit priorisiert, die zu den Geschäftszielen passt, und eine Funktion veröffentlicht, die Kundenbindung und Umsatz gesteigert hat. Der Einsatz bleibt stets auf Wert ausgerichtet.",
    },
    3: {
      name: "Sowohl die Lieferungen als auch die Lösungen des Teams haben hohe Qualität.",
      area: "Qualität",
      description:
        "Das Team folgt strengen Qualitätsprozessen wie Code-Reviews und automatisierten Tests und liefert stabile Lösungen, die Kundenbedürfnisse erfüllen, ohne Fehler einzuführen.",
    },
    4: {
      name: "Zwischen Team und Kunde gibt es in beide Richtungen sehr gute Zusammenarbeit und Kommunikation.",
      area: "Zusammenarbeit",
      description:
        "Das Team hält offene Kommunikationswege zum Kunden, sodass Erwartungen klar sind und Missverständnisse schnell ausgeräumt werden.",
    },
    5: {
      name: "Das Team kann bei Bedarf auf Änderungen reagieren und sich schnell anpassen.",
      area: "Anpassungsfähigkeit",
      description:
        "Das Team ist flexibel, stellt sich rasch auf neue Prioritäten ein und lenkt den Fokus ohne Unruhe auf das Wertvollste.",
    },
    6: {
      name: "Die Aufgaben des Teams sind klar.",
      area: "Transparenz",
      description:
        "Das Team hält seine Aufgaben sichtbar und gut organisiert und macht den Fortschritt mit Werkzeugen wie Kanban-Boards für alle Beteiligten transparent.",
    },
    7: {
      name: "Die Rollen der Teammitglieder sind klar definiert.",
      area: "Rollen",
      description:
        "Klare Rollen sorgen dafür, dass alle ihre Verantwortung kennen. Das verringert Überschneidungen und fördert die Zusammenarbeit.",
    },
    8: {
      name: "Das Team sucht nach einfachen Lösungen.",
      area: "Einfachheit",
      description:
        "Das Team schätzt Einfachheit beim Lösen von Problemen und baut wirksame, wartbare Lösungen ohne unnötige Komplexität.",
    },
    9: {
      name: "Im Team wird gelernt und Wissen ausgetauscht.",
      area: "Lernen",
      description:
        "Das Team teilt aktiv Wissen und lernt und verbessert sich laufend durch Diskussionen, Workshops und Peer-Reviews.",
    },
    10: {
      name: "Das Team hat angemessene Werkzeuge und Infrastruktur.",
      area: "Infrastruktur",
      description:
        "Das Team nutzt moderne und wirksame Werkzeuge für seine Arbeit, mit effizienten Abläufen und wenig Handarbeit.",
    },
    11: {
      name: "Die Kommunikation zwischen den Teammitgliedern ist ausgezeichnet.",
      area: "Zusammenarbeit",
      description:
        "Häufige, offene Kommunikation hält das Team auf einer Linie, löst Probleme schnell und sorgt für reibungslose Zusammenarbeit.",
    },
    12: {
      name: "Der Arbeitsprozess verbessert sich kontinuierlich.",
      area: "Prozessverbesserung",
      description:
        "Das Team reflektiert regelmäßig seine Abläufe und verbessert sie, um effizienter zu werden, Verschwendung zu verringern und den Arbeitsfluss zu optimieren.",
    },
    13: {
      name: "Das Team organisiert sich gut selbst.",
      area: "Autonomie",
      description:
        "Das Team organisiert sich selbst und steuert seine Aufgaben eigenständig, um Ziele und Termine einzuhalten, mit Verantwortung und Eigeninitiative.",
    },
    14: {
      name: "Die Teammitglieder ergänzen sich gut.",
      area: "Zusammenarbeit",
      description:
        "Die Teammitglieder arbeiten wirksam zusammen und nutzen die Stärken der anderen, um Hürden zu überwinden und gute Arbeit zu liefern.",
    },
    15: {
      name: "Das Team hat ein nachhaltiges Arbeitstempo.",
      area: "Wohlbefinden",
      description:
        "Das Team behält seine Auslastung im Blick und passt sie an, um ein tragfähiges Tempo zu halten: konstant produktiv ohne Burnout-Risiko.",
    },
    16: {
      name: "Das Team wird vom Management unterstützt.",
      area: "Unterstützung",
      description:
        "Das Team erhält starke Unterstützung vom Management, mit Ressourcen und Entscheidungen, die gutes Arbeiten und das Erreichen der Ziele ermöglichen.",
    },
    17: {
      name: "Das Team hat ein sicheres Umfeld, um Ideen zu diskutieren und zu verbessern.",
      area: "Teamkultur",
      description:
        "Das Team schafft ein Klima des Vertrauens, in dem alle gern Feedback und Vorschläge geben, die die laufende Verbesserung vorantreiben.",
    },
    18: {
      name: "Das Team hat genug technisches Wissen für die anstehende Arbeit.",
      area: "Fähigkeiten",
      description:
        "Mit seiner technischen Expertise meistert das Team komplexe Herausforderungen und baut skalierbare, hochwertige Lösungen.",
    },
    19: {
      name: "Das Team hat genug fachliches Wissen für die anstehende Arbeit.",
      area: "Geschäft",
      description:
        "Weil das Team die Fachdomäne versteht, trägt es wirksam zu den Geschäftszielen bei und richtet seine Arbeit daran aus.",
    },
    20: {
      name: "Die Teammitglieder streben fachübergreifende Fähigkeiten an: Alle Spezialisten lernen verwandte Gebiete kennen.",
      area: "Fähigkeiten",
      description:
        "Das Team fördert das Lernen über Fachgrenzen hinweg. So wachsen Fähigkeiten jenseits der eigenen Spezialität, die Zusammenarbeit wird besser und Abhängigkeiten sinken.",
    },
  },
};
