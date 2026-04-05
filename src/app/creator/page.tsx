import React from "react";
import { GlassNav } from "@/components/layout/GlassNav";

export default function CreatorPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <GlassNav />
      <main className="pt-32 px-6 max-w-2xl mx-auto">
        <h1 className="text-4xl font-serif mb-6">Creator Workshop</h1>
        <div className="bg-surface-container-low rounded-2xl p-8 border border-outline-variant/15">
          <p className="text-on-surface-variant font-sans mb-6">
            Log in to create new postcards and manage your Folio visibility. 
            (Firebase Auth placeholder).
          </p>
          
          <button className="bg-primary hover:bg-neutral-700 text-on-primary px-6 py-3 rounded-full font-sans text-sm font-medium transition-colors">
            Sign In with Google
          </button>
        </div>
      </main>
    </div>
  );
}
