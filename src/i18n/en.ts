import type { Future, Mood } from "../game/types";

// Every text the app shows. The other languages must have the same shape, so
// the type check fails when one of them is missing something.

interface Card {
  label: string;
  /** Always visible on the card, so keep it short enough for a phone. */
  description: string;
}

const mood: Record<Mood, Card> = {
  happy: { label: "Happy", description: "I feel good about this" },
  neutral: { label: "Neutral", description: "I have no clear opinion" },
  sad: { label: "Sad", description: "It's a problem we need to fix" },
};

const future: Record<Future, Card> = {
  up: { label: "Up", description: "We're heading the right way" },
  neutral: { label: "Unclear", description: "It could go either way" },
  down: { label: "Down", description: "It looks bleak, we must change" },
};

export const en = {
  common: {
    close: "Close",
    back: "Back",
    loading: "Loading",
    mood: "Mood",
    future: "Future",
    organizer: "Organizer",
    player: "Player",
    invite: "Invite players",
    signOut: "Sign out",
  },
  cards: { mood, future },
  menu: {
    title: "Menu",
    report: "Game report",
    help: "How to play",
    language: "Language",
    myRooms: "Back to my rooms",
  },
  errors: {
    popupBlocked: "Your browser blocked the login window. Allow it and retry.",
    signInFailed: "Failed to sign in. Please try again.",
    roomUnavailable: "You are not in that room anymore. Please join again.",
    nameAndAvatar: "Please enter your name and select an avatar.",
    cooldown: "Please wait 30 seconds before creating another room.",
    invalidCode: "That room code is not valid.",
    roomNotFound: "Room not found. Check the code or ask for a new link.",
    roomNotOpened:
      "That room could not be opened. It may have been deleted; you can remove it from your list.",
    forgetFailed: "Failed to remove the room. Please try again.",
    generic: "Something went wrong. Please try again.",
  },
  signIn: {
    tagline:
      "Take a seat at the table and find out how your team is really doing. Free to use.",
    practise: "Try it without logging in",
    practiseNote: "A short practice game. Nothing is saved or sent.",
    google: "Sign in with Google",
    privacy:
      "Other players only see the name and avatar you choose, not your email.",
  },
  lobby: {
    loadingSeat: "Loading your seat",
    playingAs: "Playing as",
    change: "Change",
    yourRooms: "Your rooms",
    invited: "You're invited",
    newTable: "New table",
    createOrJoin: "Create or join a room",
    createTab: "Create room",
    joinTab: "Join a room",
    roomName: "Room name (optional)",
    roomCode: "Room code or link",
    create: "Create Room",
    join: "Join Room",
  },
  seat: {
    name: "Player name",
    nameHelp: "Visible to everyone in the room",
    selectAvatar: "Select Avatar",
    avatar: (number: number) => `Avatar ${number}`,
  },
  pastRooms: {
    untitled: (code: string) => `Room ${code}`,
    remove: (room: string) => `Remove ${room} from your rooms`,
    confirmTitle: "Remove from your rooms?",
    confirmText:
      "The room stays open for your team. To come back, you will need its link.",
    keep: "Keep it",
    confirm: "Remove",
  },
  room: {
    linkCopied: "Invite link copied.",
    copyFailed: "Failed to copy the invite link.",
    waitingForRound: "Waiting for the organizer to open a round",
  },
  table: {
    ready: "Ready",
    didNotPlay: "Didn't play",
    played: "Played",
    choosing: "Choosing...",
    you: "(you)",
    across: "Players across the table",
    yourSide: "Players on your side",
  },
  topic: {
    inviteTitle: "Invite your team, then choose a topic",
    inviteText: "Share the link with your team.",
    waitingTitle: "Waiting for the first topic",
    waitingText: "The organizer will start the game soon.",
    roundOpen: "Round open",
    roundClosed: "Round closed",
    votes: (votes: number, players: number) => `${votes} of ${players} played`,
    discuss: "Discuss the highs and lows with your team",
    about: "About this topic",
    imageCredit: "Credit: freepik.com",
    loadingPicture: "Loading picture",
    pictureFailed: "The picture couldn't be loaded. Check your connection.",
  },
  rounds: {
    reveal: "Reveal cards",
    choose: "Choose a topic",
    confirmTitle: "Reveal cards now?",
    confirmText: (missing: number) =>
      `${
        missing === 1
          ? "1 player hasn't played yet."
          : `${missing} players haven't played yet.`
      } Closing the round ends the voting.`,
    keepWaiting: "Keep waiting",
    confirm: "Reveal",
    wasPlayed: "Played",
    start: "Start",
    restart: "Restart",
    startTopic: (id: number) => `Start topic ${id}`,
    restartTopic: (id: number) => `Restart topic ${id}`,
    startFailed: "Failed to start the round.",
    closeFailed: "Failed to close the round.",
  },
  vote: {
    play: "Play cards",
    change: "Change cards",
    title: "Play your cards",
    submit: "Play",
    chooseBoth: "Choose two cards",
    chooseMood: "Choose a mood",
    chooseFuture: "Choose a future",
    moodQuestion: "How is it today?",
    futureQuestion: "Where is it heading?",
    failed: "Failed to play your cards. Please try again.",
  },
  report: {
    failed: "Failed to load the report.",
    loading: "Loading report...",
    empty: "Nobody has voted in a closed round yet.",
    unknownPlayer: "Unknown player",
    warning: "⚠️ May be a problem in future sprints",
    name: "Name",
    arrow: (mood: string, future: string) =>
      `Mood: ${mood}, future: ${future}`,
  },
  help: {
    next: "Next",
    done: "Got it",
    pages: [
      {
        title: "Take a seat",
        text: [
          "Whoever creates the room is its organizer, and plays too.",
          "Invite your team with the link, from the menu button at the top right.",
          "Everyone signs in with Google. Others only see the name and avatar you choose, never your email.",
          "Rooms you joined are listed on your home page, so you don't need their code.",
        ],
      },
      {
        title: "Play a round",
        text: [
          "The organizer chooses a topic: a statement about your team.",
          "Play two cards: how you feel about it today, and where you think it is heading.",
          "Nobody can see your cards until the round closes. You can change them until then.",
        ],
      },
      {
        title: "Reveal and discuss",
        text: [
          "When the organizer reveals the cards, everyone sees them.",
          "As in planning poker, talk about the highs and lows to understand what is really going on.",
          "The organizer can restart a topic at any time. Only your latest cards count, and if you skip the new round, your earlier cards stay.",
        ],
      },
      {
        title: "Read the report",
        text: [
          "Each topic gets an arrow: its color is the most common mood, its direction the most common future.",
          "Topics marked ⚠️ may become a problem.",
          "There are 20 topics, but you can stop whenever you like. The report is in the menu once a round has closed.",
          "Rooms may be deleted after 90 days without a new round.",
        ],
      },
    ],
  },
  practice: {
    you: "You",
    table: "Practice table",
    exit: "Exit practice",
    seeReport: "See report",
    finish: "Finish practice",
    seatedTitle: "Your team is seated",
    seatedText: "Choose the first topic to deal the cards.",
  },
  coach: {
    start: {
      title: "Pull up a chair",
      text: "You're the organizer, and Ana, Bruno and Carla are practice teammates. Each round is about one statement on your team. Tap “Choose a topic”.",
    },
    choose: {
      title: "Your turn",
      text: "Tap “Play cards” and pick two: how the topic is today, and where it is heading. The others play face down: you see who played, not what.",
    },
    waiting: {
      title: "Cards down",
      text: "Your teammates are still thinking. You can change your cards until they are revealed.",
    },
    reveal: {
      title: "Everyone has played",
      text: "Nobody has seen anyone else's cards, so no opinion was swayed. As organizer, tap “Reveal cards”.",
    },
    result: "What the table says",
    explain: "Explain",
    seeCards: "See cards",
    nobodyPlayed:
      "Nobody played before the reveal, so there is nothing to read.",
    afterFirst: "Now choose a second topic: this one won't go as well.",
    afterNext: "Open the report to see the whole session, or keep playing.",
  },
  /** The practice game's reading of a result. */
  explain: {
    colors: { happy: "green", neutral: "yellow", sad: "red" },
    directions: { up: "up", neutral: "straight ahead", down: "down" },
    today: (tally: string, tie: boolean, color: string, mood: string) =>
      `Today: ${tally}. ${
        tie ? "A tie counts as the worse mood, so" : "So"
      } the arrow is ${color} (${mood}).`,
    heading: (
      tally: string,
      tie: boolean,
      direction: string,
      future: string
    ) =>
      `Heading: ${tally}. ${
        tie ? "A tie counts as Unclear, so" : "So"
      } it points ${direction} (${future}).`,
    noWarning:
      "No warning: keep doing what works, and ask those who disagree why.",
    worse: "⚠️ The team expects this to get worse. Agree on something to change.",
    unclear:
      "⚠️ The future is unclear and the team isn't happy today. Worth a talk.",
  },
  /** The statements the team votes on, by id. */
  subjects: {
    1: {
      name: "The team's delivery planning is organized at an ideal frequency.",
      area: "Planning",
      description:
        "The team has established a good frequency for their planning meetings, ensuring a balance between preparation and adaptability. This helps maintain a steady delivery pace while minimizing last-minute changes.",
    },
    2: {
      name: "The work done by the team delivers high business value.",
      area: "Business",
      description:
        "The team prioritized work aligned with business goals, leading to a feature release that increased customer engagement and revenue, ensuring their efforts are always focused on value.",
    },
    3: {
      name: "There is high quality in both the deliveries and the solutions developed by the team.",
      area: "Quality",
      description:
        "The team follows strict quality assurance processes, including code reviews and automated testing, delivering stable solutions that meet customer needs without introducing bugs.",
    },
    4: {
      name: "There is great collaboration and communication between the team and the customer, and vice versa.",
      area: "Collaboration",
      description:
        "The team maintains open lines of communication with the customer, which ensures that expectations are clear and any misunderstandings are addressed promptly.",
    },
    5: {
      name: "The team can respond to changes whenever necessary, adapting quickly.",
      area: "Adaptability",
      description:
        "The team is flexible and adapts quickly to changing priorities, adjusting their focus to deliver high-value items without causing disruption.",
    },
    6: {
      name: "The team's activities are clear.",
      area: "Transparency",
      description:
        "The team keeps their tasks visible and well-organized, using tools like Kanban boards to provide transparency on progress for all stakeholders.",
    },
    7: {
      name: "The roles of team members are well defined.",
      area: "Roles",
      description:
        "Clear role definitions ensure that each team member knows their responsibilities, reducing overlap and fostering effective collaboration.",
    },
    8: {
      name: "The team seeks simplicity in solutions.",
      area: "Simplicity",
      description:
        "The team values simplicity in their approach to problem-solving, focusing on creating maintainable and effective solutions without unnecessary complexity.",
    },
    9: {
      name: "There is learning and knowledge exchange within the team.",
      area: "Learning",
      description:
        "The team actively engages in knowledge-sharing, fostering continuous learning and improvement through discussions, workshops, and peer reviews.",
    },
    10: {
      name: "The team has adequate tools and infrastructure.",
      area: "Infrastructure",
      description:
        "The team uses modern and effective tools to support their workflow, ensuring efficient processes and minimizing manual overhead.",
    },
    11: {
      name: "There is excellent communication between team members.",
      area: "Collaboration",
      description:
        "Frequent and open communication between team members ensures alignment and quick resolution of issues, contributing to smooth collaboration.",
    },
    12: {
      name: "The work process is continuously improving.",
      area: "Process Improvement",
      description:
        "The team regularly reflects on their processes and makes improvements to enhance efficiency, reduce waste, and optimize workflows.",
    },
    13: {
      name: "The team has good self-organization.",
      area: "Autonomy",
      description:
        "The team is self-organizing, managing their tasks autonomously to stay aligned with goals and timelines, demonstrating responsibility and initiative.",
    },
    14: {
      name: "There is good synergy between team members.",
      area: "Collaboration",
      description:
        "The team members collaborate effectively, leveraging each other's strengths to overcome challenges and deliver high-quality work.",
    },
    15: {
      name: "The team has a sustainable work pace.",
      area: "Well-being",
      description:
        "The team monitors their workload and adjusts it to maintain a sustainable pace, ensuring consistent productivity without risking burnout.",
    },
    16: {
      name: "The team has management support.",
      area: "Support",
      description:
        "The team receives strong support from management, with resources and decisions that enable them to work effectively and meet their goals.",
    },
    17: {
      name: "The team has a safe environment to discuss ideas and make improvements.",
      area: "Team Culture",
      description:
        "The team fosters an environment of trust, where members feel comfortable sharing feedback and suggestions to drive continuous improvement.",
    },
    18: {
      name: "The team has sufficient technical knowledge to do the required work.",
      area: "Skills",
      description:
        "The team's technical expertise allows them to address complex challenges and implement scalable, high-quality solutions.",
    },
    19: {
      name: "The team has sufficient business knowledge to do the required work.",
      area: "Business",
      description:
        "The team's understanding of the business domain enables them to contribute meaningfully to business objectives, aligning their work with key goals.",
    },
    20: {
      name: "Team members seek multidisciplinary skills, with each specialist learning about related areas.",
      area: "Skills",
      description:
        "The team encourages cross-disciplinary learning, allowing members to develop skills beyond their core expertise, enhancing collaboration and reducing dependencies.",
    },
  } as Record<number, { name: string; area: string; description: string }>,
};

export type Messages = typeof en;
