import React from "react";
import { GlassNav } from "@/components/layout/GlassNav";
import Link from "next/link";

export default async function ChatInterface({
   params
}: {
   params: Promise<{ chatId: string }>
}) {
   const { chatId } = await params;

   return (
      <div className="min-h-screen bg-surface flex flex-col font-sans text-on-surface">
         <GlassNav />
         
         <main className="flex-1 flex flex-col p-4 md:p-8 pt-32 lg:pt-32 max-w-3xl mx-auto w-full h-[100dvh]">
            <header className="flex items-center gap-6 mb-8 pb-8 border-b border-outline-variant/15">
               <Link href="/messages" className="text-on-surface-variant hover:text-on-surface transition-colors">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5"/><path d="M12 19l-7-7 7-7"/></svg>
               </Link>
               <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-full bg-surface-container-highest shrink-0"></div>
                  <h1 className="text-3xl md:text-4xl font-serif text-on-surface tracking-tight">
                     Elena
                  </h1>
               </div>
            </header>

            {/* Chat History Area */}
            <div className="flex-1 overflow-y-auto flex flex-col gap-6 px-2 mb-6">
               <div className="self-center text-xs font-sans text-on-surface-variant uppercase tracking-widest my-4">
                  Yesterday, 2:40 PM
               </div>
               
               {/* Left Bubble (Them) */}
               <div className="flex gap-4 max-w-[85%] self-start">
                  <div className="h-8 w-8 rounded-full bg-surface-container-highest shrink-0 mt-auto"></div>
                  <div className="bg-surface-container p-5 rounded-3xl rounded-bl-sm">
                     <p className="text-sm font-sans text-on-surface leading-relaxed">
                        I finally went to that spot you told me about! The curation in physical space is just as important as the digital.
                     </p>
                  </div>
               </div>

               {/* Right Bubble (Us) */}
               <div className="flex gap-4 max-w-[85%] self-end">
                  <div className="bg-surface-container-high p-5 rounded-3xl rounded-br-sm border border-outline-variant/10">
                     <p className="text-sm font-sans text-on-surface leading-relaxed">
                        I knew you'd appreciate the negative space. They do such a great job with lighting.
                     </p>
                  </div>
               </div>

               <div className="flex gap-4 max-w-[85%] self-start">
                  <div className="h-8 w-8 rounded-full bg-surface-container-highest shrink-0 mt-auto"></div>
                  <div className="bg-surface-container p-5 rounded-3xl rounded-bl-sm">
                     <p className="text-sm font-sans text-on-surface leading-relaxed">
                        The new photos look incredible.
                     </p>
                  </div>
               </div>
            </div>

            {/* Input Element: No bounding box, just a simple line to retain the premium feel */}
            <div className="bg-surface pt-4 pb-8 sticky bottom-0">
               <div className="flex items-end gap-4 relative">
                  <textarea 
                     rows={1}
                     placeholder="Type a message..."
                     className="w-full bg-surface-container-low border-none focus:outline-none p-5 text-sm font-sans text-on-surface resize-none rounded-[1.5rem]"
                  ></textarea>
                  <button className="bg-primary text-on-primary rounded-full h-12 w-12 shrink-0 flex items-center justify-center transition-opacity hover:opacity-80 aspect-square">
                     <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="M12 5l7 7-7 7"/></svg>
                  </button>
               </div>
            </div>
         </main>
      </div>
   );
}
