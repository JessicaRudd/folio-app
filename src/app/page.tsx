import Link from "next/link";
import { GlassNav } from "@/components/layout/GlassNav";

export default function Home() {
  return (
    <div className="min-h-screen bg-surface flex flex-col font-sans text-on-surface">
      <GlassNav />
      {/* 
        The Canvas: Expansive white space, intentional asymmetry.
        Padding is generous on all sides to frame the content like a gallery wall.
      */}
      <main className="flex-1 flex flex-col p-6 md:p-12 lg:p-24 pt-32 lg:pt-40 max-w-7xl mx-auto w-full">
        <header className="mb-16 md:mb-24 flex flex-col items-start w-full">
          {/* display-lg scale roughly mapped to text-7xl/8xl with tracking-tight */}
          <h1 className="text-6xl md:text-8xl font-serif text-on-surface tracking-tight mb-8 leading-tight max-w-4xl">
            A digital collection of ephemeral moments.
          </h1>
          <p className="font-sans text-xl text-on-surface-variant max-w-xl leading-relaxed">
            Folio treats your digital postcards as precious objects. Free from the endless scroll,
            designed for quiet curation.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 w-full">
          {/* Asymmetric layout column 1 */}
          <div className="md:col-span-5 flex flex-col gap-6">
            <h2 className="text-3xl font-serif text-on-surface">Enter the Gallery</h2>
            <div className="flex flex-col sm:flex-row md:flex-col lg:flex-row gap-4">
              <Link
                href="/creator"
                className="inline-flex items-center justify-center bg-primary text-on-primary hover:bg-primary/90 px-8 py-4 rounded-[1.5rem] transition-colors font-sans text-sm tracking-wide"
              >
                Start Curating
              </Link>
              <Link
                href="/friends"
                className="inline-flex items-center justify-center bg-surface-container-low text-on-surface hover:bg-surface-container transition-colors px-8 py-4 rounded-[1.5rem] font-sans text-sm tracking-wide"
              >
                Friends Directory
              </Link>
            </div>
            
            <div className="mt-8 flex flex-col items-start">
               <Link
                href="/messages"
                className="inline-flex items-center justify-center text-on-surface-variant hover:text-on-surface transition-colors font-sans text-sm tracking-wide border-b border-outline-variant/30 pb-1"
              >
                View Messages
              </Link>
            </div>
          </div>

          {/* Asymmetric layout column 2: Stacking containers for an intentional "Gallery" vibe */}
          <div className="md:col-span-7 flex flex-col gap-12">
            <div className="bg-surface-container-low p-8 md:p-12 rounded-[2rem] flex flex-col justify-between aspect-square w-full md:w-4/5 self-end">
               <div>
                  <p className="text-on-surface-variant text-sm font-sans mb-4">Sample Postcard</p>
                  <h3 className="text-4xl font-serif text-on-surface mb-6">Kyoto in Autumn</h3>
               </div>
               
               <Link
                href="/v/demo-folio/guest-pass-123"
                className="self-start text-sm hover:text-on-surface transition-colors font-sans border border-outline-variant/30 px-6 py-2 rounded-full uppercase tracking-wider"
              >
                View Collection
              </Link>
            </div>
            
            <div className="bg-surface-container p-8 md:p-12 rounded-[2rem] flex flex-col justify-between aspect-video w-full md:w-3/4">
               <div>
                  <h3 className="text-3xl font-serif text-on-surface mb-4">The No-Line Rule</h3>
                  <p className="text-on-surface-variant font-sans">
                     Boundaries are established through color shifts, not strokes.
                  </p>
               </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
