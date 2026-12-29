import {
  collection,
  deleteDoc,
  doc,
  FirestoreError,
  getDoc,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
} from "firebase/firestore";
import { db } from "../firebase";
import type { PastRoom, Profile } from "../game/types";

// Private to each player: who they last sat down as, and the rooms they were in.

const userRef = (uid: string) => doc(db, "users", uid);
const historyRef = (uid: string) => collection(userRef(uid), "history");

export const ProfileService = {
  getProfile: async (uid: string): Promise<Profile | undefined> => {
    const data = (await getDoc(userRef(uid))).data();
    return data && { name: data.name, avatar: data.avatar };
  },

  saveProfile: (uid: string, { name, avatar }: Profile) =>
    setDoc(userRef(uid), { name, avatar, updatedAt: serverTimestamp() }),

  rememberRoom: (
    uid: string,
    { id, name, organizer }: Omit<PastRoom, "playedAt">
  ) =>
    setDoc(doc(historyRef(uid), id), {
      name,
      organizer,
      playedAt: serverTimestamp(),
    }),

  forgetRoom: (uid: string, roomId: string) =>
    deleteDoc(doc(historyRef(uid), roomId)),

  /** The latest rooms first. */
  onPastRooms: (
    uid: string,
    callback: (rooms: PastRoom[]) => void,
    onError: (error: FirestoreError) => void
  ) =>
    onSnapshot(
      query(historyRef(uid), orderBy("playedAt", "desc"), limit(20)),
      (snapshot) =>
        callback(
          snapshot.docs.map((room) => {
            const { name, organizer, playedAt } = room.data();
            return {
              id: room.id,
              name,
              organizer,
              // Not set yet in this browser's own unconfirmed write.
              playedAt: playedAt?.toMillis() ?? Date.now(),
            };
          })
        ),
      onError
    ),
};
