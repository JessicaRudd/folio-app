"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { TopAppBar } from "@/components/layout/TopAppBar";
import { PostcardItem } from "@/components/postcard/PostcardItem";
import { collection, getDocs, query, where, limit } from "firebase/firestore";
import { db } from "@/lib/firebase/client";
import { useAuth } from "@/lib/contexts/AuthContext";
import { Postcard, Album } from "@/lib/firebase/service";

/**
 * Personal token resolver — /v/[token]
 *
 * Resolves a personalToken from either the `albums` or `postcards` collection
 * and renders the matched content if the current user has access.
 *
 * Access rules:
 *  - Owner always has access
 *  - Authenticated user in grantedUserIds has access
 *  - Otherwise: show a "Request Access" screen
 */
export default function TokenResolverPage() {
  const { token } = useParams<{ token: string }>();
  const { user } = useAuth();

  type ResolvedType = "album" | "postcard" | "not_found" | "access_denied";

  const [status, setStatus] = useState<"loading" | ResolvedType>("loading");
  const [album, setAlbum] = useState<Album | null>(null);
  const [postcard, setPostcard] = useState<Postcard | null>(null);

  useEffect(() => {
    if (!token) return;

    async function resolve() {
      setStatus("loading");
      try {
        // 1. Search albums
        const albumQ = query(
          collection(db, "albums"),
          where("personalToken", "==", token),
          limit(1)
        );
        const albumSnap = await getDocs(albumQ);

        if (!albumSnap.empty) {
          const doc = albumSnap.docs[0];
          const data = { id: doc.id, ...doc.data() } as Album;

          // Access check
          const isOwner = user?.uid === data.creatorId;
          const isGranted = user && data.grantedUserIds?.includes(user.uid);

          if (!isOwner && !isGranted) {
            setStatus("access_denied");
            return;
          }

          setAlbum(data);
          setStatus("album");
          return;
        }

        // 2. Search postcards
        const postcardQ = query(
          collection(db, "postcards"),
          where("personalToken", "==", token),
          limit(1)
        );
        const postcardSnap = await getDocs(postcardQ);

        if (!postcardSnap.empty) {
          const doc = postcardSnap.docs[0];
          const data = { id: doc.id, ...doc.data() } as Postcard;

          const isOwner = user?.uid === data.creatorId;
          const isGranted = user && data.grantedUserIds?.includes(user.uid);

          if (!isOwner && !isGranted) {
            setStatus("access_denied");
            return;
          }

          setPostcard(data);
          setStatus("postcard");
          return;
        }

        setStatus("not_found");
      } catch (e) {
        console.error("Token resolve error:", e);
        setStatus("not_found");
      }
    }

    resolve();
  }, [token, user]);

  // ─── States ───

  if (status === "loading") {
    return (
      <>
        <TopAppBar />
        <div className="flex items-center justify-center min-h-[60vh]">
          <p className="font-serif italic text-outline text-2xl animate-pulse">
            Resolving your invitation...
          </p>
        </div>
      </>
    );
  }

  if (status === "not_found") {
    return (
      <>
        <TopAppBar />
        <div className="p-12 text-center py-40">
          <span className="material-symbols-outlined text-6xl text-outline mb-4 block">
            link_off
          </span>
          <h1 className="font-serif text-4xl italic mb-4">Link Not Found</h1>
          <p className="text-outline font-light">
            This link may have expired or been revoked.
          </p>
          <Link
            href="/"
            className="mt-8 inline-block text-xs font-bold uppercase tracking-widest text-secondary hover:underline"
          >
            ← Back to Gallery
          </Link>
        </div>
      </>
    );
  }

  if (status === "access_denied") {
    return (
      <>
        <TopAppBar />
        <div className="p-12 text-center py-40">
          <span className="material-symbols-outlined text-6xl text-outline mb-4 block">
            lock_person
          </span>
          <h1 className="font-serif text-4xl italic mb-4">Access Restricted</h1>
          <p className="text-outline font-light max-w-sm mx-auto">
            {user
              ? "You haven't been granted access to this collection. Ask the curator to add your account."
              : "Sign in first to check if you have been granted access."}
          </p>
          {!user && (
            <Link
              href="/login"
              className="mt-8 inline-flex items-center gap-2 px-8 py-3 bg-on-background text-surface rounded-full text-sm font-medium hover:opacity-90 transition-opacity"
            >
              Sign in
            </Link>
          )}
          <Link
            href="/"
            className="mt-4 block text-xs font-bold uppercase tracking-widest text-outline hover:text-on-surface transition-colors"
          >
            ← Back to Gallery
          </Link>
        </div>
      </>
    );
  }

  // ─── Album resolved ───
  if (status === "album" && album) {
    return (
      <>
        <TopAppBar />
        <div className="p-12 max-w-6xl mx-auto">
          <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-outline mb-10">
            <span className="material-symbols-outlined text-sm">lock_person</span>
            Personal Collection
          </div>
          <h1 className="font-serif text-5xl italic mb-4">{album.title}</h1>
          {album.description && (
            <p className="text-on-surface-variant font-light text-lg mb-12">
              {album.description}
            </p>
          )}
          <Link
            href={`/curator/${album.creatorId}/album/${album.id}`}
            className="inline-flex items-center gap-2 px-8 py-3 bg-on-background text-surface rounded-full text-sm font-medium hover:opacity-90 transition-opacity"
          >
            <span className="material-symbols-outlined text-sm">
              collections_bookmark
            </span>
            View Full Album
          </Link>
        </div>
      </>
    );
  }

  // ─── Postcard resolved ───
  if (status === "postcard" && postcard) {
    return (
      <>
        <TopAppBar />
        <div className="p-12 max-w-6xl mx-auto">
          <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-outline mb-10">
            <span className="material-symbols-outlined text-sm">lock_person</span>
            Personal Postcard
          </div>
          <div className="grid grid-cols-12 gap-8">
            <PostcardItem
              id={postcard.id}
              title={postcard.title}
              category={(postcard.category || "General").toUpperCase()}
              date="Personal"
              imageSrc={postcard.imageUrl}
              imageAlt={postcard.title}
              postmark={(postcard.location || "Folio").split(",")[0]}
              aspectRatio="aspect-[4/5]"
              colSpan="col-span-12 md:col-span-6 lg:col-span-5"
            />
          </div>
        </div>
      </>
    );
  }

  return null;
}
