import {
  collection,
  doc,
  FirestoreError,
  getDocs,
  increment,
  onSnapshot,
  orderBy,
  query,
  QuerySnapshot,
  runTransaction,
  serverTimestamp,
  writeBatch,
} from "firebase/firestore";
import { db } from "../firebase";
import type { ClosedRound } from "../game/report";
import type { Player, Room, Round, Vote, Votes } from "../game/types";

// The data model and everything that is allowed is defined in /firestore.rules.
// Writes that belong together must stay in one batch or the rules reject them.

type OnError = (error: FirestoreError) => void;

const roomRef = (roomId: string) => doc(db, "rooms", roomId);
const playersRef = (roomId: string) => collection(roomRef(roomId), "players");
const roundsRef = (roomId: string) => collection(roomRef(roomId), "rounds");
const votesRef = (roomId: string, roundId: string) =>
  collection(roundsRef(roomId), roundId, "votes");
const votedRef = (roomId: string, roundId: string) =>
  collection(roundsRef(roomId), roundId, "voted");

const toVotes = (snapshot: QuerySnapshot): Votes => {
  const votes: Votes = {};
  snapshot.forEach((vote) => {
    const { mood, future } = vote.data();
    votes[vote.id] = { mood, future };
  });
  return votes;
};

export const RoomService = {
  createRoom: async (
    uid: string,
    name: string,
    avatar: string,
    roomName = ""
  ) => {
    const room = doc(collection(db, "rooms"));
    const batch = writeBatch(db);
    batch.set(room, {
      ownerUid: uid,
      createdAt: serverTimestamp(),
      openRoundId: null,
      roundCount: 0,
      ...(roomName && { name: roomName }),
    });
    batch.set(doc(db, "limits", uid), {
      lastRoomAt: serverTimestamp(),
      lastRoomId: room.id,
    });
    batch.set(doc(playersRef(room.id), uid), {
      name,
      avatar,
      joinedAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    await batch.commit();
    return room.id;
  },

  /** Joins a room, or updates the name and avatar when rejoining. */
  joinRoom: (roomId: string, uid: string, name: string, avatar: string) =>
    runTransaction(db, async (transaction) => {
      const player = doc(playersRef(roomId), uid);
      const existing = await transaction.get(player);
      const data = { name, avatar, updatedAt: serverTimestamp() };
      if (existing.exists()) {
        transaction.update(player, data);
      } else {
        transaction.set(player, { ...data, joinedAt: serverTimestamp() });
      }
    }),

  startRound: async (roomId: string, subjectId: number) => {
    const round = doc(roundsRef(roomId));
    const batch = writeBatch(db);
    batch.set(round, {
      subjectId,
      status: "open",
      startedAt: serverTimestamp(),
      closedAt: null,
    });
    batch.update(roomRef(roomId), {
      openRoundId: round.id,
      roundCount: increment(1),
    });
    await batch.commit();
  },

  closeRound: async (roomId: string, roundId: string) => {
    const batch = writeBatch(db);
    batch.update(doc(roundsRef(roomId), roundId), {
      status: "closed",
      closedAt: serverTimestamp(),
    });
    batch.update(roomRef(roomId), { openRoundId: null });
    await batch.commit();
  },

  sendVote: async (
    roomId: string,
    roundId: string,
    uid: string,
    { mood, future }: Vote
  ) => {
    const batch = writeBatch(db);
    batch.set(doc(votesRef(roomId, roundId), uid), {
      mood,
      future,
      votedAt: serverTimestamp(),
    });
    batch.set(doc(votedRef(roomId, roundId), uid), {
      votedAt: serverTimestamp(),
    });
    await batch.commit();
  },

  onRoom: (roomId: string, callback: (room: Room) => void, onError: OnError) =>
    onSnapshot(
      roomRef(roomId),
      (snapshot) => {
        const data = snapshot.data();
        if (data) {
          const { ownerUid, name = "" } = data;
          callback({ id: roomId, ownerUid, name });
        }
      },
      onError
    ),

  onPlayers: (
    roomId: string,
    callback: (players: Player[]) => void,
    onError: OnError
  ) =>
    onSnapshot(
      query(playersRef(roomId), orderBy("joinedAt")),
      (snapshot) =>
        callback(
          snapshot.docs.map((player) => ({
            uid: player.id,
            name: player.data().name,
            avatar: player.data().avatar,
          }))
        ),
      onError
    ),

  /** All rounds, oldest first. */
  onRounds: (
    roomId: string,
    callback: (rounds: Round[]) => void,
    onError: OnError
  ) =>
    onSnapshot(
      query(roundsRef(roomId), orderBy("startedAt")),
      { includeMetadataChanges: true },
      (snapshot) => {
        // Skip local, unconfirmed changes: reading the votes of a round that
        // the server doesn't consider closed yet would be rejected.
        if (snapshot.metadata.hasPendingWrites) return;
        callback(
          snapshot.docs.map((round) => {
            const { subjectId, status, startedAt } = round.data();
            return {
              id: round.id,
              subjectId,
              status,
              startedAt: startedAt.toMillis(),
            };
          })
        );
      },
      onError
    ),

  /** Uids of the players who already voted, without their cards. */
  onVoted: (
    roomId: string,
    roundId: string,
    callback: (uids: string[]) => void,
    onError: OnError
  ) =>
    onSnapshot(
      votedRef(roomId, roundId),
      (snapshot) => callback(snapshot.docs.map((marker) => marker.id)),
      onError
    ),

  onOwnVote: (
    roomId: string,
    roundId: string,
    uid: string,
    callback: (votes: Votes) => void,
    onError: OnError
  ) =>
    onSnapshot(
      doc(votesRef(roomId, roundId), uid),
      (snapshot) => {
        const data = snapshot.data();
        callback(
          data ? { [uid]: { mood: data.mood, future: data.future } } : {}
        );
      },
      onError
    ),

  /** Everyone's votes. Only allowed once the round is closed. */
  onRevealedVotes: (
    roomId: string,
    roundId: string,
    callback: (votes: Votes) => void,
    onError: OnError
  ) =>
    onSnapshot(
      votesRef(roomId, roundId),
      (snapshot) => callback(toVotes(snapshot)),
      onError
    ),

  fetchClosedRounds: (roomId: string, rounds: Round[]): Promise<ClosedRound[]> =>
    Promise.all(
      rounds
        .filter((round) => round.status === "closed")
        .map(async ({ id, subjectId }) => ({
          subjectId,
          votes: toVotes(await getDocs(votesRef(roomId, id))),
        }))
    ),
};
