export type Mood = "happy" | "neutral" | "sad";
export type Future = "up" | "neutral" | "down";

export interface Vote {
  mood: Mood;
  future: Future;
}

/** Votes keyed by player uid. */
export type Votes = Record<string, Vote>;

export interface Player {
  uid: string;
  name: string;
  avatar: string;
}

export interface Room {
  id: string;
  ownerUid: string;
  /** Empty when the organizer didn't name the room. */
  name: string;
}

/** The name and avatar a player last sat down with. */
export interface Profile {
  name: string;
  avatar: string;
}

/** A room the player has been in, so they can return without its code. */
export interface PastRoom {
  id: string;
  name: string;
  organizer: boolean;
  /** Milliseconds since the epoch. */
  playedAt: number;
}

export interface Round {
  id: string;
  subjectId: number;
  status: "open" | "closed";
  /** Milliseconds since the epoch. */
  startedAt: number;
}

export type ShowSnackbar = (
  message: string,
  severity?: "success" | "error"
) => void;
