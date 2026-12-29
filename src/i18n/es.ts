import type { Messages } from "./en";

export const es: Messages = {
  common: {
    close: "Cerrar",
    back: "Atrás",
    loading: "Cargando",
    mood: "Ánimo",
    future: "Futuro",
    organizer: "Organizador",
    player: "Jugador",
    invite: "Invitar jugadores",
    signOut: "Cerrar sesión",
  },
  cards: {
    mood: {
      happy: { label: "Feliz", description: "Me siento bien con esto" },
      neutral: { label: "Neutral", description: "No tengo una opinión clara" },
      sad: { label: "Triste", description: "Es un problema a resolver" },
    },
    future: {
      up: { label: "Sube", description: "Vamos por buen camino" },
      neutral: { label: "Incierto", description: "Puede ir en cualquier sentido" },
      down: { label: "Baja", description: "Pinta mal, hay que cambiar" },
    },
  },
  menu: {
    title: "Menú",
    report: "Informe del juego",
    help: "Cómo jugar",
    language: "Idioma",
    myRooms: "Volver a mis salas",
  },
  errors: {
    popupBlocked:
      "Tu navegador bloqueó la ventana de acceso. Permítela e inténtalo de nuevo.",
    signInFailed: "No se pudo iniciar sesión. Inténtalo de nuevo.",
    roomUnavailable: "Ya no estás en esa sala. Vuelve a unirte.",
    nameAndAvatar: "Escribe tu nombre y elige un avatar.",
    cooldown: "Espera 30 segundos antes de crear otra sala.",
    invalidCode: "Ese código de sala no es válido.",
    roomNotFound: "Sala no encontrada. Revisa el código o pide un nuevo enlace.",
    roomNotOpened:
      "No se pudo abrir esa sala. Puede que se haya eliminado; puedes quitarla de tu lista.",
    forgetFailed: "No se pudo quitar la sala. Inténtalo de nuevo.",
    generic: "Algo salió mal. Inténtalo de nuevo.",
  },
  signIn: {
    tagline:
      "Siéntate a la mesa y descubre cómo está de verdad tu equipo. Gratis.",
    practise: "Probar sin iniciar sesión",
    practiseNote: "Una partida corta de práctica. No se guarda ni se envía nada.",
    google: "Iniciar sesión con Google",
    privacy:
      "Los demás jugadores solo ven el nombre y el avatar que elijas, no tu correo.",
  },
  lobby: {
    loadingSeat: "Cargando tu sitio",
    playingAs: "Juegas como",
    change: "Cambiar",
    yourRooms: "Tus salas",
    invited: "Te han invitado",
    newTable: "Nueva mesa",
    createOrJoin: "Crear una sala o unirse",
    createTab: "Crear sala",
    joinTab: "Unirse a sala",
    roomName: "Nombre de la sala (opcional)",
    roomCode: "Código o enlace de la sala",
    create: "Crear sala",
    join: "Entrar en la sala",
  },
  seat: {
    name: "Nombre del jugador",
    nameHelp: "Visible para todos en la sala",
    selectAvatar: "Elige un avatar",
    avatar: (number) => `Avatar ${number}`,
  },
  pastRooms: {
    untitled: (code) => `Sala ${code}`,
    remove: (room) => `Quitar ${room} de tus salas`,
    confirmTitle: "¿Quitar de tus salas?",
    confirmText:
      "La sala sigue abierta para tu equipo. Para volver, necesitarás su enlace.",
    keep: "Conservar",
    confirm: "Quitar",
  },
  room: {
    linkCopied: "Enlace de invitación copiado.",
    copyFailed: "No se pudo copiar el enlace de invitación.",
    waitingForRound: "Esperando a que el organizador abra una ronda",
  },
  table: {
    ready: "Listo",
    didNotPlay: "No jugó",
    played: "Jugó",
    choosing: "Eligiendo...",
    you: "(tú)",
    across: "Jugadores al otro lado de la mesa",
    yourSide: "Jugadores de tu lado",
  },
  topic: {
    inviteTitle: "Invita a tu equipo y elige un tema",
    inviteText: "Comparte el enlace con tu equipo.",
    waitingTitle: "Esperando el primer tema",
    waitingText: "El organizador empezará el juego pronto.",
    roundOpen: "Ronda abierta",
    roundClosed: "Ronda cerrada",
    votes: (votes, players) => `Han jugado ${votes} de ${players}`,
    discuss: "Comenten los puntos altos y bajos con el equipo",
    about: "Sobre este tema",
    imageCredit: "Crédito: freepik.com",
    loadingPicture: "Cargando imagen",
    pictureFailed: "No se pudo cargar la imagen. Revisa tu conexión.",
  },
  rounds: {
    reveal: "Revelar cartas",
    choose: "Elegir tema",
    confirmTitle: "¿Revelar las cartas ahora?",
    confirmText: (missing) =>
      `${
        missing === 1
          ? "1 jugador aún no ha jugado."
          : `${missing} jugadores aún no han jugado.`
      } Al cerrar la ronda termina la votación.`,
    keepWaiting: "Seguir esperando",
    confirm: "Revelar",
    wasPlayed: "Jugado",
    start: "Iniciar",
    restart: "Repetir",
    startTopic: (id) => `Iniciar tema ${id}`,
    restartTopic: (id) => `Repetir tema ${id}`,
    startFailed: "No se pudo iniciar la ronda.",
    closeFailed: "No se pudo cerrar la ronda.",
  },
  vote: {
    play: "Jugar cartas",
    change: "Cambiar cartas",
    title: "Juega tus cartas",
    submit: "Jugar",
    chooseBoth: "Elige dos cartas",
    chooseMood: "Elige un ánimo",
    chooseFuture: "Elige un futuro",
    moodQuestion: "¿Cómo está hoy?",
    futureQuestion: "¿Hacia dónde va?",
    failed: "No se pudieron jugar tus cartas. Inténtalo de nuevo.",
  },
  report: {
    failed: "No se pudo cargar el informe.",
    loading: "Cargando informe...",
    empty: "Todavía nadie ha votado en una ronda cerrada.",
    unknownPlayer: "Jugador desconocido",
    warning: "⚠️ Puede ser un problema en próximos sprints",
    name: "Nombre",
    arrow: (mood, future) => `Ánimo: ${mood}, futuro: ${future}`,
  },
  help: {
    next: "Siguiente",
    done: "Entendido",
    pages: [
      {
        title: "Toma asiento",
        text: [
          "Quien crea la sala es su organizador, y también juega.",
          "Invita a tu equipo con el enlace, desde el botón de menú de arriba a la derecha.",
          "Todos inician sesión con Google. Los demás solo ven el nombre y el avatar que elijas, nunca tu correo.",
          "Las salas a las que te has unido aparecen en tu página de inicio, así que no necesitas su código.",
        ],
      },
      {
        title: "Juega una ronda",
        text: [
          "El organizador elige un tema: una afirmación sobre tu equipo.",
          "Juega dos cartas: cómo te sientes hoy al respecto y hacia dónde crees que va.",
          "Nadie ve tus cartas hasta que se cierra la ronda. Hasta entonces puedes cambiarlas.",
        ],
      },
      {
        title: "Revelar y comentar",
        text: [
          "Cuando el organizador revela las cartas, todos las ven.",
          "Como en el planning poker, hablen de los puntos altos y bajos para entender qué está pasando de verdad.",
          "El organizador puede repetir un tema en cualquier momento. Solo cuentan tus últimas cartas, y si te saltas la nueva ronda, se mantienen las anteriores.",
        ],
      },
      {
        title: "Lee el informe",
        text: [
          "Cada tema recibe una flecha: el color es el ánimo más común y la dirección, el futuro más común.",
          "Los temas marcados con ⚠️ pueden convertirse en un problema.",
          "Hay 20 temas, pero pueden parar cuando quieran. El informe está en el menú una vez cerrada una ronda.",
          "Las salas pueden eliminarse tras 90 días sin una nueva ronda.",
        ],
      },
    ],
  },
  practice: {
    you: "Tú",
    table: "Mesa de práctica",
    exit: "Salir de la práctica",
    seeReport: "Ver informe",
    finish: "Terminar práctica",
    seatedTitle: "Tu equipo está sentado",
    seatedText: "Elige el primer tema para repartir las cartas.",
  },
  coach: {
    start: {
      title: "Acerca una silla",
      text: "Eres el organizador, y Ana, Bruno y Carla son compañeros de práctica. Cada ronda trata una afirmación sobre tu equipo. Toca “Elegir tema”.",
    },
    choose: {
      title: "Tu turno",
      text: "Toca “Jugar cartas” y elige dos: cómo está el tema hoy y hacia dónde va. Los demás juegan boca abajo: ves quién jugó, no qué.",
    },
    waiting: {
      title: "Cartas sobre la mesa",
      text: "Tus compañeros siguen pensando. Puedes cambiar tus cartas hasta que se revelen.",
    },
    reveal: {
      title: "Todos han jugado",
      text: "Nadie ha visto las cartas de los demás, así que ninguna opinión fue influida. Como organizador, toca “Revelar cartas”.",
    },
    result: "Lo que dice la mesa",
    explain: "Explicar",
    seeCards: "Ver cartas",
    nobodyPlayed: "Nadie jugó antes de revelar, así que no hay nada que leer.",
    afterFirst: "Ahora elige un segundo tema: este no irá tan bien.",
    afterNext: "Abre el informe para ver toda la sesión, o sigue jugando.",
  },
  explain: {
    colors: { happy: "verde", neutral: "amarilla", sad: "roja" },
    directions: {
      up: "hacia arriba",
      neutral: "hacia delante",
      down: "hacia abajo",
    },
    today: (tally, tie, color, mood) =>
      `Hoy: ${tally}. ${
        tie ? "Un empate cuenta como el peor ánimo, así que" : "Así que"
      } la flecha es ${color} (${mood}).`,
    heading: (tally, tie, direction, future) =>
      `Tendencia: ${tally}. ${
        tie ? "Un empate cuenta como Incierto, así que" : "Así que"
      } apunta ${direction} (${future}).`,
    noWarning:
      "Sin alerta: sigan con lo que funciona y pregunten por qué a quienes no coinciden.",
    worse: "⚠️ El equipo espera que esto empeore. Acuerden algo que cambiar.",
    unclear:
      "⚠️ El futuro es incierto y el equipo no está feliz hoy. Merece una charla.",
  },
  subjects: {
    1: {
      name: "La planificación de entregas del equipo se hace con la frecuencia ideal.",
      area: "Planificación",
      description:
        "El equipo ha establecido una buena frecuencia para sus reuniones de planificación, equilibrando preparación y adaptabilidad. Esto ayuda a mantener un ritmo de entrega constante y a reducir los cambios de última hora.",
    },
    2: {
      name: "El trabajo del equipo aporta un alto valor de negocio.",
      area: "Negocio",
      description:
        "El equipo priorizó el trabajo alineado con los objetivos del negocio y lanzó una funcionalidad que aumentó la participación de los clientes y los ingresos, con el esfuerzo siempre centrado en el valor.",
    },
    3: {
      name: "Hay alta calidad tanto en las entregas como en las soluciones desarrolladas por el equipo.",
      area: "Calidad",
      description:
        "El equipo sigue procesos estrictos de aseguramiento de calidad, como revisiones de código y pruebas automatizadas, y entrega soluciones estables que cubren las necesidades del cliente sin introducir errores.",
    },
    4: {
      name: "Hay una gran colaboración y comunicación entre el equipo y el cliente, y viceversa.",
      area: "Colaboración",
      description:
        "El equipo mantiene canales abiertos con el cliente, lo que deja claras las expectativas y resuelve pronto los malentendidos.",
    },
    5: {
      name: "El equipo puede responder a los cambios siempre que haga falta, adaptándose con rapidez.",
      area: "Adaptabilidad",
      description:
        "El equipo es flexible y se adapta rápido a los cambios de prioridad, ajustando su foco para entregar lo de más valor sin causar interrupciones.",
    },
    6: {
      name: "Las actividades del equipo son claras.",
      area: "Transparencia",
      description:
        "El equipo mantiene sus tareas visibles y bien organizadas, con herramientas como tableros Kanban que dan transparencia del avance a todos los interesados.",
    },
    7: {
      name: "Los roles de los miembros del equipo están bien definidos.",
      area: "Roles",
      description:
        "Unos roles claros aseguran que cada persona conozca sus responsabilidades, reducen solapamientos y favorecen la colaboración.",
    },
    8: {
      name: "El equipo busca la simplicidad en las soluciones.",
      area: "Simplicidad",
      description:
        "El equipo valora la simplicidad al resolver problemas y crea soluciones eficaces y fáciles de mantener, sin complejidad innecesaria.",
    },
    9: {
      name: "Hay aprendizaje e intercambio de conocimiento dentro del equipo.",
      area: "Aprendizaje",
      description:
        "El equipo comparte conocimiento de forma activa, aprendiendo y mejorando continuamente con debates, talleres y revisiones entre compañeros.",
    },
    10: {
      name: "El equipo cuenta con herramientas e infraestructura adecuadas.",
      area: "Infraestructura",
      description:
        "El equipo usa herramientas modernas y eficaces para su flujo de trabajo, con procesos eficientes y poco esfuerzo manual.",
    },
    11: {
      name: "Hay una comunicación excelente entre los miembros del equipo.",
      area: "Colaboración",
      description:
        "La comunicación frecuente y abierta mantiene al equipo alineado y resuelve pronto los problemas, favoreciendo una colaboración fluida.",
    },
    12: {
      name: "El proceso de trabajo mejora continuamente.",
      area: "Mejora de procesos",
      description:
        "El equipo reflexiona con regularidad sobre sus procesos y los mejora para ganar eficiencia, reducir desperdicios y optimizar el flujo.",
    },
    13: {
      name: "El equipo tiene una buena autoorganización.",
      area: "Autonomía",
      description:
        "El equipo se autoorganiza y gestiona sus tareas con autonomía para cumplir objetivos y plazos, mostrando responsabilidad e iniciativa.",
    },
    14: {
      name: "Hay buena sinergia entre los miembros del equipo.",
      area: "Colaboración",
      description:
        "Las personas del equipo colaboran bien y aprovechan los puntos fuertes de cada una para superar retos y entregar un trabajo de calidad.",
    },
    15: {
      name: "El equipo tiene un ritmo de trabajo sostenible.",
      area: "Bienestar",
      description:
        "El equipo vigila su carga de trabajo y la ajusta para mantener un ritmo sostenible, con productividad constante y sin riesgo de agotamiento.",
    },
    16: {
      name: "El equipo tiene el apoyo de la dirección.",
      area: "Apoyo",
      description:
        "El equipo recibe un fuerte apoyo de la dirección, con recursos y decisiones que le permiten trabajar bien y cumplir sus objetivos.",
    },
    17: {
      name: "El equipo tiene un entorno seguro para debatir ideas y hacer mejoras.",
      area: "Cultura de equipo",
      description:
        "El equipo fomenta un ambiente de confianza en el que todos se sienten cómodos dando opiniones y sugerencias que impulsan la mejora continua.",
    },
    18: {
      name: "El equipo tiene conocimientos técnicos suficientes para el trabajo requerido.",
      area: "Competencias",
      description:
        "La experiencia técnica del equipo le permite afrontar retos complejos e implementar soluciones escalables y de calidad.",
    },
    19: {
      name: "El equipo tiene conocimientos de negocio suficientes para el trabajo requerido.",
      area: "Negocio",
      description:
        "Comprender el negocio permite al equipo contribuir de forma real a sus objetivos, alineando su trabajo con las metas clave.",
    },
    20: {
      name: "Los miembros del equipo buscan competencias multidisciplinares, y cada especialista aprende sobre áreas relacionadas.",
      area: "Competencias",
      description:
        "El equipo anima a aprender entre disciplinas, desarrollando habilidades más allá de la especialidad, lo que mejora la colaboración y reduce dependencias.",
    },
  },
};
