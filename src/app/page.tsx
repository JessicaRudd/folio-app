"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { PostcardItem } from "@/components/postcard/PostcardItem";
import { TopAppBar } from "@/components/layout/TopAppBar";
import { getHomeFeed, getDiscoveryFeed, Postcard } from "@/lib/firebase/service";
import { useAuth } from "@/lib/contexts/AuthContext";

export default function Home() {
  const { user, loading: authLoading } = useAuth();
  const [postcards, setPostcards] = useState<Postcard[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadFeed() {
      setLoading(true);
      try {
        let data: Postcard[] = [];
        if (user) {
          data = await getHomeFeed(user.uid);
        } else {
          // Guest: show recent public postcards
          data = await getDiscoveryFeed(10);
        }
        setPostcards(data);
      } catch (error) {
        console.error("Failed to fetch feed:", error);
      } finally {
        setLoading(false);
      }
    }

    if (!authLoading) {
      loadFeed();
    }
  }, [user, authLoading]);

  const getLayoutClasses = (index: number) => {
    const layouts = [
      { colSpan: "col-span-12 lg:col-span-8", aspectRatio: "aspect-[16/10]" },
      { colSpan: "col-span-12 lg:col-span-4", aspectRatio: "aspect-square", customClasses: "lg:mt-12" },
      { colSpan: "col-span-12 lg:col-span-4", aspectRatio: "aspect-[4/5]" },
      { colSpan: "col-span-12 lg:col-span-8", aspectRatio: "aspect-[16/8]", customClasses: "lg:pl-10" },
      { colSpan: "col-span-12 xl:col-span-6", aspectRatio: "aspect-[1/1]", customClasses: "xl:pr-5" },
      { colSpan: "col-span-12 xl:col-span-6", aspectRatio: "aspect-[1/1.2]", customClasses: "xl:pl-5 xl:pt-20" },
    ];
    return layouts[index % layouts.length];
  };

  return (
    <>
      <TopAppBar />
      <div className="p-12">
        <section className="mb-16">
          <h1 className="text-6xl font-serif text-on-background mb-4 leading-tight">
            {user ? "Curated Gallery" : "The Archive"}
          </h1>
          <p className="text-outline text-lg max-w-xl font-light leading-relaxed">
            {user
              ? "Your collection and the latest from curators you follow."
              : "A selection of public postcards from the Folio community."}
          </p>
        </section>

        {loading ? (
          <div className="py-40 text-center">
            <div className="font-serif italic text-2xl text-outline animate-pulse">
              Gathering the collection...
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-12 gap-10">
            {postcards.length > 0 ? (
              postcards.map((post, index) => {
                const layout = getLayoutClasses(index);
                return (
                  <PostcardItem
                    key={post.id}
                    id={post.id}
                    title={post.title}
                    category={post.category || "Uncategorized"}
                    date={post.dateStr || "Recently"}
                    imageSrc={post.imageUrl}
                    imageAlt={post.title}
                    postmark={post.atmosphere?.toUpperCase() || "POSTCARD"}
                    aspectRatio={layout.aspectRatio}
                    colSpan={layout.colSpan}
                    customClasses={layout.customClasses}
                    excerpt={
                      post.content?.length > 100
                        ? `${post.content.substring(0, 100)}...`
                        : undefined
                    }
                  />
                );
              })
            ) : (
              <div className="col-span-12 py-20 text-center">
                <p className="text-outline font-serif italic text-xl mb-6">
                  {user
                    ? "Your feed is quiet. Start curating or follow a fellow archivist."
                    : "The archive is resting. Be the first to curate."}
                </p>
                {user && (
                  <Link
                    href="/explore"
                    className="text-xs font-bold uppercase tracking-widest text-secondary hover:underline"
                  >
                    Explore curators →
                  </Link>
                )}
              </div>
            )}
          </div>
        )}

        {user && (
          <div className="fixed bottom-12 right-12 pointer-events-none">
            <Link
              href="/creator"
              className="h-16 w-16 bg-on-background text-on-primary rounded-full flex items-center justify-center shadow-xl pointer-events-auto hover:scale-105 active:scale-95 transition-all outline-none"
            >
              <span
                className="material-symbols-outlined"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                add
              </span>
            </Link>
          </div>
        )}

        <footer className="py-20 text-center">
          <div className="w-16 h-[1px] bg-outline-variant/30 mx-auto mb-10" />
          <p className="font-serif italic text-2xl text-on-surface-variant mb-4">Fin.</p>
          <p className="font-label text-[10px] uppercase tracking-[0.3em] text-outline">
            Folio Digital Ephemera © 2026
          </p>
        </footer>
      </div>
    </>
  );
}
