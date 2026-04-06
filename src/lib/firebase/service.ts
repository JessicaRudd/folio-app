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
  Timestamp,
  updateDoc
} from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL, uploadBytesResumable, StorageError, UploadTaskSnapshot } from "firebase/storage";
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
  createdAt: string;
}

/**
 * Upload a file to Firebase Storage with progress tracking
 */
export async function uploadFile(
  file: File | Blob, 
  userId: string, 
  onProgress?: (progress: number) => void
): Promise<string> {
  const fileExtension = (file instanceof File ? file.name : "jpeg").split('.').pop();
  const fileName = `${Date.now()}.${fileExtension}`;
  const storageRef = ref(storage, `postcards/${userId}/${fileName}`);
  
  const uploadTask = uploadBytesResumable(storageRef, file);

  return new Promise((resolve, reject) => {
    uploadTask.on(
      "state_changed",
      (snapshot) => {
        const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
        if (onProgress) onProgress(progress);
      },
      (error) => {
        reject(error);
      },
      async () => {
        const downloadURL = await getDownloadURL(uploadTask.snapshot.ref);
        resolve(downloadURL);
      }
    );
  });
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
