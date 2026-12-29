import type { Messages } from "./en";

export const pt: Messages = {
  common: {
    close: "Fechar",
    back: "Voltar",
    loading: "Carregando",
    mood: "Humor",
    future: "Futuro",
    organizer: "Organizador",
    player: "Jogador",
    invite: "Convidar jogadores",
    signOut: "Sair",
  },
  cards: {
    mood: {
      happy: { label: "Feliz", description: "Me sinto bem com isso" },
      neutral: { label: "Neutro", description: "Não tenho opinião clara" },
      sad: { label: "Triste", description: "É um problema a resolver" },
    },
    future: {
      up: { label: "Subindo", description: "Estamos no caminho certo" },
      neutral: { label: "Incerto", description: "Pode ir para qualquer lado" },
      down: { label: "Caindo", description: "Vai mal, precisamos mudar" },
    },
  },
  menu: {
    title: "Menu",
    report: "Relatório do jogo",
    help: "Como jogar",
    language: "Idioma",
    myRooms: "Voltar às minhas salas",
  },
  errors: {
    popupBlocked:
      "Seu navegador bloqueou a janela de login. Libere-a e tente de novo.",
    signInFailed: "Não foi possível entrar. Tente novamente.",
    roomUnavailable: "Você não está mais nessa sala. Entre novamente.",
    nameAndAvatar: "Digite seu nome e escolha um avatar.",
    cooldown: "Aguarde 30 segundos antes de criar outra sala.",
    invalidCode: "Esse código de sala não é válido.",
    roomNotFound: "Sala não encontrada. Confira o código ou peça um novo link.",
    roomNotOpened:
      "Não foi possível abrir essa sala. Ela pode ter sido excluída; você pode removê-la da sua lista.",
    forgetFailed: "Não foi possível remover a sala. Tente novamente.",
    generic: "Algo deu errado. Tente novamente.",
  },
  signIn: {
    tagline:
      "Sente-se à mesa e descubra como seu time está de verdade. Uso gratuito.",
    practise: "Experimentar sem login",
    practiseNote: "Um jogo curto de treino. Nada é salvo ou enviado.",
    google: "Entrar com o Google",
    privacy:
      "Os outros jogadores só veem o nome e o avatar que você escolher, não o seu e-mail.",
  },
  lobby: {
    loadingSeat: "Carregando seu lugar",
    playingAs: "Jogando como",
    change: "Alterar",
    yourRooms: "Suas salas",
    invited: "Você foi convidado",
    newTable: "Nova mesa",
    createOrJoin: "Criar ou entrar em uma sala",
    createTab: "Criar sala",
    joinTab: "Entrar em sala",
    roomName: "Nome da sala (opcional)",
    roomCode: "Código ou link da sala",
    create: "Criar sala",
    join: "Entrar na sala",
  },
  seat: {
    name: "Nome do jogador",
    nameHelp: "Visível para todos na sala",
    selectAvatar: "Escolha o avatar",
    avatar: (number) => `Avatar ${number}`,
  },
  pastRooms: {
    untitled: (code) => `Sala ${code}`,
    remove: (room) => `Remover ${room} das suas salas`,
    confirmTitle: "Remover das suas salas?",
    confirmText:
      "A sala continua aberta para o seu time. Para voltar, você vai precisar do link.",
    keep: "Manter",
    confirm: "Remover",
  },
  room: {
    linkCopied: "Link de convite copiado.",
    copyFailed: "Não foi possível copiar o link de convite.",
    waitingForRound: "Aguardando o organizador abrir uma rodada",
  },
  table: {
    ready: "Pronto",
    didNotPlay: "Não jogou",
    played: "Jogou",
    choosing: "Escolhendo...",
    you: "(você)",
    across: "Jogadores do outro lado da mesa",
    yourSide: "Jogadores do seu lado",
  },
  topic: {
    inviteTitle: "Convide seu time e escolha um tema",
    inviteText: "Compartilhe o link com seu time.",
    waitingTitle: "Aguardando o primeiro tema",
    waitingText: "O organizador vai começar o jogo em breve.",
    roundOpen: "Rodada aberta",
    roundClosed: "Rodada encerrada",
    votes: (votes, players) => `${votes} de ${players} jogaram`,
    discuss: "Conversem sobre os altos e baixos com o time",
    about: "Sobre este tema",
    imageCredit: "Crédito: freepik.com",
    loadingPicture: "Carregando imagem",
    pictureFailed: "Não foi possível carregar a imagem. Verifique sua conexão.",
  },
  rounds: {
    reveal: "Revelar cartas",
    choose: "Escolher tema",
    confirmTitle: "Revelar as cartas agora?",
    confirmText: (missing) =>
      `${
        missing === 1
          ? "1 jogador ainda não jogou."
          : `${missing} jogadores ainda não jogaram.`
      } Encerrar a rodada termina a votação.`,
    keepWaiting: "Esperar",
    confirm: "Revelar",
    wasPlayed: "Já jogado",
    start: "Iniciar",
    restart: "Repetir",
    startTopic: (id) => `Iniciar tema ${id}`,
    restartTopic: (id) => `Repetir tema ${id}`,
    startFailed: "Não foi possível iniciar a rodada.",
    closeFailed: "Não foi possível encerrar a rodada.",
  },
  vote: {
    play: "Jogar cartas",
    change: "Trocar cartas",
    title: "Jogue suas cartas",
    submit: "Jogar",
    chooseBoth: "Escolha duas cartas",
    chooseMood: "Escolha um humor",
    chooseFuture: "Escolha um futuro",
    moodQuestion: "Como está hoje?",
    futureQuestion: "Para onde está indo?",
    failed: "Não foi possível jogar suas cartas. Tente novamente.",
  },
  report: {
    failed: "Não foi possível carregar o relatório.",
    loading: "Carregando relatório...",
    empty: "Ninguém votou em uma rodada encerrada ainda.",
    unknownPlayer: "Jogador desconhecido",
    warning: "⚠️ Pode virar um problema em próximas sprints",
    name: "Nome",
    arrow: (mood, future) => `Humor: ${mood}, futuro: ${future}`,
  },
  help: {
    next: "Avançar",
    done: "Entendi",
    pages: [
      {
        title: "Sente-se à mesa",
        text: [
          "Quem cria a sala é o organizador, e também joga.",
          "Convide seu time com o link, pelo botão de menu no canto superior direito.",
          "Todos entram com o Google. Os outros só veem o nome e o avatar que você escolher, nunca seu e-mail.",
          "As salas em que você entrou aparecem na sua página inicial, então você não precisa do código.",
        ],
      },
      {
        title: "Jogue uma rodada",
        text: [
          "O organizador escolhe um tema: uma afirmação sobre o seu time.",
          "Jogue duas cartas: como você se sente sobre isso hoje, e para onde acha que está indo.",
          "Ninguém vê suas cartas até a rodada encerrar. Até lá, você pode trocá-las.",
        ],
      },
      {
        title: "Revele e converse",
        text: [
          "Quando o organizador revela as cartas, todos as veem.",
          "Como no planning poker, conversem sobre os altos e baixos para entender o que está acontecendo de verdade.",
          "O organizador pode repetir um tema a qualquer momento. Só suas cartas mais recentes contam, e se você pular a nova rodada, as anteriores continuam valendo.",
        ],
      },
      {
        title: "Leia o relatório",
        text: [
          "Cada tema ganha uma seta: a cor é o humor mais comum, a direção é o futuro mais comum.",
          "Temas marcados com ⚠️ podem virar um problema.",
          "São 20 temas, mas vocês podem parar quando quiserem. O relatório fica no menu depois que uma rodada é encerrada.",
          "Salas podem ser excluídas após 90 dias sem uma nova rodada.",
        ],
      },
    ],
  },
  practice: {
    you: "Você",
    table: "Mesa de treino",
    exit: "Sair do treino",
    seeReport: "Ver relatório",
    finish: "Encerrar treino",
    seatedTitle: "Seu time está à mesa",
    seatedText: "Escolha o primeiro tema para distribuir as cartas.",
  },
  coach: {
    start: {
      title: "Puxe uma cadeira",
      text: "Você é o organizador, e Ana, Bruno e Carla são colegas de treino. Cada rodada trata de uma afirmação sobre o seu time. Toque em “Escolher tema”.",
    },
    choose: {
      title: "Sua vez",
      text: "Toque em “Jogar cartas” e escolha duas: como o tema está hoje e para onde vai. Os outros jogam viradas para baixo: você vê quem jogou, não o quê.",
    },
    waiting: {
      title: "Cartas na mesa",
      text: "Seus colegas ainda estão pensando. Você pode trocar suas cartas até elas serem reveladas.",
    },
    reveal: {
      title: "Todos jogaram",
      text: "Ninguém viu as cartas dos outros, então nenhuma opinião foi influenciada. Como organizador, toque em “Revelar cartas”.",
    },
    result: "O que a mesa diz",
    explain: "Explicar",
    seeCards: "Ver cartas",
    nobodyPlayed: "Ninguém jogou antes da revelação, então não há o que ler.",
    afterFirst: "Agora escolha um segundo tema: esse não vai tão bem.",
    afterNext: "Abra o relatório para ver a sessão inteira, ou continue jogando.",
  },
  explain: {
    colors: { happy: "verde", neutral: "amarela", sad: "vermelha" },
    directions: { up: "para cima", neutral: "para a frente", down: "para baixo" },
    today: (tally, tie, color, mood) =>
      `Hoje: ${tally}. ${
        tie ? "Um empate conta como o pior humor, então" : "Então"
      } a seta é ${color} (${mood}).`,
    heading: (tally, tie, direction, future) =>
      `Tendência: ${tally}. ${
        tie ? "Um empate conta como Incerto, então" : "Então"
      } ela aponta ${direction} (${future}).`,
    noWarning:
      "Sem alerta: continuem o que funciona e perguntem o porquê a quem discorda.",
    worse: "⚠️ O time espera que isso piore. Combinem algo para mudar.",
    unclear:
      "⚠️ O futuro é incerto e o time não está feliz hoje. Vale uma conversa.",
  },
  subjects: {
    1: {
      name: "O planejamento das entregas do time acontece na frequência ideal.",
      area: "Planejamento",
      description:
        "O time definiu uma boa frequência para as reuniões de planejamento, equilibrando preparação e adaptabilidade. Isso ajuda a manter um ritmo constante de entregas e a reduzir mudanças de última hora.",
    },
    2: {
      name: "O trabalho feito pelo time entrega alto valor de negócio.",
      area: "Negócio",
      description:
        "O time priorizou o trabalho alinhado aos objetivos do negócio e lançou uma funcionalidade que aumentou o engajamento dos clientes e a receita, mantendo o esforço sempre focado em valor.",
    },
    3: {
      name: "Há alta qualidade tanto nas entregas quanto nas soluções desenvolvidas pelo time.",
      area: "Qualidade",
      description:
        "O time segue processos rigorosos de garantia de qualidade, como revisão de código e testes automatizados, entregando soluções estáveis que atendem os clientes sem introduzir defeitos.",
    },
    4: {
      name: "Há ótima colaboração e comunicação entre o time e o cliente, e vice-versa.",
      area: "Colaboração",
      description:
        "O time mantém canais abertos com o cliente, o que deixa as expectativas claras e resolve mal-entendidos rapidamente.",
    },
    5: {
      name: "O time consegue responder a mudanças sempre que necessário, adaptando-se rapidamente.",
      area: "Adaptabilidade",
      description:
        "O time é flexível e se adapta rápido a mudanças de prioridade, ajustando o foco para entregar o que tem mais valor sem causar rupturas.",
    },
    6: {
      name: "As atividades do time são claras.",
      area: "Transparência",
      description:
        "O time mantém as tarefas visíveis e organizadas, usando ferramentas como quadros Kanban para dar transparência do andamento a todos os interessados.",
    },
    7: {
      name: "Os papéis dos membros do time estão bem definidos.",
      area: "Papéis",
      description:
        "Papéis claros garantem que cada pessoa conheça suas responsabilidades, reduzindo sobreposições e favorecendo a colaboração.",
    },
    8: {
      name: "O time busca simplicidade nas soluções.",
      area: "Simplicidade",
      description:
        "O time valoriza a simplicidade ao resolver problemas, criando soluções eficazes e fáceis de manter, sem complexidade desnecessária.",
    },
    9: {
      name: "Há aprendizado e troca de conhecimento dentro do time.",
      area: "Aprendizado",
      description:
        "O time compartilha conhecimento ativamente, aprendendo e melhorando de forma contínua com conversas, workshops e revisões entre colegas.",
    },
    10: {
      name: "O time tem ferramentas e infraestrutura adequadas.",
      area: "Infraestrutura",
      description:
        "O time usa ferramentas modernas e eficazes para apoiar seu fluxo de trabalho, com processos eficientes e pouco esforço manual.",
    },
    11: {
      name: "Há excelente comunicação entre os membros do time.",
      area: "Colaboração",
      description:
        "A comunicação frequente e aberta mantém o time alinhado e resolve problemas rapidamente, contribuindo para uma boa colaboração.",
    },
    12: {
      name: "O processo de trabalho está em melhoria contínua.",
      area: "Melhoria de processo",
      description:
        "O time reflete regularmente sobre seus processos e faz melhorias para ganhar eficiência, reduzir desperdícios e otimizar o fluxo.",
    },
    13: {
      name: "O time tem boa auto-organização.",
      area: "Autonomia",
      description:
        "O time se auto-organiza e gerencia as tarefas com autonomia para cumprir metas e prazos, demonstrando responsabilidade e iniciativa.",
    },
    14: {
      name: "Há boa sinergia entre os membros do time.",
      area: "Colaboração",
      description:
        "As pessoas do time colaboram bem, aproveitando os pontos fortes umas das outras para superar desafios e entregar com qualidade.",
    },
    15: {
      name: "O time tem um ritmo de trabalho sustentável.",
      area: "Bem-estar",
      description:
        "O time acompanha a carga de trabalho e a ajusta para manter um ritmo sustentável, com produtividade constante e sem risco de esgotamento.",
    },
    16: {
      name: "O time tem apoio da gestão.",
      area: "Apoio",
      description:
        "O time recebe forte apoio da gestão, com recursos e decisões que permitem trabalhar bem e alcançar os objetivos.",
    },
    17: {
      name: "O time tem um ambiente seguro para discutir ideias e propor melhorias.",
      area: "Cultura do time",
      description:
        "O time cultiva um ambiente de confiança, em que todos se sentem à vontade para dar feedback e sugestões que impulsionam a melhoria contínua.",
    },
    18: {
      name: "O time tem conhecimento técnico suficiente para o trabalho necessário.",
      area: "Competências",
      description:
        "A experiência técnica do time permite enfrentar desafios complexos e implementar soluções escaláveis e de qualidade.",
    },
    19: {
      name: "O time tem conhecimento de negócio suficiente para o trabalho necessário.",
      area: "Negócio",
      description:
        "O entendimento do negócio permite que o time contribua de verdade para os objetivos, alinhando o trabalho às metas principais.",
    },
    20: {
      name: "Os membros do time buscam competências multidisciplinares, com cada especialista aprendendo sobre áreas relacionadas.",
      area: "Competências",
      description:
        "O time incentiva o aprendizado entre disciplinas, permitindo desenvolver habilidades além da especialidade, o que melhora a colaboração e reduz dependências.",
    },
  },
};
