import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut as firebaseSignOut,
  onAuthStateChanged,
  GoogleAuthProvider,
  signInWithPopup,
  User
} from "firebase/auth";
import { auth, db } from "./client";
import { doc, setDoc, getDoc, serverTimestamp } from "firebase/firestore";

const googleProvider = new GoogleAuthProvider();

/**
 * Initialize a user profile in Firestore if it doesn't already exist
 */
async function initializeProfile(user: User, displayName?: string) {
  const userRef = doc(db, "users", user.uid);
  const snapshot = await getDoc(userRef);
  
  if (!snapshot.exists()) {
    await setDoc(userRef, {
      uid: user.uid,
      displayName: displayName || user.displayName || "Anonymous Curator",
      username: user.email?.split('@')[0] || `user_${user.uid.slice(0, 5)}`,
      photoURL: user.photoURL || `https://ui-avatars.com/api/?name=${encodeURIComponent(displayName || user.email || 'U')}&background=random`,
      bio: "New curator on Folio.",
      stats: { postcards: 0, followers: 0, following: 0 },
      createdAt: new Date().toISOString()
    });
  }
}

/**
 * Create a new account via Email/Password
 */
export async function signUp(email: string, pass: string, displayName: string) {
  const userCredential = await createUserWithEmailAndPassword(auth, email, pass);
  await initializeProfile(userCredential.user, displayName);
  return userCredential.user;
}

/**
 * Sign in with Google
 */
export async function signInWithGoogle() {
  const userCredential = await signInWithPopup(auth, googleProvider);
  await initializeProfile(userCredential.user);
  return userCredential.user;
}

/**
 * Sign in existing user via Email/Password
 */
export async function signIn(email: string, pass: string) {
  const userCredential = await signInWithEmailAndPassword(auth, email, pass);
  return userCredential.user;
}

/**
 * Sign out
 */
export async function signOut() {
  await firebaseSignOut(auth);
}
