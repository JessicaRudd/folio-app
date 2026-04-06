import React from "react";
import { GlassNav } from "@/components/layout/GlassNav";

export default function CreatorPage() {
  return (
    <div className="min-h-screen bg-surface flex flex-col font-sans text-on-surface">
      <GlassNav />
      {/* Expansive "Canvas" with intentionally asymmetrical, off-center structure */}
      <main className="flex-1 flex flex-col p-6 md:p-12 lg:p-24 pt-32 lg:pt-40 max-w-7xl mx-auto w-full">
        <header className="mb-16 md:mb-24 flex gap-4 md:gap-24 w-full">
          {/* A digital postmark placeholder - rotating it slightly to break the grid */}
          <div className="hidden md:flex h-32 w-32 shrink-0 items-center justify-center rounded-full border border-secondary/40 text-secondary rotate-[-3deg] opacity-60">
            <span className="font-serif text-sm uppercase tracking-widest text-center">Creator<br/>Studio</span>
          </div>

          <div className="flex flex-col flex-1">
            <h1 className="text-5xl md:text-7xl font-serif text-on-surface tracking-tight mb-6">
              Creator Workshop
            </h1>
            <p className="font-sans text-lg text-on-surface-variant max-w-xl">
              Curate, edit, and organize your postcards. The canvas is yours.
            </p>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 w-full">
           {/* Left Column: Actions / Tools */}
           <div className="lg:col-span-4 flex flex-col gap-6">
             <div className="p-8 rounded-[2rem] bg-surface-container-low border border-outline-variant/15 flex flex-col gap-6 shadow-[0px_20px_40px_rgba(44,44,44,0.03)]">
               <h2 className="text-2xl font-serif text-on-surface">New Postcard</h2>
               <p className="text-sm text-on-surface-variant mb-4">
                 Sign in to begin drafting a new piece of digital ephemera.
               </p>
               <button className="bg-primary text-on-primary hover:bg-primary/90 px-6 py-4 rounded-full font-sans text-sm tracking-wide transition-colors">
                  Sign In with Google
               </button>
             </div>

             <div className="flex flex-col gap-2 pl-4 border-l border-outline-variant/20 mt-8 hidden lg:flex">
                <span className="text-xs font-sans text-on-surface-variant uppercase tracking-widest">Drafts</span>
                <span className="text-xs font-sans text-on-surface-variant uppercase tracking-widest">Published</span>
                <span className="text-xs font-sans text-on-surface-variant uppercase tracking-widest">Archive</span>
             </div>
           </div>

           {/* Right Column: Preview / Workspace (Asymmetric width + softer shape) */}
           <div className="lg:col-span-8">
             <div className="w-full aspect-[4/3] bg-surface-container rounded-[2rem] flex flex-col items-center justify-center p-12 text-center border border-outline-variant/15">
                <div className="h-16 w-16 rounded-full bg-surface-container-high mb-6"></div>
                <h3 className="text-2xl font-serif text-on-surface mb-2">No active draft</h3>
                <p className="text-on-surface-variant text-sm font-sans max-w-sm">
                  Select an existing postcard from your archive or create a new one to populate the workspace.
                </p>
             </div>
           </div>
        </div>
      </main>
    </div>
  );
}
