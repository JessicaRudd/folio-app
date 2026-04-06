"use client";

import React, { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  createPostcard,
  uploadFile,
  getUserAlbums,
  createAlbum,
  Album,
} from "@/lib/firebase/service";
import { useAuth } from "@/lib/contexts/AuthContext";

type PrivacyTier = "public" | "private" | "personal";

const PRIVACY_OPTIONS: {
  id: PrivacyTier;
  label: string;
  icon: string;
  desc: string;
}[] = [
  {
    id: "public",
    label: "Public",
    icon: "public",
    desc: "Visible to all visitors",
  },
  {
    id: "private",
    label: "Private",
    icon: "lock",
    desc: "Visible with your profile link",
  },
  {
    id: "personal",
    label: "Personal",
    icon: "lock_person",
    desc: "Invite-only access",
  },
];

export default function CreatorPage() {
  const { user, profile, loading } = useAuth();
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [isPublishing, setIsPublishing] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  // Form state
  const [title, setTitle] = useState("Morning in Paris");
  const [content, setContent] = useState(
    "The light here feels like a quiet conversation between the stones and the sky..."
  );
  const [location, setLocation] = useState("Le Marais, Paris");
  const [category, setCategory] = useState("Memory");
  const [atmosphere, setAtmosphere] = useState("Ethereal");
  const [imageUrl, setImageUrl] = useState(
    "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=2000&auto=format&fit=crop"
  );

  // Privacy tier
  const [privacyTier, setPrivacyTier] = useState<PrivacyTier>("private");

  // Album selection
  const [albums, setAlbums] = useState<Album[]>([]);
  const [selectedAlbumId, setSelectedAlbumId] = useState<string | "loose_leaves" | "new">(
    "loose_leaves"
  );
  const [newAlbumTitle, setNewAlbumTitle] = useState("");
  const [albumsLoading, setAlbumsLoading] = useState(false);

  // Redirect if not logged in
  useEffect(() => {
    if (!loading && !user) {
      router.push("/login");
    }
  }, [user, loading, router]);

  // Load user's albums
  useEffect(() => {
    if (!user) return;
    setAlbumsLoading(true);
    getUserAlbums(user.uid)
      .then(setAlbums)
      .catch(console.error)
      .finally(() => setAlbumsLoading(false));
  }, [user]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      const previewUrl = URL.createObjectURL(file);
      setImageUrl(previewUrl);
    }
  };

  const handlePublish = async () => {
    if (!user || !title || !content) return;

    setIsPublishing(true);
    try {
      let finalImageUrl = imageUrl;

      if (selectedFile) {
        finalImageUrl = await uploadFile(selectedFile, user.uid);
      }

      // Resolve albumId
      let albumId: string | null = null;
      if (selectedAlbumId === "new" && newAlbumTitle.trim()) {
        const newAlbum = await createAlbum({
          creatorId: user.uid,
          title: newAlbumTitle.trim(),
        });
        albumId = newAlbum.id;
      } else if (selectedAlbumId !== "loose_leaves") {
        albumId = selectedAlbumId;
      }
      // selectedAlbumId === 'loose_leaves' → albumId stays null

      await createPostcard({
        creatorId: user.uid,
        title,
        content,
        imageUrl: finalImageUrl,
        category,
        location,
        atmosphere,
        isPublic: privacyTier === "public",
        isPersonal: privacyTier === "personal",
        albumId,
      });

      router.push(`/curator/${user.uid}`);
      router.refresh();
    } catch (error) {
      console.error("Failed to publish postcard:", error);
      alert("Failed to publish. Please check console.");
    } finally {
      setIsPublishing(false);
    }
  };

  if (loading || !user) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="font-serif italic text-outline animate-pulse">
          Entering the studio...
        </div>
      </div>
    );
  }

  const activeTier = PRIVACY_OPTIONS.find((p) => p.id === privacyTier)!;

  return (
    <>
      {/* Custom Header */}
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

        {/* Privacy indicator + Publish */}
        <div className="flex items-center gap-4 text-on-surface">
          <div className="flex items-center gap-2 bg-surface-container-low/50 px-4 py-2 rounded-full border border-outline-variant/20">
            <span className="material-symbols-outlined text-sm text-outline">
              {activeTier.icon}
            </span>
            <span className="text-[10px] uppercase font-bold tracking-widest text-outline">
              {activeTier.label}
            </span>
          </div>
          <button
            onClick={handlePublish}
            disabled={isPublishing}
            className={`bg-on-background text-surface px-8 py-2.5 rounded-full text-sm font-medium transition-all shadow-lg active:scale-95 ${
              isPublishing ? "opacity-50 cursor-not-allowed" : "hover:opacity-90"
            }`}
          >
            {isPublishing ? "Publishing..." : "Publish"}
          </button>
        </div>
      </header>

      {/* Main Content */}
      <div className="px-12 py-12 max-w-7xl mx-auto flex-1 w-full">
        <div className="grid grid-cols-12 gap-12">
          {/* Left: Postcard Preview */}
          <div className="col-span-12 lg:col-span-7">
            <div
              className="bg-surface-container-low rounded-xl overflow-hidden shadow-[0_24px_48px_-12px_rgba(45,52,50,0.08)] relative group cursor-pointer"
              onClick={() => fileInputRef.current?.click()}
            >
              <input
                type="file"
                ref={fileInputRef}
                className="hidden"
                accept="image/*"
                onChange={handleFileChange}
              />

              {/* Postmark */}
              <div className="absolute top-8 right-8 z-10 pointer-events-none opacity-40 -rotate-6">
                <div className="border-2 border-secondary rounded-full w-20 h-20 flex items-center justify-center text-secondary font-serif italic text-center p-2 leading-none uppercase text-xs font-bold">
                  {location.split(",")[0]}
                </div>
              </div>

              {/* Image Canvas */}
              <div className="aspect-[4/5] bg-surface-dim relative group">
                <img
                  className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-700"
                  alt={content}
                  src={imageUrl}
                  onError={() =>
                    setImageUrl(
                      "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=2000&auto=format&fit=crop"
                    )
                  }
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-all flex flex-col items-center justify-center text-white backdrop-blur-sm">
                  <span className="material-symbols-outlined text-4xl mb-2">
                    add_a_photo
                  </span>
                  <span className="text-xs font-bold uppercase tracking-widest">
                    Change Visual
                  </span>
                </div>
                <div className="absolute bottom-6 left-6 flex items-center gap-2 bg-surface/90 backdrop-blur-md px-4 py-2 rounded-full shadow-sm">
                  <span className="material-symbols-outlined text-sm text-secondary">
                    location_on
                  </span>
                  <span className="text-xs font-medium tracking-wide text-on-surface">
                    {location}
                  </span>
                </div>
              </div>

              {/* Caption Preview */}
              <div className="p-10 bg-surface border-t border-outline-variant/10">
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

          {/* Right: Controls */}
          <div className="col-span-12 lg:col-span-5 flex flex-col gap-8">
            {/* Title */}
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

            {/* ── COLLECTION (Album Selector) ── */}
            <section className="p-6 bg-surface-container-low rounded-xl space-y-4 shadow-sm">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold uppercase tracking-widest text-on-surface">
                  Collection
                </h3>
                <span className="material-symbols-outlined text-secondary">
                  collections_bookmark
                </span>
              </div>

              <p className="text-[10px] text-outline uppercase tracking-wider">
                Organise into an album, or leave in Loose Leaves
              </p>

              <div className="space-y-2">
                {/* Loose Leaves (default) */}
                <button
                  onClick={() => setSelectedAlbumId("loose_leaves")}
                  className={`w-full text-left px-4 py-3 rounded-lg text-sm transition-all flex items-center gap-3 ${
                    selectedAlbumId === "loose_leaves"
                      ? "bg-on-background text-surface"
                      : "bg-surface-container-highest/40 text-on-surface-variant hover:bg-surface-container-highest/60"
                  }`}
                >
                  <span className="material-symbols-outlined text-base">
                    yard
                  </span>
                  <span>Loose Leaves</span>
                  <span className="ml-auto text-[10px] uppercase tracking-widest opacity-60">
                    default
                  </span>
                </button>

                {/* Existing albums */}
                {albumsLoading ? (
                  <div className="h-10 bg-surface-container-highest/20 rounded-lg animate-pulse" />
                ) : (
                  albums
                    .filter((a) => !a.isDefault)
                    .map((album) => (
                      <button
                        key={album.id}
                        onClick={() => setSelectedAlbumId(album.id)}
                        className={`w-full text-left px-4 py-3 rounded-lg text-sm transition-all flex items-center gap-3 ${
                          selectedAlbumId === album.id
                            ? "bg-on-background text-surface"
                            : "bg-surface-container-highest/40 text-on-surface-variant hover:bg-surface-container-highest/60"
                        }`}
                      >
                        <span className="material-symbols-outlined text-base">
                          photo_album
                        </span>
                        <span className="truncate">{album.title}</span>
                      </button>
                    ))
                )}

                {/* New album button */}
                <button
                  onClick={() =>
                    setSelectedAlbumId(
                      selectedAlbumId === "new" ? "loose_leaves" : "new"
                    )
                  }
                  className={`w-full text-left px-4 py-3 rounded-lg text-sm transition-all flex items-center gap-3 border border-dashed ${
                    selectedAlbumId === "new"
                      ? "border-secondary text-secondary"
                      : "border-outline-variant/40 text-outline hover:border-outline hover:text-on-surface-variant"
                  }`}
                >
                  <span className="material-symbols-outlined text-base">
                    add
                  </span>
                  <span>New Album...</span>
                </button>

                {/* Inline new album name input */}
                {selectedAlbumId === "new" && (
                  <div className="pl-2">
                    <input
                      autoFocus
                      className="w-full bg-transparent border-b border-outline-variant/50 focus:border-secondary outline-none text-sm py-2 px-1 text-on-surface placeholder:text-outline transition-colors"
                      placeholder="Album name..."
                      value={newAlbumTitle}
                      onChange={(e) => setNewAlbumTitle(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Escape") {
                          setSelectedAlbumId("loose_leaves");
                          setNewAlbumTitle("");
                        }
                      }}
                    />
                  </div>
                )}
              </div>
            </section>

            {/* ── PRIVACY TIER ── */}
            <section className="p-6 bg-surface-container-low rounded-xl space-y-4 shadow-sm">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold uppercase tracking-widest text-on-surface">
                  Visibility
                </h3>
                <span className="material-symbols-outlined text-secondary">
                  {activeTier.icon}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2">
                {PRIVACY_OPTIONS.map((option) => (
                  <button
                    key={option.id}
                    onClick={() => setPrivacyTier(option.id)}
                    className={`flex flex-col items-center gap-1.5 px-3 py-4 rounded-xl text-center transition-all ${
                      privacyTier === option.id
                        ? "bg-on-background text-surface shadow-md"
                        : "bg-surface-container-highest/40 text-on-surface-variant hover:bg-surface-container-highest/60"
                    }`}
                  >
                    <span className="material-symbols-outlined text-lg">
                      {option.icon}
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-widest leading-none">
                      {option.label}
                    </span>
                  </button>
                ))}
              </div>
              <p className="text-[10px] text-outline uppercase tracking-wider text-center">
                {activeTier.desc}
              </p>

              {/* Personal tier — hint */}
              {privacyTier === "personal" && (
                <div className="bg-secondary-container/30 rounded-lg p-3 text-[10px] text-on-secondary-container/70 leading-relaxed">
                  A private sharing link will be generated after publishing.
                  You can also grant access by email or username from your
                  profile.
                </div>
              )}
            </section>

            {/* Caption Editor */}
            <section className="space-y-4">
              <label className="text-[10px] uppercase tracking-widest text-outline font-bold block">
                The Narrative
              </label>
              <textarea
                className="w-full bg-transparent border-b-2 border-outline-variant/30 focus:border-on-background outline-none transition-colors resize-none font-serif text-2xl leading-relaxed p-0 placeholder:text-surface-dim text-on-surface"
                placeholder="Write your digital ephemera..."
                rows={4}
                value={content}
                onChange={(e) => setContent(e.target.value)}
              />
            </section>

            {/* Visual Asset */}
            <section className="p-6 bg-surface-container-low rounded-xl space-y-4 shadow-sm">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold uppercase tracking-widest text-on-surface">
                  Visual Asset
                </h3>
                <span className="material-symbols-outlined text-secondary">
                  image
                </span>
              </div>
              <button
                onClick={() => fileInputRef.current?.click()}
                className="w-full py-3 px-4 bg-surface-container-lowest border border-dashed border-outline-variant rounded-lg text-xs font-bold text-outline hover:border-on-surface transition-colors flex items-center justify-center gap-2"
              >
                <span className="material-symbols-outlined text-sm">
                  cloud_upload
                </span>
                {selectedFile ? selectedFile.name : "Select Local Image"}
              </button>
              <div className="flex items-center gap-4">
                <div className="h-px flex-1 bg-outline-variant/20" />
                <span className="text-[10px] text-outline font-bold uppercase tracking-widest">
                  or
                </span>
                <div className="h-px flex-1 bg-outline-variant/20" />
              </div>
              <input
                className="w-full bg-surface-container-lowest py-2 px-3 outline-none text-xs text-outline border border-outline-variant/30 rounded-lg"
                type="text"
                placeholder="Paste direct Image URL..."
                value={selectedFile ? "" : imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                disabled={!!selectedFile}
              />
            </section>

            {/* Location */}
            <section className="p-6 bg-surface-container-low rounded-xl space-y-4 shadow-sm">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold uppercase tracking-widest text-on-surface">
                  Location Tag
                </h3>
                <span className="material-symbols-outlined text-secondary">
                  near_me
                </span>
              </div>
              <div className="bg-surface-container-lowest rounded-lg p-3 flex items-center gap-3 border border-outline-variant/20 shadow-inner">
                <span className="material-symbols-outlined text-outline">
                  map
                </span>
                <input
                  className="bg-transparent border-none outline-none text-sm font-medium w-full"
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                />
              </div>
            </section>

            {/* Atmosphere */}
            <section className="p-6 bg-surface-container-low rounded-xl space-y-6 shadow-sm">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold uppercase tracking-widest text-on-surface">
                  Atmosphere
                </h3>
                <span className="material-symbols-outlined text-secondary">
                  filter_vintage
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {["Ethereal", "Stark", "Quiet", "Melancholy", "Vibrant"].map(
                  (tag) => (
                    <button
                      key={tag}
                      onClick={() => setAtmosphere(tag)}
                      className={`px-4 py-2 rounded-full text-[10px] uppercase font-bold tracking-widest transition-all ${
                        atmosphere === tag
                          ? "bg-on-background text-surface"
                          : "bg-surface-container-highest text-on-surface/60 hover:bg-surface-container-highest/80"
                      }`}
                    >
                      {tag}
                    </button>
                  )
                )}
              </div>
            </section>
          </div>
        </div>
      </div>
    </>
  );
}
