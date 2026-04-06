import React from "react";
import { TopAppBar } from "@/components/layout/TopAppBar";
import { PostcardItem } from "@/components/postcard/PostcardItem";
import { getUserProfile, getUserPostcards } from "@/lib/firebase/service";
import { notFound } from "next/navigation";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function CuratorProfilePage({ params }: PageProps) {
  const { id } = await params;
  
  // In a real app, 'me' would resolve to the logged-in user's UID
  // For this demo, we'll default 'me' to 'elena_moretti' if it matches the mock ID pattern
  const targetId = id === "me" ? "elena_moretti" : id;
  
  const profile = await getUserProfile(targetId);
  const postcards = await getUserPostcards(targetId);

  if (!profile) {
    notFound();
  }

  return (
    <>
      <TopAppBar />
      <div className="flex-1 min-w-0 pb-24">
        {/* Hero Section */}
        <section className="relative h-[614px] overflow-hidden bg-surface-container-low">
          <img
            alt={profile.bio}
            className="w-full h-full object-cover grayscale opacity-90 transition-all duration-700 hover:grayscale-0"
            src={postcards[0]?.imageUrl || "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2000&auto=format&fit=crop"}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent"></div>
        </section>

        {/* Profile Info Overlay */}
        <section className="max-w-6xl mx-auto px-6 -mt-32 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end gap-8 pb-12">
            <div className="flex-1 space-y-6">
              <div className="flex items-center gap-4">
                <h1 className="text-6xl lg:text-[4.5rem] font-serif text-on-surface leading-tight tracking-tight">
                  {profile.displayName}
                </h1>
                {id === "me" && (
                  <span className="px-3 py-1 bg-primary/10 text-primary text-[10px] uppercase tracking-widest font-bold rounded-full">
                    Own Folio
                  </span>
                )}
              </div>
              <p className="max-w-md text-xl font-serif italic text-on-surface-variant leading-relaxed">
                &quot;{profile.bio}&quot;
              </p>
              <div className="flex gap-8 items-center pt-2">
                <div className="flex flex-col">
                  <span className="text-2xl font-serif text-on-surface">{profile.stats.postcards}</span>
                  <span className="text-[10px] uppercase tracking-widest font-label text-on-surface/50">
                    Postcards
                  </span>
                </div>
                <div className="flex flex-col">
                  <span className="text-2xl font-serif text-on-surface">{(profile.stats.followers / 1000).toFixed(1)}k</span>
                  <span className="text-[10px] uppercase tracking-widest font-label text-on-surface/50">
                    Followers
                  </span>
                </div>
              </div>
            </div>
            <div className="flex gap-4 pb-4">
              <button className="px-8 py-3 bg-on-background text-surface text-sm font-label font-medium rounded-full hover:opacity-90 transition-opacity">
                Follow
              </button>
              <button className="px-8 py-3 bg-surface-container-high text-on-surface text-sm font-label font-medium rounded-full hover:bg-surface-container-highest transition-colors">
                Message
              </button>
            </div>
          </div>

          {/* Curated Grid */}
          <div className="py-16">
            <div className="flex justify-between items-center mb-12">
              <h2 className="font-serif text-3xl italic">Recent Postcards</h2>
              <div className="flex gap-2">
                <span className="w-8 h-[1px] bg-outline-variant/30 self-center"></span>
                <span className="text-[10px] uppercase tracking-widest text-on-surface/50">
                  Scroll to explore
                </span>
              </div>
            </div>

            <div className="grid grid-cols-12 gap-12">
              {postcards.length > 0 ? (
                postcards.map((post, index) => (
                  <PostcardItem
                    key={post.id}
                    id={post.id}
                    title={post.title}
                    category={post.category.toUpperCase()}
                    date={post.dateStr || "Unknown Date"}
                    imageSrc={post.imageUrl}
                    imageAlt={post.title}
                    postmark={`POSTMARK 0${index + 1}`}
                    aspectRatio="aspect-[4/5]"
                    colSpan="col-span-12 md:col-span-6 lg:col-span-4"
                    customClasses={index === 1 ? "md:translate-y-12" : ""}
                  />
                ))
              ) : (
                <div className="col-span-12 py-20 text-center">
                   <p className="text-outline font-serif italic text-xl">No postcards collected yet.</p>
                </div>
              )}
            </div>
          </div>

          {/* Footer spacer */}
          <div className="py-24 text-center">
            <span className="w-12 h-12 inline-flex items-center justify-center rounded-full bg-surface-container-low">
              <span className="material-symbols-outlined text-secondary opacity-30">
                filter_vintage
              </span>
            </span>
            <p className="mt-4 text-[10px] uppercase tracking-[0.2em] font-label text-on-surface/30">
              End of Curator&apos;s Feed
            </p>
          </div>
        </section>
      </div>
    </>
  );
}
