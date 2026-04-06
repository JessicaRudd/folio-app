import React from "react";
import { GlassNav } from "@/components/layout/GlassNav";
import { Postcard } from "@/components/ui/Postcard";

export default async function CuratorProfilePage({
   params
}: {
   params: Promise<{ username: string }>
}) {
   const { username } = await params;

   return (
    <div className="min-h-screen bg-surface flex flex-col font-sans text-on-surface pb-32">
      <GlassNav />
      {/* 
        Curator Profile - Extremely wide padding, very large display text 
      */}
      <main className="flex-1 flex flex-col p-6 md:p-12 lg:p-24 pt-32 lg:pt-40 max-w-7xl mx-auto w-full">
         <div className="flex flex-col items-center md:items-start text-center md:text-left border-b border-outline-variant/15 pb-16 mb-16">
            <div className="h-32 w-32 rounded-full bg-surface-container-high mb-8 md:mb-12 shadow-sm"></div>
            <h1 className="text-6xl md:text-8xl font-serif text-on-surface tracking-tight mb-4">
               {username}
            </h1>
            <p className="text-xl font-sans text-on-surface-variant max-w-2xl">
               An independent curator focusing on architecture, light, and the quiet spaces in between.
            </p>
         </div>

         <div className="flex flex-col md:flex-row justify-between items-start mb-12">
             <h2 className="text-3xl font-serif text-on-surface">Public Collections</h2>
         </div>

         <div className="grid grid-cols-1 gap-16">
            {/* Stub postcard using existing UI component */}
            <Postcard
               title="Morning in the Alps"
               content="The mist eventually cleared, revealing a sharpness in the rock."
               dateStr="Oct 12, 2026"
            />
            <Postcard
               title="Midnight Tokyo"
               content="Neon bleeding into the puddle on the corner of Shibuya."
               dateStr="Sep 4, 2026"
            />
         </div>
      </main>
    </div>
   );
}
