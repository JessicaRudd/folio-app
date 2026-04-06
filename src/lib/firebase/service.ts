import { 
  collection, 
  doc, 
  getDoc, 
  getDocs, 
  query, 
  where, 
  orderBy, 
  limit, 
  addDoc,
  serverTimestamp,
  Timestamp
} from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { db, storage } from "./client";

export interface Postcard {
  id: string;
  creatorId: string;
  title: string;
  content: string;
  imageUrl: string;
  category: string;
  location: string;
  atmosphere: string;
  createdAt: any;
  dateStr?: string;
}

export interface UserProfile {
  uid: string;
  displayName: string;
  username: string;
  photoURL: string;
  bio: string;
  stats: {
    postcards: number;
    followers: number;
    following: number;
  };
}

/**
 * Upload a file to Firebase Storage and return its public URL
 */
export async function uploadFile(file: File, userId: string): Promise<string> {
  const fileExtension = file.name.split('.').pop();
  const fileName = `${Date.now()}.${fileExtension}`;
  const storageRef = ref(storage, `postcards/${userId}/${fileName}`);
  
  await uploadBytes(storageRef, file);
  return getDownloadURL(storageRef);
}

/**
 * Fetch the latest postcards for the home feed
 */
export async function getLatestPostcards(count: number = 10): Promise<Postcard[]> {
  const postcardsRef = collection(db, "postcards");
  const q = query(postcardsRef, orderBy("createdAt", "desc"), limit(count));
  const snapshot = await getDocs(q);
  
  return snapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data()
  } as Postcard));
}

/**
 * Fetch a single postcard by ID
 */
export async function getPostcardById(id: string): Promise<Postcard | null> {
  const docRef = doc(db, "postcards", id);
  const snapshot = await getDoc(docRef);
  
  if (!snapshot.exists()) return null;
  
  return {
    id: snapshot.id,
    ...snapshot.data()
  } as Postcard;
}

/**
 * Fetch user profile by UID or Username
 */
export async function getUserProfile(uid: string): Promise<UserProfile | null> {
  const docRef = doc(db, "users", uid);
  const snapshot = await getDoc(docRef);
  
  if (!snapshot.exists()) return null;
  
  return snapshot.data() as UserProfile;
}

/**
 * Fetch postcards for a specific user
 */
export async function getUserPostcards(uid: string): Promise<Postcard[]> {
  const postcardsRef = collection(db, "postcards");
  const q = query(postcardsRef, where("creatorId", "==", uid), orderBy("createdAt", "desc"));
  const snapshot = await getDocs(q);
  
  return snapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data()
  } as Postcard));
}

/**
 * Create a new postcard
 */
export async function createPostcard(data: Omit<Postcard, "id" | "createdAt">) {
  const postcardsRef = collection(db, "postcards");
  const docRef = await addDoc(postcardsRef, {
    ...data,
    createdAt: serverTimestamp()
  });
  return docRef.id;
}
/**
 * Update user profile
 */
export async function updateUserProfile(uid: string, data: Partial<UserProfile>) {
  const userRef = doc(db, "users", uid);
  await updateDoc(userRef, data);
}
