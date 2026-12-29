const ROOM_ID = /^[A-Za-z0-9]{20}$/;

/**
 * Accepts a room code or a full invite link and returns the room code, or null
 * if there isn't a valid one. The result is safe to use in a Firestore path.
 */
export const parseRoomId = (input: string): string | null => {
  const text = input.trim();
  const fromLink = text.match(/[?&]roomHash=([^&#]*)/);
  const candidate = fromLink ? fromLink[1] : text;
  return ROOM_ID.test(candidate) ? candidate : null;
};
