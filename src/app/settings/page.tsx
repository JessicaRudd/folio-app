"use client";

import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/contexts/AuthContext";
import { updateUserProfile, uploadFile } from "@/lib/firebase/service";
import { TopAppBar } from "@/components/layout/TopAppBar";

export default function SettingsPage() {
  const router = useRouter();
  const { user, profile, loading: authLoading } = useAuth();
  
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Form State
  const [displayName, setDisplayName] = useState("");
  const [bio, setBio] = useState("");
  const [photoURL, setPhotoURL] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isPublic, setIsPublic] = useState(false);
  const [isOptimizing, setIsOptimizing] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Initialize form
  useEffect(() => {
    if (profile) {
      setDisplayName(profile.displayName || "");
      setBio(profile.bio || "");
      setPhotoURL(profile.photoURL || "");
      setIsPublic(profile.isPublic || false);
    }
  }, [profile]);

  if (authLoading) return null;
  if (!user) {
    router.push("/login");
    return null;
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      // Local preview
      setPhotoURL(URL.createObjectURL(selectedFile));
    }
  };

  /**
   * Simple client-side compression using Canvas
   * Downscales image to max 1200px while maintaining aspect ratio
   */
  const compressImage = async (file: File): Promise<Blob | File> => {
    // Smart-Skip: If the file is already small (under 500KB), skip compression
    if (file.size < 500 * 1024) {
      console.log("Image is small enough, skipping compression.");
      return file;
    }

    return new Promise((resolve) => {
      const img = new Image();
      const objectUrl = URL.createObjectURL(file);
      
      // Safety timeout: 10 seconds to decode and resize
      const timeout = setTimeout(() => {
        console.warn("Optimization timed out, falling back to original file.");
        URL.revokeObjectURL(objectUrl);
        resolve(file);
      }, 10000);

      img.src = objectUrl;
      
      img.onload = () => {
        clearTimeout(timeout);
        const MAX_WIDTH = 1200;
        const MAX_HEIGHT = 1200;
        let width = img.width;
        let height = img.height;

        if (width > height) {
          if (width > MAX_WIDTH) {
            height *= MAX_WIDTH / width;
            width = MAX_WIDTH;
          }
        } else {
          if (height > MAX_HEIGHT) {
            width *= MAX_HEIGHT / height;
            height = MAX_HEIGHT;
          }
        }

        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        ctx?.drawImage(img, 0, 0, width, height);

        canvas.toBlob((blob) => {
          URL.revokeObjectURL(objectUrl);
          if (blob) resolve(blob);
          else resolve(file);
        }, "image/jpeg", 0.85); // 85% quality JPEG
      };

      img.onerror = () => {
        clearTimeout(timeout);
        URL.revokeObjectURL(objectUrl);
        console.error("Compression failed at decode, falling back.");
        resolve(file);
      };
    });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setSuccess(false);
    setError(null);

    try {
      let finalPhotoURL = photoURL;

      // 1. Upload new photo if selected
      if (file) {
        setUploadProgress(0);
        
        // Optimizing phase
        setIsOptimizing(true);
        const optimizedBlob = await compressImage(file);
        setIsOptimizing(false);
        
        // Upload with progress tracking
        finalPhotoURL = await uploadFile(optimizedBlob, user.uid, (p) => {
          setUploadProgress(Math.round(p));
        });
      }

      // 2. Update Firestore
      await updateUserProfile(user.uid, {
        displayName,
        bio,
        photoURL: finalPhotoURL,
        isPublic
      });

      setSuccess(true);
      setFile(null); // Clear selected file after success
      setTimeout(() => {
        setSuccess(false);
        setUploadProgress(0);
      }, 3000);
    } catch (err: any) {
      setError(err.message || "Failed to update profile.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex-1 min-h-screen bg-surface flex flex-col">
      <TopAppBar />
      
      <main className="flex-1 flex flex-col items-center py-20 px-6">
        <div className="w-full max-w-2xl space-y-12">
          {/* Header */}
          <div className="space-y-4">
            <h1 className="text-5xl font-serif text-on-surface tracking-tight italic">
              Curator Settings
            </h1>
            <p className="text-sm font-label uppercase tracking-[0.2em] text-outline">
              Personalize your digital presence
            </p>
          </div>

          <div className="bg-surface-container-low p-10 rounded-2xl border border-outline-variant/10 shadow-sm">
            <form onSubmit={handleSave} className="space-y-10">
              {/* Profile Photo Section */}
              <div className="flex flex-col md:flex-row items-center gap-8 pb-10 border-b border-outline-variant/20">
                <div 
                  className="relative group cursor-pointer"
                  onClick={() => fileInputRef.current?.click()}
                >
                  <div className="w-32 h-32 rounded-full overflow-hidden border-2 border-outline-variant/30 group-hover:border-primary transition-colors shadow-lg bg-surface-container-highest">
                    <img 
                      src={photoURL || `https://ui-avatars.com/api/?name=${displayName}&background=random`} 
                      alt="Avatar Preview" 
                      className="w-full h-full object-cover transition-transform group-hover:scale-105"
                    />
                  </div>
                  <div className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="material-symbols-outlined text-white text-3xl">add_a_photo</span>
                  </div>
                  <input 
                    type="file" 
                    ref={fileInputRef} 
                    className="hidden" 
                    accept="image/*"
                    onChange={handleFileChange}
                  />
                </div>
                <div className="flex-1 space-y-2 text-center md:text-left">
                  <h3 className="font-serif text-xl">Curator Portrait</h3>
                  <p className="text-xs text-outline leading-loose">
                    Recommended: <strong>1200 x 1200px</strong> for high-res portraits, or <strong>2000 x 1000px</strong> for a full hero banner. Max 5MB.
                  </p>
                </div>
              </div>

              {/* Identity Section */}
              <div className="space-y-8">
                <div className="space-y-2 border-b border-outline-variant/30 focus-within:border-on-surface transition-colors">
                  <label className="text-[10px] uppercase tracking-widest text-outline font-bold">Public Name</label>
                  <input
                    type="text"
                    required
                    placeholder="E.g. Elena Moretti"
                    className="w-full bg-transparent py-2 outline-none text-on-surface font-serif text-2xl italic"
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                  />
                </div>

                <div className="space-y-2 border-b border-outline-variant/30 focus-within:border-on-surface transition-colors">
                  <label className="text-[10px] uppercase tracking-widest text-outline font-bold">Curation Biography</label>
                  <textarea
                    rows={3}
                    placeholder="A brief reflection on your visual language..."
                    className="w-full bg-transparent py-2 outline-none text-on-surface font-serif text-lg italic resize-none"
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                  />
                </div>

                {/* Privacy Setting */}
                <div className="pt-6">
                  <div className="flex items-center justify-between p-6 bg-surface-container-highest/20 rounded-xl border border-outline-variant/10">
                    <div className="space-y-1">
                      <h4 className="text-sm font-semibold text-on-surface">Public Profile</h4>
                      <p className="text-[10px] text-outline uppercase tracking-wider">Visible to guest visitors</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setIsPublic(!isPublic)}
                      className={`w-12 h-6 rounded-full transition-colors relative flex items-center px-1 ${isPublic ? 'bg-secondary' : 'bg-outline-variant/40'}`}
                    >
                      <div className={`w-4 h-4 bg-white rounded-full transition-transform ${isPublic ? 'translate-x-6' : 'translate-x-0'}`} />
                    </button>
                  </div>
                </div>
              </div>

              {/* Status Messages */}
              {(error || success) && (
                <div className={`p-4 rounded-xl text-xs flex items-center gap-3 animate-in fade-in slide-in-from-top-2 duration-300 ${
                  success ? 'bg-secondary/10 text-secondary border border-secondary/20' : 'bg-error-container text-on-error-container border border-error/20'
                }`}>
                  <span className="material-symbols-outlined text-sm">
                    {success ? 'check_circle' : 'error'}
                  </span>
                  {success ? "Identity updated successfully." : error}
                </div>
              )}

              {/* Actions */}
              <div className="flex items-center gap-6 pt-4">
                <button
                  type="submit"
                  disabled={loading}
                  className={`flex-1 bg-on-background text-surface py-4 rounded-full text-sm font-bold uppercase tracking-widest hover:opacity-90 transition-all active:scale-[0.98] shadow-lg ${loading ? 'opacity-50' : ''}`}
                >
                  {loading 
                    ? isOptimizing 
                      ? "Optimizing..." 
                      : uploadProgress > 0 
                        ? `Syncing... ${uploadProgress}%` 
                        : "Preparing Sync..." 
                    : "Save Changes"
                  }
                </button>
                <button
                  type="button"
                  onClick={() => router.back()}
                  className="px-8 py-4 text-[10px] uppercase tracking-widest text-outline hover:text-on-surface transition-colors font-bold"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>

          <div className="pt-8 text-center">
            <span className="text-[10px] uppercase tracking-[0.3em] text-outline opacity-40">
              Folio Member since {profile?.createdAt ? new Date(profile.createdAt).getFullYear() : '2024'}
            </span>
          </div>
        </div>
      </main>
    </div>
  );
}
