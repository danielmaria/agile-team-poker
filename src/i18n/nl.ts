import type { Messages } from "./en";

export const nl: Messages = {
  common: {
    close: "Sluiten",
    back: "Terug",
    loading: "Laden",
    mood: "Stemming",
    future: "Toekomst",
    organizer: "Organisator",
    player: "Speler",
    invite: "Spelers uitnodigen",
    signOut: "Uitloggen",
  },
  cards: {
    mood: {
      happy: { label: "Blij", description: "Ik heb hier een goed gevoel bij" },
      neutral: { label: "Neutraal", description: "Ik heb geen duidelijke mening" },
      sad: { label: "Somber", description: "Dit moeten we oplossen" },
    },
    future: {
      up: { label: "Stijgt", description: "We zijn op de goede weg" },
      neutral: { label: "Onzeker", description: "Het kan beide kanten op" },
      down: { label: "Daalt", description: "Het ziet er slecht uit" },
    },
  },
  menu: {
    title: "Menu",
    report: "Spelrapport",
    help: "Spelregels",
    language: "Taal",
    myRooms: "Terug naar mijn kamers",
  },
  errors: {
    popupBlocked:
      "Je browser blokkeerde het inlogvenster. Sta het toe en probeer opnieuw.",
    signInFailed: "Inloggen is mislukt. Probeer het opnieuw.",
    roomUnavailable: "Je zit niet meer in die kamer. Doe opnieuw mee.",
    nameAndAvatar: "Vul je naam in en kies een avatar.",
    cooldown: "Wacht 30 seconden voordat je weer een kamer maakt.",
    invalidCode: "Die kamercode is niet geldig.",
    roomNotFound:
      "Kamer niet gevonden. Controleer de code of vraag een nieuwe link.",
    roomNotOpened:
      "Die kamer kon niet worden geopend. Misschien is hij verwijderd; je kunt hem uit je lijst halen.",
    forgetFailed: "De kamer verwijderen is mislukt. Probeer het opnieuw.",
    generic: "Er ging iets mis. Probeer het opnieuw.",
  },
  signIn: {
    tagline:
      "Schuif aan tafel en ontdek hoe het echt met je team gaat. Gratis te gebruiken.",
    practise: "Proberen zonder inloggen",
    practiseNote: "Een kort oefenspel. Er wordt niets opgeslagen of verstuurd.",
    google: "Inloggen met Google",
    privacy:
      "Andere spelers zien alleen de naam en avatar die je kiest, niet je e-mailadres.",
  },
  lobby: {
    loadingSeat: "Je plek wordt geladen",
    playingAs: "Je speelt als",
    change: "Wijzigen",
    yourRooms: "Jouw kamers",
    invited: "Je bent uitgenodigd",
    newTable: "Nieuwe tafel",
    createOrJoin: "Een kamer maken of meedoen",
    createTab: "Kamer maken",
    joinTab: "Meedoen",
    roomName: "Kamernaam (optioneel)",
    roomCode: "Kamercode of link",
    create: "Kamer maken",
    join: "Meedoen",
  },
  seat: {
    name: "Spelersnaam",
    nameHelp: "Zichtbaar voor iedereen in de kamer",
    selectAvatar: "Kies een avatar",
    avatar: (number) => `Avatar ${number}`,
  },
  pastRooms: {
    untitled: (code) => `Kamer ${code}`,
    remove: (room) => `${room} uit je kamers verwijderen`,
    confirmTitle: "Uit je kamers verwijderen?",
    confirmText:
      "De kamer blijft open voor je team. Om terug te komen heb je de link nodig.",
    keep: "Bewaren",
    confirm: "Verwijderen",
  },
  room: {
    linkCopied: "Uitnodigingslink gekopieerd.",
    copyFailed: "De uitnodigingslink kopiëren is mislukt.",
    waitingForRound: "Wachten tot de organisator een ronde opent",
  },
  table: {
    ready: "Klaar",
    didNotPlay: "Niet gespeeld",
    played: "Gespeeld",
    choosing: "Kiest...",
    you: "(jij)",
    across: "Spelers aan de overkant",
    yourSide: "Spelers aan jouw kant",
  },
  topic: {
    inviteTitle: "Nodig je team uit en kies een onderwerp",
    inviteText: "Deel de link met je team.",
    waitingTitle: "Wachten op het eerste onderwerp",
    waitingText: "De organisator begint zo met het spel.",
    roundOpen: "Ronde open",
    roundClosed: "Ronde gesloten",
    votes: (votes, players) => `${votes} van ${players} gespeeld`,
    discuss: "Bespreek de hoogte- en dieptepunten met je team",
    about: "Over dit onderwerp",
    imageCredit: "Bron: freepik.com",
    loadingPicture: "Afbeelding laden",
    pictureFailed: "De afbeelding kon niet worden geladen. Controleer je verbinding.",
  },
  rounds: {
    reveal: "Kaarten tonen",
    choose: "Onderwerp kiezen",
    confirmTitle: "Kaarten nu tonen?",
    confirmText: (missing) =>
      `${
        missing === 1
          ? "1 speler heeft nog niet gespeeld."
          : `${missing} spelers hebben nog niet gespeeld.`
      } Als je de ronde sluit, stopt het stemmen.`,
    keepWaiting: "Nog wachten",
    confirm: "Tonen",
    wasPlayed: "Gespeeld",
    start: "Starten",
    restart: "Opnieuw",
    startTopic: (id) => `Onderwerp ${id} starten`,
    restartTopic: (id) => `Onderwerp ${id} opnieuw spelen`,
    startFailed: "De ronde starten is mislukt.",
    closeFailed: "De ronde sluiten is mislukt.",
  },
  vote: {
    play: "Kaarten spelen",
    change: "Kaarten wisselen",
    title: "Speel je kaarten",
    submit: "Spelen",
    chooseBoth: "Kies twee kaarten",
    chooseMood: "Kies een stemming",
    chooseFuture: "Kies een toekomst",
    moodQuestion: "Hoe gaat het vandaag?",
    futureQuestion: "Welke kant gaat het op?",
    failed: "Je kaarten spelen is mislukt. Probeer het opnieuw.",
  },
  report: {
    failed: "Het rapport laden is mislukt.",
    loading: "Rapport laden...",
    empty: "Nog niemand heeft gestemd in een gesloten ronde.",
    unknownPlayer: "Onbekende speler",
    warning: "⚠️ Kan een probleem worden in komende sprints",
    name: "Naam",
    arrow: (mood, future) => `Stemming: ${mood}, toekomst: ${future}`,
  },
  help: {
    next: "Volgende",
    done: "Begrepen",
    pages: [
      {
        title: "Neem plaats",
        text: [
          "Wie de kamer maakt is de organisator, en speelt ook mee.",
          "Nodig je team uit met de link, via de menuknop rechtsboven.",
          "Iedereen logt in met Google. Anderen zien alleen de naam en avatar die je kiest, nooit je e-mailadres.",
          "Kamers waaraan je meedeed staan op je startpagina, dus je hebt de code niet nodig.",
        ],
      },
      {
        title: "Speel een ronde",
        text: [
          "De organisator kiest een onderwerp: een stelling over je team.",
          "Speel twee kaarten: hoe je er vandaag over denkt, en welke kant je denkt dat het opgaat.",
          "Niemand ziet je kaarten tot de ronde sluit. Tot dan kun je ze wisselen.",
        ],
      },
      {
        title: "Tonen en bespreken",
        text: [
          "Als de organisator de kaarten toont, ziet iedereen ze.",
          "Net als bij planning poker bespreek je de hoogte- en dieptepunten om te begrijpen wat er echt speelt.",
          "De organisator kan een onderwerp altijd opnieuw starten. Alleen je laatste kaarten tellen, en sla je de nieuwe ronde over, dan blijven je eerdere kaarten staan.",
        ],
      },
      {
        title: "Lees het rapport",
        text: [
          "Elk onderwerp krijgt een pijl: de kleur is de meest gekozen stemming, de richting de meest gekozen toekomst.",
          "Onderwerpen met ⚠️ kunnen een probleem worden.",
          "Er zijn 20 onderwerpen, maar je kunt stoppen wanneer je wilt. Het rapport staat in het menu zodra een ronde is gesloten.",
          "Kamers kunnen worden verwijderd na 90 dagen zonder nieuwe ronde.",
        ],
      },
    ],
  },
  practice: {
    you: "Jij",
    table: "Oefentafel",
    exit: "Oefening verlaten",
    seeReport: "Rapport bekijken",
    finish: "Oefening afronden",
    seatedTitle: "Je team zit klaar",
    seatedText: "Kies het eerste onderwerp om de kaarten te delen.",
  },
  coach: {
    start: {
      title: "Schuif aan",
      text: "Jij bent de organisator, en Ana, Bruno en Carla zijn oefenteamgenoten. Elke ronde gaat over één stelling over je team. Tik op “Onderwerp kiezen”.",
    },
    choose: {
      title: "Jouw beurt",
      text: "Tik op “Kaarten spelen” en kies er twee: hoe het onderwerp er vandaag voor staat en waar het heen gaat. De anderen spelen gedekt: je ziet wie, niet wat.",
    },
    waiting: {
      title: "Kaarten op tafel",
      text: "Je teamgenoten denken nog na. Je kunt je kaarten wisselen tot ze getoond worden.",
    },
    reveal: {
      title: "Iedereen heeft gespeeld",
      text: "Niemand zag elkaars kaarten, dus geen mening is beïnvloed. Tik als organisator op “Kaarten tonen”.",
    },
    result: "Wat de tafel zegt",
    explain: "Uitleg",
    seeCards: "Kaarten zien",
    nobodyPlayed:
      "Niemand speelde vóór het tonen, dus er valt niets af te lezen.",
    afterFirst: "Kies nu een tweede onderwerp: dat gaat minder goed.",
    afterNext: "Open het rapport om de hele sessie te zien, of speel verder.",
  },
  explain: {
    colors: { happy: "groen", neutral: "geel", sad: "rood" },
    directions: { up: "omhoog", neutral: "rechtdoor", down: "omlaag" },
    today: (tally, tie, color, mood) =>
      `Vandaag: ${tally}. ${
        tie ? "Bij gelijke stand telt de slechtste stemming, dus" : "Dus"
      } de pijl is ${color} (${mood}).`,
    heading: (tally, tie, direction, future) =>
      `Richting: ${tally}. ${
        tie ? "Bij gelijke stand telt Onzeker, dus" : "Dus"
      } hij wijst ${direction} (${future}).`,
    noWarning:
      "Geen waarschuwing: blijf doen wat werkt en vraag wie het anders ziet waarom.",
    worse:
      "⚠️ Het team verwacht dat dit erger wordt. Spreek af wat je verandert.",
    unclear:
      "⚠️ De toekomst is onzeker en het team is nu niet blij. Praat erover.",
  },
  subjects: {
    1: {
      name: "De opleveringen van het team worden met de ideale frequentie gepland.",
      area: "Planning",
      description:
        "Het team heeft een goede frequentie voor zijn planningsoverleggen, met een balans tussen voorbereiding en flexibiliteit. Zo blijft het oplevertempo stabiel en zijn er weinig wijzigingen op het laatste moment.",
    },
    2: {
      name: "Het werk van het team levert veel bedrijfswaarde op.",
      area: "Business",
      description:
        "Het team gaf voorrang aan werk dat past bij de bedrijfsdoelen en bracht een functie uit die de klantbetrokkenheid en omzet verhoogde, met de inzet altijd gericht op waarde.",
    },
    3: {
      name: "Zowel de opleveringen als de oplossingen van het team zijn van hoge kwaliteit.",
      area: "Kwaliteit",
      description:
        "Het team volgt strikte kwaliteitsprocessen, zoals code reviews en geautomatiseerde tests, en levert stabiele oplossingen die aan de klantbehoeften voldoen zonder bugs te introduceren.",
    },
    4: {
      name: "Er is uitstekende samenwerking en communicatie tussen het team en de klant, en andersom.",
      area: "Samenwerking",
      description:
        "Het team houdt open communicatielijnen met de klant, zodat verwachtingen duidelijk zijn en misverstanden snel worden opgelost.",
    },
    5: {
      name: "Het team kan op veranderingen inspelen wanneer dat nodig is en past zich snel aan.",
      area: "Aanpassingsvermogen",
      description:
        "Het team is flexibel en past zich snel aan veranderende prioriteiten aan, en verlegt de focus naar waardevol werk zonder onrust.",
    },
    6: {
      name: "De werkzaamheden van het team zijn duidelijk.",
      area: "Transparantie",
      description:
        "Het team houdt taken zichtbaar en goed geordend, met hulpmiddelen zoals Kanbanborden die de voortgang inzichtelijk maken voor alle betrokkenen.",
    },
    7: {
      name: "De rollen van de teamleden zijn goed afgebakend.",
      area: "Rollen",
      description:
        "Duidelijke rollen zorgen dat ieder zijn verantwoordelijkheden kent, met minder overlap en betere samenwerking.",
    },
    8: {
      name: "Het team zoekt eenvoud in oplossingen.",
      area: "Eenvoud",
      description:
        "Het team waardeert eenvoud bij het oplossen van problemen en maakt effectieve, onderhoudbare oplossingen zonder onnodige complexiteit.",
    },
    9: {
      name: "Binnen het team wordt geleerd en kennis uitgewisseld.",
      area: "Leren",
      description:
        "Het team deelt actief kennis en blijft leren en verbeteren door gesprekken, workshops en reviews door collega's.",
    },
    10: {
      name: "Het team beschikt over geschikte tools en infrastructuur.",
      area: "Infrastructuur",
      description:
        "Het team gebruikt moderne en effectieve tools voor zijn werkwijze, met efficiënte processen en weinig handwerk.",
    },
    11: {
      name: "De communicatie tussen de teamleden is uitstekend.",
      area: "Samenwerking",
      description:
        "Regelmatige en open communicatie houdt het team op één lijn en lost problemen snel op, wat soepel samenwerken bevordert.",
    },
    12: {
      name: "Het werkproces verbetert voortdurend.",
      area: "Procesverbetering",
      description:
        "Het team kijkt regelmatig naar zijn processen en verbetert ze om efficiënter te werken, verspilling te beperken en de werkstroom te optimaliseren.",
    },
    13: {
      name: "Het team organiseert zichzelf goed.",
      area: "Autonomie",
      description:
        "Het team is zelforganiserend en beheert zijn taken zelfstandig om doelen en deadlines te halen, met verantwoordelijkheid en initiatief.",
    },
    14: {
      name: "Er is een goede synergie tussen de teamleden.",
      area: "Samenwerking",
      description:
        "De teamleden werken goed samen en benutten elkaars sterke punten om uitdagingen te overwinnen en goed werk te leveren.",
    },
    15: {
      name: "Het team heeft een houdbaar werktempo.",
      area: "Welzijn",
      description:
        "Het team houdt de werkdruk in de gaten en stuurt bij om het tempo vol te houden, met stabiele productiviteit zonder risico op burn-out.",
    },
    16: {
      name: "Het team krijgt steun van het management.",
      area: "Steun",
      description:
        "Het team krijgt sterke steun van het management, met middelen en besluiten waarmee het goed kan werken en zijn doelen kan halen.",
    },
    17: {
      name: "Het team heeft een veilige omgeving om ideeën te bespreken en te verbeteren.",
      area: "Teamcultuur",
      description:
        "Het team zorgt voor een sfeer van vertrouwen, waarin leden zich vrij voelen om feedback en suggesties te geven die voortdurende verbetering aanjagen.",
    },
    18: {
      name: "Het team heeft genoeg technische kennis voor het werk.",
      area: "Vaardigheden",
      description:
        "Door zijn technische expertise kan het team complexe uitdagingen aan en schaalbare oplossingen van hoge kwaliteit bouwen.",
    },
    19: {
      name: "Het team heeft genoeg kennis van de business voor het werk.",
      area: "Business",
      description:
        "Doordat het team het vakgebied begrijpt, draagt het echt bij aan de bedrijfsdoelen en sluit het werk daarop aan.",
    },
    20: {
      name: "Teamleden zoeken multidisciplinaire vaardigheden: elke specialist leert over verwante gebieden.",
      area: "Vaardigheden",
      description:
        "Het team moedigt leren over vakgrenzen heen aan, zodat leden meer kunnen dan hun eigen specialisme, beter samenwerken en minder van elkaar afhangen.",
    },
  },
};
