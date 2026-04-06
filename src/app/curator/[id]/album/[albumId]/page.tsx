"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { TopAppBar } from "@/components/layout/TopAppBar";
import { PostcardItem } from "@/components/postcard/PostcardItem";
import {
  getAlbumById,
  getAlbumPostcards,
  getUserProfile,
  Album,
  Postcard,
  UserProfile,
} from "@/lib/firebase/service";
import { useAuth } from "@/lib/contexts/AuthContext";

function formatDate(timestamp: any) {
  if (!timestamp) return "Recent";
  const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export default function AlbumPage() {
  const { id: curatorId, albumId } = useParams<{
    id: string;
    albumId: string;
  }>();
  const { user } = useAuth();

  const isOwner = user?.uid === curatorId;

  const [album, setAlbum] = useState<Album | null>(null);
  const [postcards, setPostcards] = useState<Postcard[]>([]);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [forbidden, setForbidden] = useState(false);

  useEffect(() => {
    async function load() {
      setLoading(true);
      try {
        const [albumData, profileData] = await Promise.all([
          getAlbumById(albumId),
          getUserProfile(curatorId),
        ]);

        if (!albumData || !profileData) {
          setForbidden(true);
          return;
        }

        // Access control
        if (!albumData.isPublic && !isOwner) {
          // Personal tier: check if user is in grantedUserIds
          if (albumData.isPersonal) {
            if (!user || !albumData.grantedUserIds.includes(user.uid)) {
              setForbidden(true);
              return;
            }
          } else {
            // Private (not personal): only owner
            if (!isOwner) {
              setForbidden(true);
              return;
            }
          }
        }

        setAlbum(albumData);
        setProfile(profileData);

        const allPostcards = await getAlbumPostcards(
          curatorId,
          albumData.isDefault ? null : albumId
        );
        const visible = isOwner
          ? allPostcards
          : allPostcards.filter((p) => p.isPublic && !p.isPersonal);
        setPostcards(visible);
      } catch (e) {
        console.error(e);
        setForbidden(true);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [albumId, curatorId, isOwner, user]);

  if (loading) {
    return (
      <>
        <TopAppBar />
        <div className="p-12 max-w-6xl mx-auto">
          <div className="h-12 w-60 bg-surface-container-highest rounded animate-pulse mb-4" />
          <div className="h-6 w-80 bg-surface-container-highest rounded animate-pulse mb-16" />
          <div className="grid grid-cols-3 gap-8">
            {[0, 1, 2].map((i) => (
              <div key={i} className="aspect-[4/5] bg-surface-container-highest rounded-xl animate-pulse" />
            ))}
          </div>
        </div>
      </>
    );
  }

  if (forbidden) {
    return (
      <>
        <TopAppBar />
        <div className="p-12 max-w-6xl mx-auto text-center py-40">
          <span className="material-symbols-outlined text-6xl text-outline mb-4 block">
            lock
          </span>
          <h1 className="font-serif text-4xl italic mb-4">Private Collection</h1>
          <p className="text-outline font-light mb-8">
            This album is private. You need an invitation to view it.
          </p>
          <Link
            href="/"
            className="text-xs font-bold uppercase tracking-widest text-secondary hover:underline"
          >
            ← Back to Gallery
          </Link>
        </div>
      </>
    );
  }

  if (!album || !profile) return null;

  const privacyLabel = album.isPersonal
    ? "Personal"
    : album.isPublic
    ? "Public"
    : "Private";
  const privacyIcon = album.isPersonal
    ? "lock_person"
    : album.isPublic
    ? "public"
    : "lock";

  return (
    <>
      <TopAppBar />
      <div className="flex-1 pb-24">
        {/* Header */}
        <div className="px-12 py-16 max-w-6xl mx-auto">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-outline mb-10">
            <Link
              href={`/curator/${curatorId}`}
              className="hover:text-on-surface transition-colors"
            >
              {profile.displayName}
            </Link>
            <span>/</span>
            <span className="text-on-surface">{album.title}</span>
          </nav>

          <div className="flex items-end justify-between mb-6">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <span className="material-symbols-outlined text-outline">
                  {album.isDefault ? "yard" : "photo_album"}
                </span>
                <h1 className="font-serif text-5xl italic text-on-surface">
                  {album.title}
                </h1>
              </div>
              {album.description && (
                <p className="text-on-surface-variant font-light text-lg max-w-xl">
                  {album.description}
                </p>
              )}
            </div>

            <div className="flex items-center gap-4 pb-2">
              <div
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-[10px] uppercase tracking-widest font-bold ${
                  album.isPublic
                    ? "bg-secondary/20 text-secondary"
                    : "bg-surface-container-highest text-outline"
                }`}
              >
                <span className="material-symbols-outlined text-xs">
                  {privacyIcon}
                </span>
                {privacyLabel}
              </div>
              <span className="text-[10px] uppercase tracking-widest text-outline">
                {postcards.length} postcards
              </span>
            </div>
          </div>

          <div className="w-full h-px bg-outline-variant/20 mb-12" />

          {/* Postcard Grid */}
          <div className="grid grid-cols-12 gap-8">
            {postcards.length > 0 ? (
              postcards.map((post, index) => (
                <PostcardItem
                  key={post.id}
                  id={post.id}
                  title={post.title}
                  category={(post.category || "General").toUpperCase()}
                  date={formatDate(post.createdAt)}
                  imageSrc={post.imageUrl}
                  imageAlt={post.title}
                  postmark={(post.location || "Folio Archive").split(",")[0]}
                  aspectRatio="aspect-[4/5]"
                  colSpan="col-span-12 md:col-span-6 lg:col-span-4"
                  customClasses={index % 3 === 1 ? "md:translate-y-12" : ""}
                />
              ))
            ) : (
              <div className="col-span-12 py-20 text-center">
                <p className="text-outline font-serif italic text-xl mb-4">
                  {isOwner ? "This album is empty." : "Nothing public in this album yet."}
                </p>
                {isOwner && (
                  <Link
                    href="/creator"
                    className="text-xs font-bold uppercase tracking-widest text-secondary hover:underline"
                  >
                    Add a postcard →
                  </Link>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
