import Link from "next/link";
import { GlassNav } from "@/components/layout/GlassNav";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <GlassNav />
      <main className="flex-1 flex flex-col items-center justify-center p-6 text-center">
        <h1 className="text-5xl md:text-7xl font-serif mb-6">Welcome to Folio</h1>
        <p className="font-sans text-on-surface-variant max-w-lg mx-auto mb-12">
          An ephemeral collection of postcards, curated for personal journaling.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4">
          <Link
            href="/v/demo-folio/guest-pass-123"
            className="flex items-center justify-center bg-primary text-on-primary hover:bg-primary/90 px-8 py-3 rounded-full transition-colors font-sans"
          >
            Mock Guest View
          </Link>
          <Link
            href="/creator"
            className="flex items-center justify-center bg-surface-container-low border border-outline-variant/30 text-on-surface hover:bg-surface-container-high px-8 py-3 rounded-full transition-colors font-sans"
          >
            Creator Dashboard
          </Link>
        </div>
      </main>
    </div>
  );
}
