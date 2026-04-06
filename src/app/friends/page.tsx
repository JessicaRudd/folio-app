import React from "react";
import { GlassNav } from "@/components/layout/GlassNav";
import Link from "next/link";

export default function FriendsDirectory() {
  const friends = [
    { name: "Elena", username: "elena_curates", role: "Photographer" },
    { name: "Marcus", username: "marcus_daily", role: "Journalist" },
    { name: "Sarah Q", username: "sarahq", role: "Designer" },
    { name: "David L", username: "david_l", role: "Curator" },
  ];

  return (
    <div className="min-h-screen bg-surface flex flex-col font-sans text-on-surface">
      <GlassNav />
      <main className="flex-1 flex flex-col p-6 md:p-12 lg:p-24 pt-32 lg:pt-40 max-w-7xl mx-auto w-full">
        <header className="mb-16 md:mb-24 flex flex-col items-start w-full">
          <h1 className="text-5xl md:text-7xl font-serif text-on-surface tracking-tight mb-6">
            Directory
          </h1>
          <p className="font-sans text-lg text-on-surface-variant max-w-xl">
            Find fellow curators and explore their public folios.
          </p>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {friends.map((friend) => (
             <div key={friend.username} className="bg-surface-container-low rounded-[2rem] p-8 flex flex-col gap-6 hover:bg-surface-container transition-colors cursor-pointer border border-outline-variant/10">
                <div className="flex items-center gap-4">
                   <div className="h-16 w-16 rounded-full bg-surface-container-highest shrink-0"></div>
                   <div>
                      <h3 className="font-serif text-2xl text-on-surface">{friend.name}</h3>
                      <p className="text-sm font-sans text-on-surface-variant">@{friend.username}</p>
                   </div>
                </div>
                <p className="text-sm text-on-surface-variant">{friend.role}</p>
                <Link
                   href={`/curator/${friend.username}`}
                   className="text-sm border border-outline-variant/30 px-6 py-2 rounded-full font-sans uppercase tracking-widest text-center mt-auto self-start hover:text-on-surface hover:border-outline-variant"
                >
                   View Profile
                </Link>
             </div>
          ))}
        </div>
      </main>
    </div>
  );
}
