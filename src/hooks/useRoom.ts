import { useEffect, useState } from "react";
import type { Player, Room, Round, Votes } from "../game/types";
import { RoomService } from "../services/RoomService";

const logError = (error: Error) =>
  console.error("Firestore listener error:", error);

/**
 * Live state of a room. `onUnavailable` is called when the room can't be read,
 * for example because this user isn't a member of it. It must be stable.
 */
export const useRoom = (
  roomId: string,
  uid: string,
  onUnavailable: () => void
) => {
  const [room, setRoom] = useState<Room>();
  const [players, setPlayers] = useState<Player[]>([]);
  const [rounds, setRounds] = useState<Round[]>([]);
  const [votedUids, setVotedUids] = useState<string[]>([]);
  const [votes, setVotes] = useState<Votes>({});

  useEffect(() => {
    const handleError = (error: Error) => {
      logError(error);
      onUnavailable();
    };
    const unsubscribes = [
      RoomService.onRoom(roomId, setRoom, handleError),
      RoomService.onPlayers(roomId, setPlayers, logError),
      RoomService.onRounds(roomId, setRounds, logError),
    ];
    return () => unsubscribes.forEach((unsubscribe) => unsubscribe());
  }, [roomId, onUnavailable]);

  const currentRound: Round | undefined = rounds[rounds.length - 1];
  const roundId = currentRound?.id;
  const isClosed = currentRound?.status === "closed";

  useEffect(() => {
    setVotedUids([]);
    if (!roundId) return;
    return RoomService.onVoted(roomId, roundId, setVotedUids, logError);
  }, [roomId, roundId]);

  useEffect(() => {
    setVotes({});
    if (!roundId) return;
    return isClosed
      ? RoomService.onRevealedVotes(roomId, roundId, setVotes, logError)
      : RoomService.onOwnVote(roomId, roundId, uid, setVotes, logError);
  }, [roomId, roundId, isClosed, uid]);

  return { room, players, rounds, currentRound, votedUids, votes };
};
