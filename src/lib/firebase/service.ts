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
  setDoc,
  deleteDoc,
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
  isPublic: boolean; // Default to false
  likesCount: number;
  commentCount: number;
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
  isPublic: boolean; // Default to false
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
 * Fetch the latest PUBLIC postcards (Discovery Feed)
 * Prioritizes recent content (last 30 days) sorted by likesCount
 */
export async function getDiscoveryFeed(count: number = 20): Promise<Postcard[]> {
  const postcardsRef = collection(db, "postcards");
  const thirtyDaysAgo = Timestamp.fromDate(new Date(Date.now() - 30 * 24 * 60 * 60 * 1000));
  
  // Recent public postcards sorted by likes (most engaged first)
  const q = query(
    postcardsRef, 
    where("isPublic", "==", true),
    where("createdAt", ">=", thirtyDaysAgo),
    orderBy("createdAt", "desc"),
    orderBy("likesCount", "desc"),
    limit(count)
  );
  const snapshot = await getDocs(q);
  
  return snapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data()
  } as Postcard));
}

/**
 * Fetch followed user IDs for a given curator
 */
export async function getFollowedUserIds(uid: string): Promise<string[]> {
  const followingRef = collection(db, "users", uid, "following");
  const snapshot = await getDocs(followingRef);
  return snapshot.docs.map(doc => doc.id);
}

/**
 * Check if a user is following another user
 */
export async function isFollowing(followerId: string, targetId: string): Promise<boolean> {
  const followDocRef = doc(db, "users", followerId, "following", targetId);
  const snapshot = await getDoc(followDocRef);
  return snapshot.exists();
}

/**
 * Toggle follow status for a curator.
 * Works for both public AND private profiles — private profiles
 * can be followed via invite link regardless of public status.
 */
export async function toggleFollow(followerId: string, targetId: string, currentlyFollowing: boolean) {
  const followDocRef = doc(db, "users", followerId, "following", targetId);

  if (currentlyFollowing) {
    await deleteDoc(followDocRef);
  } else {
    // Store follow relationship — works even for private profiles
    await setDoc(followDocRef, { followedAt: serverTimestamp() });
  }
}

/**
 * Fetch the personalized Home Feed for a logged-in user
 * Includes: Self + Following
 */
export async function getHomeFeed(uid: string): Promise<Postcard[]> {
  const followedIds = await getFollowedUserIds(uid);
  const creatorIds = [uid, ...followedIds].slice(0, 30); // Firestore 'in' limit

  const postcardsRef = collection(db, "postcards");
  const q = query(
    postcardsRef, 
    where("creatorId", "in", creatorIds), 
    orderBy("createdAt", "desc"), 
    limit(20)
  );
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
export async function createPostcard(data: Omit<Postcard, "id" | "createdAt" | "likesCount" | "commentCount">) {
  const postcardsRef = collection(db, "postcards");
  const docRef = await addDoc(postcardsRef, {
    ...data,
    likesCount: 0,
    commentCount: 0,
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

/**
 * Get public curators that the current user does NOT follow.
 * Used for the main "discover curators" section on the Explore page.
 */
export async function getPublicCuratorsNotFollowing(
  currentUid: string | null,
  count: number = 10
): Promise<UserProfile[]> {
  const usersRef = collection(db, "users");
  const q = query(usersRef, where("isPublic", "==", true), limit(count + 5));
  const snapshot = await getDocs(q);

  let curators = snapshot.docs
    .map(d => ({ uid: d.id, ...d.data() } as UserProfile))
    .filter(u => u.uid !== currentUid);

  if (currentUid) {
    const followedIds = await getFollowedUserIds(currentUid);
    const followedSet = new Set(followedIds);
    curators = curators.filter(u => !followedSet.has(u.uid));
  }

  return curators.slice(0, count);
}

/**
 * Get Active Circle — public curators with high recent activity.
 * Defined as: public + has posted in last 14 days (approximated via likesCount sort).
 * Future: weight by recent postcard count.
 */
export async function getActiveCircleCurators(count: number = 6): Promise<UserProfile[]> {
  const usersRef = collection(db, "users");
  const q = query(
    usersRef,
    where("isPublic", "==", true),
    orderBy("stats.postcards", "desc"),
    limit(count)
  );
  const snapshot = await getDocs(q);
  return snapshot.docs.map(d => ({ uid: d.id, ...d.data() } as UserProfile));
}

/**
 * Get New Perspectives — public curators with similar aesthetic.
 * Currently returns recent public curators as a placeholder.
 * Future: integrate AI embedding similarity matching.
 */
export async function getNewPerspectivesCurators(
  currentUid: string | null,
  count: number = 8
): Promise<UserProfile[]> {
  const usersRef = collection(db, "users");
  const q = query(
    usersRef,
    where("isPublic", "==", true),
    limit(count + 5)
  );
  const snapshot = await getDocs(q);

  return snapshot.docs
    .map(d => ({ uid: d.id, ...d.data() } as UserProfile))
    .filter(u => u.uid !== currentUid)
    .slice(0, count);
}
