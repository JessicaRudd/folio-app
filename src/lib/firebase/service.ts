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
  isPublic: boolean;        // Default false
  isPersonal: boolean;      // Default false; overrides isPublic
  albumId: string | null;   // null = "Loose Leaves" (unorganized)
  personalToken?: string;   // UUID for /v/{token} personal sharing
  grantedUserIds: string[]; // UIDs with explicit personal access
  likesCount: number;
  commentCount: number;
}

export interface Album {
  id: string;
  creatorId: string;
  title: string;
  description?: string;
  coverImageUrl?: string;
  isDefault: boolean;       // true = "Loose Leaves" auto-album
  isPublic: boolean;        // ALWAYS false by default, even for public profiles
  isPersonal: boolean;      // Default false
  personalToken?: string;   // UUID for /v/{token} personal sharing
  grantedUserIds: string[]; // UIDs with explicit personal access
  postcardCount: number;
  createdAt: any;
  updatedAt: any;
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
export async function createPostcard(
  data: Omit<Postcard, "id" | "createdAt" | "likesCount" | "commentCount" | "personalToken" | "grantedUserIds">
) {
  const postcardsRef = collection(db, "postcards");
  const docRef = await addDoc(postcardsRef, {
    ...data,
    albumId: data.albumId ?? null,
    isPersonal: data.isPersonal ?? false,
    grantedUserIds: [],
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
}// ===== ALBUM FUNCTIONS =====

/**
 * Generate a UUID token for personal/private sharing links
 */
export function generateToken(): string {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  // Fallback for environments without crypto.randomUUID
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

/**
 * Create a new album. Albums are ALWAYS private by default.
 */
export async function createAlbum(
  data: Pick<Album, "creatorId" | "title"> & Partial<Pick<Album, "description" | "isDefault">>
): Promise<Album> {
  const albumsRef = collection(db, "albums");
  const docRef = await addDoc(albumsRef, {
    creatorId: data.creatorId,
    title: data.title,
    description: data.description ?? "",
    coverImageUrl: "",
    isDefault: data.isDefault ?? false,
    isPublic: false,   // ALWAYS private by default
    isPersonal: false,
    grantedUserIds: [],
    postcardCount: 0,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
  const newDoc = await getDoc(docRef);
  return { id: docRef.id, ...newDoc.data() } as Album;
}

/**
 * Get or auto-create the "Loose Leaves" default album for a curator.
 * Called when a user first publishes a postcard without selecting an album.
 */
export async function getOrCreateLooseLeavesAlbum(uid: string): Promise<Album> {
  const albumsRef = collection(db, "albums");
  const q = query(
    albumsRef,
    where("creatorId", "==", uid),
    where("isDefault", "==", true),
    limit(1)
  );
  const snapshot = await getDocs(q);

  if (!snapshot.empty) {
    return { id: snapshot.docs[0].id, ...snapshot.docs[0].data() } as Album;
  }

  // Create it if it doesn't exist
  return createAlbum({ creatorId: uid, title: "Loose Leaves", isDefault: true });
}

/**
 * Fetch all albums for a curator, ordered by default first, then creation date.
 * Visibility filtering is caller's responsibility (owner sees all, visitors see only public).
 */
export async function getUserAlbums(uid: string): Promise<Album[]> {
  const albumsRef = collection(db, "albums");
  const q = query(
    albumsRef,
    where("creatorId", "==", uid),
    orderBy("createdAt", "asc")
  );
  const snapshot = await getDocs(q);
  const albums = snapshot.docs.map(d => ({ id: d.id, ...d.data() } as Album));
  // Ensure Loose Leaves / default album is always first
  return [
    ...albums.filter(a => a.isDefault),
    ...albums.filter(a => !a.isDefault),
  ];
}

/**
 * Fetch a single album by ID
 */
export async function getAlbumById(albumId: string): Promise<Album | null> {
  const docRef = doc(db, "albums", albumId);
  const snapshot = await getDoc(docRef);
  if (!snapshot.exists()) return null;
  return { id: snapshot.id, ...snapshot.data() } as Album;
}

/**
 * Fetch all postcards in a specific album.
 * Pass albumId = null to fetch "Loose Leaves" (uncategorized) postcards.
 */
export async function getAlbumPostcards(
  creatorId: string,
  albumId: string | null
): Promise<Postcard[]> {
  const postcardsRef = collection(db, "postcards");
  const q = query(
    postcardsRef,
    where("creatorId", "==", creatorId),
    where("albumId", "==", albumId),  // null matches null
    orderBy("createdAt", "desc")
  );
  const snapshot = await getDocs(q);
  return snapshot.docs.map(d => ({ id: d.id, ...d.data() } as Postcard));
}

/**
 * Move a postcard to a different album (or back to Loose Leaves with null).
 */
export async function addPostcardToAlbum(
  postcardId: string,
  albumId: string | null
): Promise<void> {
  const postcardRef = doc(db, "postcards", postcardId);
  await updateDoc(postcardRef, { albumId });
}

/**
 * Update an album's metadata
 */
export async function updateAlbum(
  albumId: string,
  data: Partial<Pick<Album, "title" | "description" | "coverImageUrl" | "isPublic" | "isPersonal">>
): Promise<void> {
  const albumRef = doc(db, "albums", albumId);
  await updateDoc(albumRef, { ...data, updatedAt: serverTimestamp() });
}

/**
 * Grant personal access to a postcard or album by UID.
 * V2 will resolve email/username to UID via an API route.
 */
export async function grantPersonalAccess(
  targetId: string,
  collectionName: "postcards" | "albums",
  uid: string
): Promise<void> {
  const ref = doc(db, collectionName, targetId);
  const snapshot = await getDoc(ref);
  if (!snapshot.exists()) return;

  const current: string[] = snapshot.data().grantedUserIds ?? [];
  if (!current.includes(uid)) {
    await updateDoc(ref, { grantedUserIds: [...current, uid] });
  }
}

/**
 * Revoke personal access from a postcard or album for a specific UID.
 */
export async function revokePersonalAccess(
  targetId: string,
  collectionName: "postcards" | "albums",
  uid: string
): Promise<void> {
  const ref = doc(db, collectionName, targetId);
  const snapshot = await getDoc(ref);
  if (!snapshot.exists()) return;

  const current: string[] = snapshot.data().grantedUserIds ?? [];
  await updateDoc(ref, { grantedUserIds: current.filter(id => id !== uid) });
}

/**
 * Generate and store a personal sharing token on an album or postcard.
 * Returns the token (used to build the /v/{token} URL).
 */
export async function generateAndStorePersonalToken(
  targetId: string,
  collectionName: "postcards" | "albums"
): Promise<string> {
  const token = generateToken();
  const ref = doc(db, collectionName, targetId);
  await updateDoc(ref, { personalToken: token });
  return token;
}
