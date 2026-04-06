"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { createPostcard } from "@/lib/firebase/service";

export default function CreatorPage() {
  const router = useRouter();
  const [isPublishing, setIsPublishing] = useState(false);
  
  // Form State
  const [title, setTitle] = useState("Morning in Paris");
  const [content, setContent] = useState("The light here feels like a quiet conversation between the stones and the sky...");
  const [location, setLocation] = useState("Le Marais, Paris");
  const [category, setCategory] = useState("Memory");
  const [atmosphere, setAtmosphere] = useState("Ethereal");
  const [imageUrl, setImageUrl] = useState("https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=2000&auto=format&fit=crop");

  const handlePublish = async () => {
    if (!title || !content) return;
    
    setIsPublishing(true);
    try {
      await createPostcard({
        creatorId: "elena_moretti", // Hardcoded for demo
        title,
        content,
        imageUrl,
        category,
        location,
        atmosphere
      });
      
      // Redirect to home or the new postcard
      router.push("/");
      router.refresh(); 
    } catch (error) {
      console.error("Failed to publish postcard:", error);
      alert("Failed to publish. Please check console.");
    } finally {
      setIsPublishing(false);
    }
  };

  return (
    <>
      {/* TopAppBar - Custom for Creator */}
      <header className="docked full-width top-0 sticky z-40 bg-surface/80 backdrop-blur-xl flex justify-between items-center px-12 py-6 border-b border-outline-variant/10">
        <div className="flex items-center gap-6">
          <button 
            onClick={() => router.back()}
            className="material-symbols-outlined text-outline hover:text-on-surface transition-colors"
          >
            arrow_back
          </button>
          <div className="relative group">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-outline" style={{ fontVariationSettings: "'FILL' 0" }}>
              search
            </span>
            <input
              className="bg-surface-container-low border-none rounded-full py-2 pl-10 pr-4 text-sm focus:ring-1 focus:ring-outline transition-all w-64 outline-none"
              placeholder="Search archive..."
              type="text"
            />
          </div>
        </div>
        <h1 className="font-serif text-2xl font-bold tracking-tight text-on-surface">
          Drafting Postcard
        </h1>
        <div className="flex items-center gap-4 text-on-surface">
          <button className="hover:opacity-70 transition-opacity p-2">
            <span className="material-symbols-outlined">tune</span>
          </button>
          <button 
            onClick={handlePublish}
            disabled={isPublishing}
            className={`bg-on-background text-surface px-8 py-2.5 rounded-full text-sm font-medium transition-all shadow-lg active:scale-95 ${isPublishing ? 'opacity-50 cursor-not-allowed' : 'hover:opacity-90'}`}
          >
            {isPublishing ? "Publishing..." : "Publish"}
          </button>
        </div>
      </header>

      {/* Main Content */}
      <div className="px-12 py-12 max-w-7xl mx-auto flex-1 w-full">
        <div className="grid grid-cols-12 gap-12">
          {/* Left: Asymmetric Postcard Preview */}
          <div className="col-span-12 lg:col-span-7">
            <div className="bg-surface-container-low rounded-xl overflow-hidden shadow-[0_24px_48px_-12px_rgba(45,52,50,0.08)] relative group">
              {/* Postmark Decoration */}
              <div className="absolute top-8 right-8 z-10 pointer-events-none opacity-40 -rotate-6">
                <div className="border-2 border-secondary rounded-full w-20 h-20 flex items-center justify-center text-secondary font-serif italic text-center p-2 leading-none uppercase text-xs font-bold">
                  {location.split(',')[0]}
                </div>
              </div>
              
              {/* Image Canvas */}
              <div className="aspect-[4/5] bg-surface-dim relative">
                <img
                  className="w-full h-full object-cover grayscale-[20%] hover:grayscale-0 transition-all duration-700"
                  alt={content}
                  src={imageUrl}
                  onError={() => setImageUrl("https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=2000&auto=format&fit=crop")}
                />
                {/* Floating Location Badge */}
                <div className="absolute bottom-6 left-6 flex items-center gap-2 bg-surface/90 backdrop-blur-md px-4 py-2 rounded-full shadow-sm">
                  <span className="material-symbols-outlined text-sm text-secondary">
                    location_on
                  </span>
                  <span className="text-xs font-medium tracking-wide text-on-surface">
                    {location}
                  </span>
                </div>
              </div>

              {/* Caption Overlay (Preview) */}
              <div className="p-10 bg-surface">
                <p className="font-serif text-3xl leading-relaxed text-on-surface italic mb-4">
                  &quot;{content || "Your narrative begins here..."}&quot;
                </p>
                <div className="flex items-center gap-4 border-t border-outline-variant/10 pt-6">
                  <div className="w-8 h-8 rounded-full bg-secondary-container flex items-center justify-center">
                    <span className="material-symbols-outlined text-xs text-on-secondary-container">
                      auto_awesome
                    </span>
                  </div>
                  <span className="text-xs font-medium text-on-surface-variant uppercase tracking-tighter">
                    Atmosphere: {atmosphere}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Editorial Controls */}
          <div className="col-span-12 lg:col-span-5 flex flex-col gap-10">
            {/* Title Editor */}
            <section className="space-y-4">
              <label className="text-[10px] uppercase tracking-widest text-outline font-bold">
                The Label
              </label>
              <input
                className="w-full bg-transparent border-b border-outline-variant/30 focus:border-on-background outline-none transition-colors font-serif text-2xl italic py-2 text-on-surface"
                placeholder="Postcard Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </section>

            {/* Caption Editor */}
            <section className="space-y-4">
              <label className="text-[10px] uppercase tracking-widest text-outline font-bold block">
                The Narrative
              </label>
              <div className="relative">
                <textarea
                  className="w-full bg-transparent border-b-2 border-outline-variant/30 focus:border-on-background outline-none transition-colors resize-none font-serif text-2xl leading-relaxed p-0 placeholder:text-surface-dim text-on-surface"
                  placeholder="Write your digital ephemera..."
                  rows={4}
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                ></textarea>
              </div>
            </section>

            {/* Image URL Editor */}
            <section className="p-8 bg-surface-container-low rounded-xl space-y-4 shadow-sm">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold uppercase tracking-widest text-on-surface">
                  Visual Asset
                </h3>
                <span className="material-symbols-outlined text-secondary">
                  image
                </span>
              </div>
              <div className="bg-surface-container-lowest rounded-lg p-3 flex items-center gap-3">
                <input
                  className="bg-transparent border-none outline-none text-xs font-medium w-full text-outline"
                  type="text"
                  placeholder="Image URL..."
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                />
              </div>
            </section>

            {/* Location Tagging */}
            <section className="p-8 bg-surface-container-low rounded-xl space-y-4 shadow-sm">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold uppercase tracking-widest text-on-surface">
                  Location Tag
                </h3>
                <span className="material-symbols-outlined text-secondary">
                  near_me
                </span>
              </div>
              <div className="bg-surface-container-lowest rounded-lg p-3 flex items-center gap-3">
                <span className="material-symbols-outlined text-outline">map</span>
                <input
                  className="bg-transparent border-none outline-none text-sm font-medium w-full"
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                />
              </div>
            </section>

            {/* Atmosphere Selection */}
            <section className="p-8 bg-surface-container-low rounded-xl space-y-6 shadow-sm">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold uppercase tracking-widest text-on-surface">
                  Atmosphere
                </h3>
                <span className="material-symbols-outlined text-secondary">
                  filter_vintage
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {["Ethereal", "Stark", "Quiet", "Melancholy", "Vibrant"].map((tag) => (
                  <button
                    key={tag}
                    onClick={() => setAtmosphere(tag)}
                    className={`px-4 py-2 rounded-full text-[10px] uppercase font-bold tracking-widest transition-all ${
                      atmosphere === tag 
                        ? 'bg-on-background text-surface' 
                        : 'bg-surface-container-highest text-on-surface/60 hover:bg-surface-container-highest/80'
                    }`}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>

      {/* Decorative Stamp Floating (Bottom Left) */}
      <div className="fixed bottom-12 left-64 ml-12 z-50 pointer-events-none select-none hidden lg:block">
        <div className="rotate-12 opacity-20 filter grayscale">
          <div className="w-32 h-32 rounded-full border-4 border-dashed border-on-surface flex items-center justify-center p-2">
            <div className="border-2 border-on-surface rounded-full w-full h-full flex flex-col items-center justify-center text-center">
              <span className="text-[8px] font-bold tracking-[0.2em] uppercase">
                Authentic Digital
              </span>
              <span className="font-serif italic text-sm">Folio</span>
              <span className="text-[8px] font-bold tracking-[0.2em] uppercase">
                Archive
              </span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
