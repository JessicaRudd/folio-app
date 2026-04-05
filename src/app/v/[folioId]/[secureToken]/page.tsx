import { notFound } from "next/navigation";
import { verifyAndFetchFolio } from "@/lib/firebase/admin";
import { GlassNav } from "@/components/layout/GlassNav";
import { Postcard } from "@/components/ui/Postcard";
import { MusicPill } from "@/components/ui/MusicPill";

// In Next.js 15 App router, params are available as a Promise
export default async function GuestFolioPage({ 
  params 
}: { 
  params: Promise<{ folioId: string; secureToken: string }> 
}) {
  const { folioId, secureToken } = await params;

  // SSR fetch to verify the Guest Token securely against Firebase
  const folioData = await verifyAndFetchFolio(folioId, secureToken);

  if (!folioData) {
    notFound(); // 404 if token is invalid or missing
  }

  return (
    <div className="min-h-screen bg-background text-foreground pb-32">
      <GlassNav />
      
      <main className="pt-32 px-6">
        {/* Gallery Title Area */}
        <div className="max-w-2xl mx-auto mb-20 text-center">
          <p className="text-xs font-mono text-outline uppercase tracking-widest mb-4">
            A Curated Gallery
          </p>
          <h1 className="text-5xl md:text-7xl font-serif leading-[1.1]">
            Digital Ephemera
          </h1>
        </div>

        {/* Postcards Collection */}
        <div className="flex flex-col gap-12">
          {folioData.postcards.map((post) => (
            <Postcard
              key={post.id}
              title={post.title}
              content={post.content}
              dateStr={post.dateStr}
              imageUrl={post.imageUrl}
            />
          ))}
        </div>
      </main>

      {/* Persistent Music Player */}
      {folioData.guestMusicTrack && (
        <MusicPill 
          trackTitle={folioData.guestMusicTrack.title}
          artistName={folioData.guestMusicTrack.artist}
        />
      )}
    </div>
  );
}
