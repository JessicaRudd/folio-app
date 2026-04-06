import React from "react";
import { PostcardItem } from "@/components/postcard/PostcardItem";
import { TopAppBar } from "@/components/layout/TopAppBar";
import { getLatestPostcards } from "@/lib/firebase/service";

export default async function Home() {
  const postcards = await getLatestPostcards(10);

  // Layout configuration for the asymmetric grid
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
            Curated Gallery
          </h1>
          <p className="text-outline text-lg max-w-xl font-light leading-relaxed">
            A digital journal of captured moments, ephemeral thoughts, and visual poems. Collected and curated for eternity.
          </p>
        </section>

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
                  excerpt={post.content.length > 100 ? `${post.content.substring(0, 100)}...` : undefined}
                />
              );
            })
          ) : (
            <div className="col-span-12 py-20 text-center">
              <p className="text-outline font-serif italic text-xl">The gallery is currently empty. Begin your curation.</p>
            </div>
          )}
        </div>

        <div className="fixed bottom-12 right-12 flex flex-col items-end gap-4 pointer-events-none">
          <div className="bg-surface-container-highest/90 backdrop-blur-md p-4 rounded-xl border-outline-variant/20 border pointer-events-auto shadow-2xl opacity-0 hover:opacity-100 transition-opacity">
            <p className="text-[10px] font-label tracking-tighter text-on-background/60 uppercase mb-2">
              Status
            </p>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-secondary"></span>
              <span className="text-xs font-medium">Synced with Firestore</span>
            </div>
          </div>
          <a 
            href="/creator"
            className="h-16 w-16 bg-on-background text-on-primary rounded-full flex items-center justify-center shadow-xl pointer-events-auto hover:scale-105 active:scale-95 transition-all"
          >
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
              add
            </span>
          </a>
        </div>

        <footer className="py-20 text-center">
          <div className="w-16 h-[1px] bg-outline-variant/30 mx-auto mb-10"></div>
          <p className="font-serif italic text-2xl text-on-surface-variant mb-4">
            Fin.
          </p>
          <p className="font-label text-[10px] uppercase tracking-[0.3em] text-outline">
            Folio Digital Ephemera © 2024
          </p>
        </footer>
      </div>
    </>
  );
}
