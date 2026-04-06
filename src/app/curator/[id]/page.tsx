"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { TopAppBar } from "@/components/layout/TopAppBar";
import { PostcardItem } from "@/components/postcard/PostcardItem";
import {
  getUserProfile,
  getUserAlbums,
  getAlbumPostcards,
  toggleFollow,
  isFollowing as checkIsFollowing,
  UserProfile,
  Album,
  Postcard,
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

export default function CuratorProfilePage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { user } = useAuth();

  const isOwner = user?.uid === id;

  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [albums, setAlbums] = useState<Album[]>([]);
  const [postcards, setPostcards] = useState<Postcard[]>([]);
  const [activeAlbumId, setActiveAlbumId] = useState<string | null>(null); // null = Loose Leaves
  const [following, setFollowing] = useState(false);
  const [followLoading, setFollowLoading] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    async function load() {
      setLoading(true);
      try {
        const [profileData, albumsData] = await Promise.all([
          getUserProfile(id),
          getUserAlbums(id),
        ]);
        if (!profileData) {
          router.replace("/404");
          return;
        }
        setProfile(profileData);

        // Visitors only see public albums; owner sees all
        const visibleAlbums = isOwner
          ? albumsData
          : albumsData.filter((a) => a.isPublic);
        setAlbums(visibleAlbums);

        // Load postcards for the first tab (Loose Leaves = null)
        const initialAlbumId =
          visibleAlbums.find((a) => a.isDefault)?.id ?? null;
        await loadPostcards(id, null); // always start on Loose Leaves
        setActiveAlbumId(null);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [id, isOwner]);

  // Check follow state
  useEffect(() => {
    if (!user || isOwner) return;
    checkIsFollowing(user.uid, id).then(setFollowing);
  }, [user, id, isOwner]);

  async function loadPostcards(curatorId: string, albumId: string | null) {
    const data = await getAlbumPostcards(curatorId, albumId);
    // Visitors only see public postcards
    const visible = isOwner ? data : data.filter((p) => p.isPublic && !p.isPersonal);
    setPostcards(visible);
  }

  async function handleTabChange(album: Album | null) {
    const albumId = album === null ? null : album.isDefault ? null : album.id;
    setActiveAlbumId(albumId);
    await loadPostcards(id, albumId);
  }

  const handleFollow = async () => {
    if (!user) { router.push("/login"); return; }
    setFollowLoading(true);
    await toggleFollow(user.uid, id, following);
    setFollowing(!following);
    setFollowLoading(false);
  };

  if (loading) {
    return (
      <>
        <TopAppBar />
        <div className="flex-1 min-w-0 pb-24">
          <div className="h-[614px] bg-surface-container-low animate-pulse" />
          <div className="max-w-6xl mx-auto px-6 mt-8 space-y-6">
            <div className="h-16 w-80 bg-surface-container-highest rounded animate-pulse" />
            <div className="h-6 w-96 bg-surface-container-highest rounded animate-pulse" />
          </div>
        </div>
      </>
    );
  }

  if (!profile) return null;

  // Build tab list: Loose Leaves tab + named albums (non-default)
  const looseLeavesTab = albums.find((a) => a.isDefault) ?? null;
  const namedAlbums = albums.filter((a) => !a.isDefault);

  return (
    <>
      <TopAppBar />
      <div className="flex-1 min-w-0 pb-24">
        {/* Hero */}
        <section className="relative h-[614px] overflow-hidden bg-surface-container-low">
          <img
            alt={profile.bio}
            className="w-full h-full object-cover grayscale opacity-90 transition-all duration-700 hover:grayscale-0"
            src={
              postcards[0]?.imageUrl ||
              profile.photoURL ||
              "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2000&auto=format&fit=crop"
            }
          />
          <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent" />
        </section>

        <section className="max-w-6xl mx-auto px-6 -mt-32 relative z-10">
          {/* Profile Header */}
          <div className="flex flex-col md:flex-row justify-between items-end gap-8 pb-12">
            <div className="flex-1 space-y-6">
              <h1 className="text-6xl lg:text-[4.5rem] font-serif text-on-surface leading-tight tracking-tight">
                {profile.displayName}
              </h1>
              {profile.bio && (
                <p className="max-w-md text-xl font-serif italic text-on-surface-variant leading-relaxed">
                  &quot;{profile.bio}&quot;
                </p>
              )}
              <div className="flex gap-8 items-center pt-2">
                <div className="flex flex-col">
                  <span className="text-2xl font-serif text-on-surface">
                    {postcards.length || profile.stats?.postcards || 0}
                  </span>
                  <span className="text-[10px] uppercase tracking-widest font-label text-on-surface/50">
                    Postcards
                  </span>
                </div>
                <div className="flex flex-col">
                  <span className="text-2xl font-serif text-on-surface">
                    {profile.stats?.followers ?? 0}
                  </span>
                  <span className="text-[10px] uppercase tracking-widest font-label text-on-surface/50">
                    Followers
                  </span>
                </div>
                {/* Privacy badge for owner */}
                {isOwner && (
                  <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-[10px] uppercase tracking-widest font-bold ${
                    profile.isPublic
                      ? "bg-secondary/20 text-secondary"
                      : "bg-surface-container-highest text-outline"
                  }`}>
                    <span className="material-symbols-outlined text-xs">
                      {profile.isPublic ? "public" : "lock"}
                    </span>
                    {profile.isPublic ? "Public Profile" : "Private Profile"}
                  </div>
                )}
              </div>
            </div>

            <div className="flex gap-4 pb-4">
              {isOwner ? (
                <Link
                  href="/settings"
                  className="px-8 py-3 bg-surface-container-high text-on-surface text-sm font-label font-medium rounded-full hover:bg-surface-container-highest transition-colors flex items-center gap-2"
                >
                  <span className="material-symbols-outlined text-sm">settings</span>
                  Edit Profile
                </Link>
              ) : (
                <>
                  <button
                    onClick={handleFollow}
                    disabled={followLoading}
                    className="px-8 py-3 bg-on-background text-surface text-sm font-label font-medium rounded-full hover:opacity-90 transition-opacity shadow-lg"
                  >
                    {followLoading ? "..." : following ? "Following" : "Follow"}
                  </button>
                  <Link
                    href={`/messages?to=${id}`}
                    className="px-8 py-3 bg-surface-container-high text-on-surface text-sm font-label font-medium rounded-full hover:bg-surface-container-highest transition-colors"
                  >
                    Message
                  </Link>
                </>
              )}
            </div>
          </div>

          {/* Album Tabs */}
          <div className="py-8">
            <div className="flex items-center gap-2 overflow-x-auto pb-4 border-b border-outline-variant/20 mb-10">
              {/* Loose Leaves tab */}
              <button
                onClick={() => handleTabChange(null)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-[10px] uppercase tracking-widest font-bold whitespace-nowrap transition-all flex-shrink-0 ${
                  activeAlbumId === null
                    ? "bg-on-background text-surface"
                    : "bg-surface-container-highest/40 text-outline hover:text-on-surface"
                }`}
              >
                <span className="material-symbols-outlined text-sm">yard</span>
                Loose Leaves
              </button>

              {/* Named album tabs */}
              {namedAlbums.map((album) => (
                <button
                  key={album.id}
                  onClick={() => handleTabChange(album)}
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-[10px] uppercase tracking-widest font-bold whitespace-nowrap transition-all flex-shrink-0 ${
                    activeAlbumId === album.id
                      ? "bg-on-background text-surface"
                      : "bg-surface-container-highest/40 text-outline hover:text-on-surface"
                  }`}
                >
                  <span className="material-symbols-outlined text-sm">photo_album</span>
                  {album.title}
                  {/* Owner: show privacy badge on album */}
                  {isOwner && (
                    <span className={`ml-1 ${album.isPublic ? "text-secondary" : "text-outline/60"}`}>
                      <span className="material-symbols-outlined text-xs">
                        {album.isPersonal ? "lock_person" : album.isPublic ? "public" : "lock"}
                      </span>
                    </span>
                  )}
                </button>
              ))}

              {/* Owner: Add new album CTA */}
              {isOwner && (
                <Link
                  href="/creator"
                  className="flex items-center gap-1.5 px-4 py-2.5 rounded-full text-[10px] uppercase tracking-widest font-bold whitespace-nowrap text-outline border border-dashed border-outline-variant/40 hover:border-outline hover:text-on-surface transition-all flex-shrink-0"
                >
                  <span className="material-symbols-outlined text-sm">add</span>
                  New Postcard
                </Link>
              )}
            </div>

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
                    {isOwner
                      ? "This collection is empty. Start curating."
                      : "Nothing public here yet."}
                  </p>
                  {isOwner && (
                    <Link
                      href="/creator"
                      className="text-xs font-bold uppercase tracking-widest text-secondary hover:underline"
                    >
                      Create your first postcard →
                    </Link>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Footer */}
          <div className="py-24 text-center">
            <span className="w-12 h-12 inline-flex items-center justify-center rounded-full bg-surface-container-low">
              <span className="material-symbols-outlined text-secondary opacity-30">
                filter_vintage
              </span>
            </span>
            <p className="mt-4 text-[10px] uppercase tracking-[0.2em] font-label text-on-surface/30">
              End of Curator&apos;s Folio
            </p>
          </div>
        </section>
      </div>
    </>
  );
}
