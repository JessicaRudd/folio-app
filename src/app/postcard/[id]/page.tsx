import React from "react";
import { TopAppBar } from "@/components/layout/TopAppBar";

export default function PostcardCommentsPage() {
  return (
    <>
      <TopAppBar />
      <div className="flex-1 flex flex-col md:flex-row h-[calc(100vh-64px)] overflow-hidden">
        {/* Media Section (Left/Top) */}
        <section className="flex-1 bg-surface-container-low relative overflow-hidden flex items-center justify-center p-4 md:p-12">
          <div className="absolute inset-0 bg-stone-200/20 mix-blend-overlay pointer-events-none"></div>
          <div className="relative w-full max-w-2xl aspect-[4/5] bg-white shadow-2xl shadow-stone-900/10 p-6 md:p-8 transform -rotate-1">
            <div className="w-full h-full relative overflow-hidden group">
              <img
                className="w-full h-full object-cover grayscale-[0.2] group-hover:grayscale-0 transition-all duration-700"
                alt="Dreamy morning view of Arashiyama Bamboo Grove with soft sunlight filtering through tall green bamboo stalks in Kyoto, Japan"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCxTsoYA56QUze-uzQasPivKneengRfZttqndryPPocseEHkVUOpUPyfNCUtYkOM2VxF3oh-XChEWe0fske-5ZFh-xC6din3UTRuEiuop_FYMkSU3ICC5HGWYdn41PGdcsoF-N9452G6IVRy08b1yIt4Ihk7wgDf5gs63tzzn6uSKoY_F20RHjBZOEZF_cSG5YIsnJY7hqnYeSlyHLZ1I7-cjJf2wV6P5MXd9NVBUZkJY9N0Lmszre1ZNNo9IBjdeFUJlum8ozTzmsu"
              />
              {/* Digital Postmark */}
              <div className="absolute top-4 right-4 md:top-8 md:right-8 opacity-40 transform rotate-12 select-none pointer-events-none">
                <div className="border-2 border-secondary rounded-full p-2 text-[10px] uppercase tracking-tighter text-secondary font-serif flex flex-col items-center leading-none">
                  <span>Arashiyama</span>
                  <span className="font-bold">2024</span>
                </div>
              </div>
            </div>
            <div className="mt-6 md:mt-8 flex justify-between items-end">
              <div>
                <h2 className="font-serif text-2xl text-on-surface leading-tight italic">
                  Morning at Arashiyama
                </h2>
                <p className="font-sans text-xs text-on-surface-variant tracking-widest mt-1">
                  KYOTO, JAPAN • OCTOBER 12
                </p>
              </div>
              <span className="material-symbols-outlined text-secondary opacity-30 text-4xl transform -rotate-12 cursor-pointer hover:opacity-100 transition-opacity">
                favorite
              </span>
            </div>
          </div>
        </section>

        {/* Comments & Reflections Panel (Right) */}
        <section className="w-full md:w-[420px] bg-surface flex flex-col border-l border-outline-variant/15 flex-shrink-0">
          <div className="p-8 border-b border-outline-variant/10">
            <h1 className="font-serif text-3xl font-light italic">
              Comments & Reflections
            </h1>
            <p className="font-sans text-xs text-on-surface-variant uppercase tracking-[0.2em] mt-2">
              Correspondence Archival
            </p>
          </div>

          <div className="flex-1 overflow-y-auto p-8 space-y-10 custom-scrollbar">
            {/* Comment 1: Elena Vance */}
            <article className="relative">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full overflow-hidden flex-shrink-0 bg-secondary-container">
                  <img
                    alt="Elena Vance"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDu7nrxSkpSMwqY37RGn_N5tIfZv19ks7U_LoLWTcMeKNBdyOOCSkxJrez0-juCPKZgVmoaaPUXIpKlF1o41_HEn7UU4bqsR9l5RK9cbccbaEtJzh60gurY-pEV95sIj4fr8_aI3vUAtZbK9X7i7S_7bakiuBN7AdU9lDergilBQevjVIuOkr9-TBzMkwi67ijL4RrUSJIGBHOu2UHo3WET9aoSrYJ0rXK7hyIa4hSTPKYNIUX7MYBMyUd5epATfPfreWAKlWdtUMst"
                  />
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-baseline mb-2">
                    <h3 className="font-sans font-semibold text-sm text-on-surface tracking-wide">
                      Elena Vance
                    </h3>
                    <span className="text-[10px] text-outline uppercase tracking-widest font-sans">
                      2h ago
                    </span>
                  </div>
                  <p className="font-serif text-base leading-relaxed text-on-surface-variant italic">
                    &quot;There is a particular kind of silence in these woods that feels ancient. You&apos;ve captured that silver light perfectly—the way it seems to hang suspended between the stalks.&quot;
                  </p>
                  <div className="mt-4 flex items-center gap-4">
                    <button className="flex items-center gap-1 text-[11px] text-outline font-sans tracking-wide hover:text-secondary transition-colors">
                      <span className="material-symbols-outlined text-sm">favorite</span>{" "}
                      12
                    </button>
                    <button className="text-[11px] text-outline font-sans tracking-wide hover:text-secondary transition-colors">
                      Reply
                    </button>
                  </div>
                </div>
              </div>
            </article>

            {/* Comment 2: Marcus Thorne */}
            <article className="relative">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full overflow-hidden flex-shrink-0 bg-primary-container">
                  <img
                    alt="Marcus Thorne"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBQfcZmgYIaZhzrdxF4CXgHhlGpXAJoFTETbHNTAtJTDNVRVAhfDpAq9whotJTQnmtj-PlenvGX102CJqgzEarAFslGZLCa3bRF_ZKmhxVjlYkIYqaDG4P8FKlwhD3s-WNCAJj0taXGbUWWNhiMkY--RuMYzQcU74PHQMl0l6_sLmEkzAuIF9D4fqcGhoB6A16F3WM3ghdaUioDUWT68XA4B9vjr7k5WFdnNfxTUYo6VTmKMNVq4tvSOc7xjar-u96LlqmxRS2EGsED"
                  />
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-baseline mb-2">
                    <h3 className="font-sans font-semibold text-sm text-on-surface tracking-wide">
                      Marcus Thorne
                    </h3>
                    <span className="text-[10px] text-outline uppercase tracking-widest font-sans">
                      5h ago
                    </span>
                  </div>
                  <p className="font-serif text-base leading-relaxed text-on-surface-variant italic">
                    &quot;This reminds me of the journal entries from Basho. Minimalist, yet heavy with intent. The composition creates such a strong vertical tension.&quot;
                  </p>
                  <div className="mt-4 flex items-center gap-4">
                    <button className="flex items-center gap-1 text-[11px] text-outline font-sans tracking-wide hover:text-secondary transition-colors">
                      <span className="material-symbols-outlined text-sm">favorite</span>{" "}
                      8
                    </button>
                    <button className="text-[11px] text-outline font-sans tracking-wide hover:text-secondary transition-colors">
                      Reply
                    </button>
                  </div>
                </div>
              </div>
            </article>

            {/* Empty Space for quiet feel */}
            <div className="py-12 flex flex-col items-center justify-center opacity-40 pointer-events-none text-outline">
              <span className="material-symbols-outlined text-4xl mb-2">
                history_edu
              </span>
              <p className="text-[10px] uppercase tracking-[0.4em] font-sans">
                End of Correspondence
              </p>
            </div>
          </div>

          {/* Input Section */}
          <div className="p-8 bg-surface-container-lowest border-t border-outline-variant/10">
            <div className="relative">
              <textarea
                className="w-full bg-transparent border-b border-outline-variant/30 focus:border-on-surface focus:ring-0 outline-none font-serif italic text-lg py-2 resize-none placeholder:text-outline-variant transition-colors"
                placeholder="Add a thought..."
                rows={1}
              ></textarea>
              <div className="flex justify-between items-center mt-4">
                <div className="flex gap-4">
                  <button className="material-symbols-outlined text-outline hover:text-on-surface text-xl transition-colors">
                    attach_file
                  </button>
                  <button className="material-symbols-outlined text-outline hover:text-on-surface text-xl transition-colors">
                    mood
                  </button>
                </div>
                <button className="bg-on-background text-on-primary px-6 py-2 rounded-full font-sans text-xs font-medium tracking-widest uppercase hover:opacity-90 transition-opacity">
                  Post
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
