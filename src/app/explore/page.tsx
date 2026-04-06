"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { TopAppBar } from "@/components/layout/TopAppBar";
import {
  getActiveCircleCurators,
  getNewPerspectivesCurators,
  getPublicCuratorsNotFollowing,
  toggleFollow,
  isFollowing,
  UserProfile,
} from "@/lib/firebase/service";
import { useAuth } from "@/lib/contexts/AuthContext";
import { useRouter } from "next/navigation";

function CuratorAvatar({ profile }: { profile: UserProfile }) {
  const initials = (profile.displayName || "?")
    .split(" ")
    .map((w) => w[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
  return profile.photoURL ? (
    <img
      src={profile.photoURL}
      alt={profile.displayName}
      className="w-full h-full object-cover"
    />
  ) : (
    <div className="w-full h-full flex items-center justify-center bg-surface-container-highest font-serif text-on-surface-variant text-lg font-bold">
      {initials}
    </div>
  );
}

function FollowButton({
  targetUid,
  currentUid,
  compact = false,
}: {
  targetUid: string;
  currentUid: string | null;
  compact?: boolean;
}) {
  const [following, setFollowing] = useState(false);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  useEffect(() => {
    if (!currentUid) return;
    isFollowing(currentUid, targetUid).then(setFollowing);
  }, [currentUid, targetUid]);

  const handleToggle = async () => {
    if (!currentUid) {
      router.push("/login");
      return;
    }
    setLoading(true);
    await toggleFollow(currentUid, targetUid, following);
    setFollowing(!following);
    setLoading(false);
  };

  if (compact) {
    return (
      <button
        onClick={handleToggle}
        disabled={loading}
        className={`w-full py-2 text-[10px] font-bold uppercase tracking-widest rounded-full transition-all ${
          following
            ? "bg-surface-container-highest text-outline border border-outline-variant/20 hover:bg-error/10 hover:text-error hover:border-error/20"
            : "bg-secondary text-surface hover:opacity-90"
        }`}
      >
        {loading ? "..." : following ? "Following" : "Follow"}
      </button>
    );
  }

  return (
    <button
      onClick={handleToggle}
      disabled={loading}
      className={`px-6 py-2 text-xs font-medium rounded-full uppercase tracking-widest transition-all ${
        following
          ? "border border-outline-variant text-outline hover:bg-error/10 hover:text-error hover:border-error/30"
          : "border border-outline-variant text-on-surface-variant hover:bg-surface-container-highest"
      }`}
    >
      {loading ? "..." : following ? "Following" : "Follow"}
    </button>
  );
}

// Skeleton loader for curator cards
function CuratorSkeleton() {
  return (
    <div className="animate-pulse">
      <div className="aspect-square rounded-full bg-surface-container-highest mb-6" />
      <div className="h-4 bg-surface-container-highest rounded w-3/4 mx-auto mb-2" />
      <div className="h-3 bg-surface-container-highest rounded w-1/2 mx-auto" />
    </div>
  );
}

export default function ExplorePage() {
  const { user } = useAuth();
  const router = useRouter();

  const [discover, setDiscover] = useState<UserProfile[]>([]);
  const [activeCircle, setActiveCircle] = useState<UserProfile[]>([]);
  const [newPerspectives, setNewPerspectives] = useState<UserProfile[]>([]);
  const [loading, setLoading] = useState(true);

  // Featured curator — first from discover list
  const featured = discover[0] ?? null;
  const secondary = discover.slice(1, 3);

  useEffect(() => {
    async function load() {
      setLoading(true);
      try {
        const [discoverData, activeData, perspectivesData] = await Promise.all([
          getPublicCuratorsNotFollowing(user?.uid ?? null, 10),
          getActiveCircleCurators(6),
          getNewPerspectivesCurators(user?.uid ?? null, 8),
        ]);
        setDiscover(discoverData);
        setActiveCircle(activeData);
        setNewPerspectives(perspectivesData);
      } catch (err) {
        console.error("Explore page load error:", err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [user?.uid]);

  return (
    <>
      <TopAppBar />
      <div className="p-12">
        {/* Header */}
        <section className="mb-16">
          <h1 className="font-serif text-6xl md:text-8xl text-on-surface tracking-tighter mb-4 leading-none italic">
            Explore
          </h1>
          <p className="text-on-surface-variant font-light text-lg max-w-xl">
            Discover curators you haven't met yet. Follow the ones whose visual
            language speaks to you.
          </p>
        </section>

        {/* Featured Discover Section */}
        {!loading && discover.length === 0 ? (
          <section className="mb-24 py-20 text-center">
            <p className="font-serif italic text-2xl text-outline">
              No new public curators to discover yet.
            </p>
            <p className="text-sm text-outline mt-2">
              Check back soon as the community grows.
            </p>
          </section>
        ) : (
          <section className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-24">
            {/* Featured Large Card */}
            <div className="md:col-span-7 group">
              <div className="bg-surface-container-low rounded-xl overflow-hidden p-8 transition-all hover:bg-surface-container duration-500 h-full">
                {loading || !featured ? (
                  <div className="flex gap-8 animate-pulse">
                    <div className="w-1/2 aspect-[4/5] bg-surface-container-highest rounded-lg" />
                    <div className="w-1/2 space-y-4 py-4">
                      <div className="h-3 bg-surface-container-highest rounded w-1/3" />
                      <div className="h-8 bg-surface-container-highest rounded w-2/3" />
                      <div className="h-4 bg-surface-container-highest rounded w-full" />
                      <div className="h-4 bg-surface-container-highest rounded w-3/4" />
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col md:flex-row gap-8 items-stretch h-full">
                    {/* Portrait */}
                    <Link
                      href={`/curator/${featured.uid}`}
                      className="w-full md:w-1/2 aspect-[4/5] overflow-hidden rounded-lg block"
                    >
                      <div className="w-full h-full overflow-hidden group/img">
                        {featured.photoURL ? (
                          <img
                            className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                            src={featured.photoURL}
                            alt={featured.displayName}
                          />
                        ) : (
                          <div className="w-full h-full bg-surface-container-highest flex items-center justify-center font-serif text-6xl text-on-surface-variant/30">
                            {(featured.displayName || "?")[0]}
                          </div>
                        )}
                      </div>
                    </Link>
                    {/* Info */}
                    <div className="w-full md:w-1/2 flex flex-col justify-between py-4">
                      <div>
                        <span className="font-sans text-[10px] uppercase tracking-widest text-outline block mb-2">
                          Public Curator
                        </span>
                        <Link href={`/curator/${featured.uid}`}>
                          <h3 className="font-serif text-4xl mb-4 hover:text-secondary transition-colors">
                            {featured.displayName || "Anonymous"}
                          </h3>
                        </Link>
                        {featured.bio && (
                          <p className="text-on-surface-variant text-sm leading-relaxed mb-6 italic">
                            &quot;{featured.bio}&quot;
                          </p>
                        )}
                        <div className="flex gap-2 mb-8 flex-wrap">
                          {[
                            `${featured.stats?.postcards ?? 0} postcards`,
                            `${featured.stats?.followers ?? 0} followers`,
                          ].map((tag) => (
                            <span
                              key={tag}
                              className="px-3 py-1 bg-surface-container-highest text-[10px] rounded-full uppercase tracking-tighter text-on-surface-variant"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="flex gap-4">
                        <Link
                          href={`/messages?to=${featured.uid}`}
                          className="px-6 py-2 bg-on-background text-surface text-xs font-medium rounded-full uppercase tracking-widest hover:opacity-90 transition-opacity"
                        >
                          Message
                        </Link>
                        <FollowButton
                          targetUid={featured.uid}
                          currentUid={user?.uid ?? null}
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Secondary Cards */}
            <div className="md:col-span-5 flex flex-col gap-8">
              {loading
                ? [0, 1].map((i) => (
                    <div
                      key={i}
                      className="bg-surface-container-low rounded-xl p-6 flex items-center gap-6 flex-1 animate-pulse"
                    >
                      <div className="h-24 w-24 flex-shrink-0 rounded-full bg-surface-container-highest" />
                      <div className="flex-1 space-y-3">
                        <div className="h-5 bg-surface-container-highest rounded w-3/4" />
                        <div className="h-3 bg-surface-container-highest rounded w-1/2" />
                        <div className="h-3 bg-surface-container-highest rounded w-1/4" />
                      </div>
                    </div>
                  ))
                : secondary.map((curator) => (
                    <div
                      key={curator.uid}
                      className="bg-surface-container-low rounded-xl p-6 flex flex-col lg:flex-row items-center lg:items-start text-center lg:text-left gap-6 flex-1 justify-center"
                    >
                      <Link
                        href={`/curator/${curator.uid}`}
                        className="h-24 w-24 flex-shrink-0 rounded-full overflow-hidden border-2 border-surface block"
                      >
                        <div className="w-full h-full transition-all duration-500 hover:opacity-80">
                          <CuratorAvatar profile={curator} />
                        </div>
                      </Link>
                      <div className="flex-1 flex flex-col justify-center h-full">
                        <Link href={`/curator/${curator.uid}`}>
                          <h4 className="font-serif text-2xl mb-1 hover:text-secondary transition-colors">
                            {curator.displayName || "Anonymous"}
                          </h4>
                        </Link>
                        {curator.bio && (
                          <p className="text-on-surface-variant text-xs mb-3 italic uppercase tracking-wide line-clamp-1">
                            {curator.bio}
                          </p>
                        )}
                        <FollowButton
                          targetUid={curator.uid}
                          currentUid={user?.uid ?? null}
                        />
                      </div>
                    </div>
                  ))}
            </div>
          </section>
        )}

        {/* Active Circle */}
        <section className="mb-24">
          <div className="flex justify-between items-end mb-8 border-b border-outline-variant/30 pb-4">
            <div>
              <h2 className="font-serif text-3xl mb-1">Active Circle</h2>
              <p className="text-xs text-outline uppercase tracking-wider">
                Curators with high recent activity
              </p>
            </div>
            <span className="text-[10px] uppercase tracking-widest text-outline">
              {activeCircle.length} curators
            </span>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
            {loading
              ? Array.from({ length: 6 }).map((_, i) => (
                  <CuratorSkeleton key={i} />
                ))
              : activeCircle.length > 0
              ? activeCircle.map((curator) => (
                  <div key={curator.uid} className="group cursor-pointer">
                    <Link href={`/curator/${curator.uid}`}>
                      <div className="aspect-square bg-surface-container-low rounded-full mb-4 overflow-hidden relative">
                        <div className="w-full h-full grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105">
                          <CuratorAvatar profile={curator} />
                        </div>
                        {/* Active pulse indicator */}
                        <div className="absolute bottom-2 right-2 w-3 h-3 bg-secondary rounded-full border-2 border-surface animate-pulse" />
                        <div className="absolute inset-0 bg-on-background/30 opacity-0 group-hover:opacity-100 transition-opacity rounded-full flex items-center justify-center">
                          <span className="material-symbols-outlined text-surface text-3xl">
                            person_add
                          </span>
                        </div>
                      </div>
                    </Link>
                    <h5 className="font-serif text-base text-center mb-1 truncate">
                      {curator.displayName || "Anonymous"}
                    </h5>
                    <p className="text-[10px] uppercase tracking-widest text-outline text-center">
                      {curator.stats?.postcards ?? 0} postcards
                    </p>
                  </div>
                ))
              : (
                <div className="col-span-6 text-center py-10">
                  <p className="text-outline italic font-serif">No active curators yet.</p>
                </div>
              )}
          </div>
        </section>

        {/* New Perspectives */}
        <section className="bg-secondary-container/20 -mx-12 px-12 py-16 rounded-3xl">
          <div className="mb-10 flex justify-between items-end">
            <div>
              <h2 className="font-serif text-3xl mb-2">New Perspectives</h2>
              <p className="text-on-surface-variant text-sm">
                Curators whose collections match your aesthetic.{" "}
                <span className="text-[10px] text-outline uppercase tracking-widest ml-2">
                  AI matching · coming soon
                </span>
              </p>
            </div>
          </div>
          <div className="flex gap-6 overflow-x-auto pb-4">
            {loading
              ? Array.from({ length: 4 }).map((_, i) => (
                  <div
                    key={i}
                    className="min-w-[240px] bg-surface-container-lowest p-6 rounded-xl flex flex-col items-center text-center animate-pulse"
                  >
                    <div className="w-16 h-16 rounded-full bg-surface-container-highest mb-4" />
                    <div className="h-4 bg-surface-container-highest rounded w-3/4 mb-2" />
                    <div className="h-3 bg-surface-container-highest rounded w-1/2 mb-6" />
                    <div className="h-8 bg-surface-container-highest rounded w-full" />
                  </div>
                ))
              : newPerspectives.length > 0
              ? newPerspectives.map((curator) => (
                  <div
                    key={curator.uid}
                    className="min-w-[240px] bg-surface-container-lowest p-6 rounded-xl flex flex-col items-center text-center flex-shrink-0"
                  >
                    <Link
                      href={`/curator/${curator.uid}`}
                      className="w-16 h-16 rounded-full overflow-hidden mb-4 border border-outline-variant/20 block hover:opacity-80 transition-opacity"
                    >
                      <CuratorAvatar profile={curator} />
                    </Link>
                    <Link href={`/curator/${curator.uid}`}>
                      <h6 className="font-serif text-lg mb-1 hover:text-secondary transition-colors">
                        {curator.displayName || "Anonymous"}
                      </h6>
                    </Link>
                    <p className="text-[10px] text-outline uppercase tracking-widest mb-4 line-clamp-1">
                      {curator.bio || "Curator"}
                    </p>
                    <FollowButton
                      targetUid={curator.uid}
                      currentUid={user?.uid ?? null}
                      compact
                    />
                  </div>
                ))
              : (
                <div className="w-full py-10 text-center">
                  <p className="text-outline italic font-serif">No curators to suggest yet.</p>
                </div>
              )}
          </div>
        </section>
      </div>
    </>
  );
}
