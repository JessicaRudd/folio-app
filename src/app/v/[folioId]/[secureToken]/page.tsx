import { notFound } from "next/navigation";
import { verifyAndFetchFolio } from "@/lib/firebase/admin";
import { TopAppBar } from "@/components/layout/TopAppBar";
import { PostcardItem } from "@/components/postcard/PostcardItem";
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
    <div className="min-h-screen bg-surface flex flex-col font-sans text-on-surface">
      <TopAppBar />
      {/* 
        The Glass & Gradient Rule used for nested interactive layers.
        We provide a large wide margin to let the content breathe.
      */}
      <main className="flex-1 flex flex-col p-6 md:p-12 lg:p-24 pt-32 lg:pt-40 max-w-7xl mx-auto w-full pb-64">
        {/* Gallery Title Area */}
        <div className="mb-24 md:mb-32 flex flex-col items-start w-full">
          <p className="text-sm font-sans text-on-surface-variant uppercase tracking-widest mb-6">
            A Curated Gallery
          </p>
          <h1 className="text-6xl md:text-8xl font-serif text-on-surface tracking-tight leading-tight max-w-5xl">
            Digital Ephemera
          </h1>
        </div>

        {/* Postcards Collection */}
        <div className="flex flex-col gap-32">
          {folioData.postcards.map((post) => (
             <div key={post.id} className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 items-start">
                 <div className="md:col-span-8">
                   <PostcardItem
                     id={post.id}
                     title={post.title}
                     excerpt={post.content}
                     date={post.dateStr}
                     imageSrc={post.imageUrl || "https://lh3.googleusercontent.com/aida-public/AB6AXuAC4Yv8g-B0R7S4x2z4u--p4121mIeW1a7l58zBscO7EwW_WjPZ8E-L-N6jH4156-I9Z3mXszZ6Yl_1nF3W-H7O6-yq3HjH-z_-F-_pXg7g1tV-b4Q-0J4pI9-k7_F6q_6KqGkCqJ4XyHlQzF1_A0O5oXWQQg"}
                     imageAlt={post.title}
                     category="Memory"
                     aspectRatio="aspect-[4/3]"
                     colSpan="col-span-12"
                   />
                 </div>
                 {/* Postcard Comments (Web) - Using Glassmorphism and stacking surface-containers */}
                 <div className="md:col-span-4 bg-surface-container-low rounded-[2rem] p-8 border border-outline-variant/15 flex flex-col">
                    <h3 className="font-serif text-2xl text-on-surface mb-6">Thoughts</h3>
                    <div className="flex-1 flex flex-col gap-6 mb-8 overflow-y-auto max-h-[400px]">
                       <div className="flex flex-col gap-2">
                          <span className="font-sans text-sm font-medium text-on-surface">Elena</span>
                          <p className="font-sans text-sm text-on-surface-variant bg-surface-container p-4 rounded-2xl rounded-tl-none">
                             This perfectly captures the mood of that trip. The light here is incredible.
                          </p>
                       </div>
                       <div className="flex flex-col gap-2">
                          <span className="font-sans text-sm font-medium text-on-surface">Marcus</span>
                          <p className="font-sans text-sm text-on-surface-variant bg-surface-container p-4 rounded-2xl rounded-tl-none">
                             Saving this for inspiration! 📸
                          </p>
                       </div>
                    </div>

                    <div className="relative">
                       {/* Input Fields Focus State: Bottom-weighted outline */}
                       <input 
                         type="text" 
                         placeholder="Leave a comment..."
                         className="w-full bg-surface-container-highest border-b-2 border-outline-variant/30 focus:border-primary px-4 py-3 text-sm font-sans text-on-surface outline-none transition-colors rounded-t-lg"
                       />
                       <div className="absolute right-3 top-3 text-xs font-sans text-primary tracking-widest uppercase cursor-pointer hover:text-primary/70">
                          Post
                       </div>
                    </div>
                 </div>
             </div>
          ))}
        </div>
      </main>

      {/* Persistent Music Player float (Glassmorphism if updated in component, but left here) */}
      {folioData.guestMusicTrack && (
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50">
           <div className="glass-panel px-4 py-2 rounded-full">
             <MusicPill 
               trackTitle={folioData.guestMusicTrack.title}
               artistName={folioData.guestMusicTrack.artist}
             />
           </div>
        </div>
      )}
    </div>
  );
}
