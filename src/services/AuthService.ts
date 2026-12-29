import {
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  User,
} from "firebase/auth";
import { auth } from "../firebase";

export const AuthService = {
  onUserChanged: (callback: (user: User | null) => void) =>
    onAuthStateChanged(auth, callback),

  signInWithGoogle: () => {
    const provider = new GoogleAuthProvider();
    provider.setCustomParameters({ prompt: "select_account" });
    return signInWithPopup(auth, provider);
  },

  signOut: () => signOut(auth),
};
