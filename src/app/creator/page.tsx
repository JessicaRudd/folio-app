import React from "react";

export default function CreatorPage() {
  return (
    <>
      {/* TopAppBar - Custom for Creator */}
      <header className="docked full-width top-0 sticky z-40 bg-surface/80 backdrop-blur-xl flex justify-between items-center px-12 py-6">
        <div className="flex items-center gap-6">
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
          <button className="hover:opacity-70 transition-opacity p-2">
            <span className="material-symbols-outlined">settings</span>
          </button>
          <button className="bg-on-background text-surface px-6 py-2 rounded-full text-sm font-medium hover:opacity-90 transition-all">
            Publish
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
                <div className="border-2 border-secondary rounded-full w-20 h-20 flex items-center justify-center text-secondary font-serif italic font-bold">
                  PARIS
                </div>
              </div>
              
              {/* Image Canvas */}
              <div className="aspect-[4/5] bg-surface-dim relative">
                <img
                  className="w-full h-full object-cover grayscale-[20%] hover:grayscale-0 transition-all duration-700"
                  alt="Dreamy wide angle shot of Parisian street architecture in soft morning mist with golden sunlight hitting stone buildings"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDbafAGqKr-bmYJaezsMt_8OEUU-oBPwrAwxvbsoS_4wYhJVjibZGtIsZFlBWcbXOnWY5Qoo06oB--JjH1r5ZMoMFXiySXcL1R6Nu7nz-N-m5ac9HnYjxRkliRoWvIwbeosbCJUc-qblQi7q4XyMfrtl90BAuoONehIJ4TGU6jw3A9iwfzXUusGNsZ9khJWkdOHvylRtyqpVtghxDwCjukJX6uZCe89lTo8bDHK1KELnmvdqxQu2GogpGfeE-JT7N91-9xkC3RU7Hl8"
                />
                {/* Floating Location Badge */}
                <div className="absolute bottom-6 left-6 flex items-center gap-2 bg-surface/90 backdrop-blur-md px-4 py-2 rounded-full shadow-sm">
                  <span className="material-symbols-outlined text-sm text-secondary">
                    location_on
                  </span>
                  <span className="text-xs font-medium tracking-wide text-on-surface">
                    Le Marais, 3rd Arr.
                  </span>
                </div>
              </div>

              {/* Caption Overlay (Preview) */}
              <div className="p-10 bg-surface">
                <p className="font-serif text-3xl leading-relaxed text-on-surface italic mb-4">
                  &quot;The light here feels like a quiet conversation between the stones and the sky...&quot;
                </p>
                <div className="flex items-center gap-4 border-t border-outline-variant/10 pt-6">
                  <div className="w-8 h-8 rounded-full bg-secondary-container flex items-center justify-center">
                    <span className="material-symbols-outlined text-xs text-on-secondary-container">
                      music_note
                    </span>
                  </div>
                  <span className="text-xs font-medium text-on-surface-variant uppercase tracking-tighter">
                    Listening to: Clair de Lune • Debussy
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Editorial Controls */}
          <div className="col-span-12 lg:col-span-5 flex flex-col gap-10">
            {/* Caption Editor */}
            <section className="space-y-6">
              <label className="font-serif text-4xl text-on-surface-variant font-extralight block">
                The Narrative
              </label>
              <div className="relative">
                <textarea
                  className="w-full bg-transparent border-b-2 border-outline-variant/30 focus:border-on-background outline-none transition-colors resize-none font-serif text-2xl leading-relaxed p-0 placeholder:text-surface-dim text-on-surface"
                  placeholder="Write your digital ephemera..."
                  rows={6}
                ></textarea>
                <div className="mt-2 text-right">
                  <span className="text-[10px] uppercase tracking-widest text-outline">
                    Journal Entry 042
                  </span>
                </div>
              </div>
            </section>

            {/* Location Tagging */}
            <section className="p-8 bg-surface-container-low rounded-xl space-y-4">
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
                  defaultValue="Le Marais, Paris"
                />
              </div>
            </section>

            {/* Music Search (Apple Music Integration UI) */}
            <section className="p-8 bg-surface-container-low rounded-xl space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold uppercase tracking-widest text-on-surface">
                  Atmosphere
                </h3>
                <span className="material-symbols-outlined text-[#FA2D48]" style={{ fontVariationSettings: "'FILL' 1" }}>
                  music_note
                </span>
              </div>
              <div className="relative">
                <span className="absolute right-4 top-1/2 -translate-y-1/2 material-symbols-outlined text-outline text-sm">
                  search
                </span>
                <input
                  className="w-full bg-surface-container-lowest rounded-lg py-3 px-4 text-sm border-none outline-none"
                  placeholder="Find a soundtrack..."
                  type="text"
                />
              </div>

              {/* Results List */}
              <div className="space-y-3">
                <div className="flex items-center gap-4 p-3 hover:bg-surface-container-highest transition-colors rounded-lg cursor-pointer group">
                  <div className="w-12 h-12 bg-on-background rounded-sm overflow-hidden flex-shrink-0">
                    <img
                      className="w-full h-full object-cover"
                      alt="Album art with minimalist classical aesthetic, muted tones"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuAcaEykay-G11v8COkfrOBRR9dEC6oP848USrltVV-IlF5w2CBnjgxYznDn58WJVia1CcwlVcm7S0uRx53Cxe4M3Fg5NEdYJkSUQzoQCxtQMXcRf1_admtielsyPAobN43ymI1VcAazpceAVrdTnbxuCzyoL2rnIi200-qnYWms3G6hkqNhhkQv34kPcbliWf5Uv0XUd-6-IgLcxr_OnS6kYeebo5T7wUVOpbmCs1wJyKj_LGjmUan69QRyInRHUWdCatd7Z-LFvjuG"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold truncate text-on-surface">
                      Clair de Lune
                    </p>
                    <p className="text-xs text-outline truncate">Claude Debussy</p>
                  </div>
                  <span className="material-symbols-outlined text-outline opacity-0 group-hover:opacity-100 transition-opacity">
                    check_circle
                  </span>
                </div>

                <div className="flex items-center gap-4 p-3 hover:bg-surface-container-highest transition-colors rounded-lg cursor-pointer group">
                  <div className="w-12 h-12 bg-on-background rounded-sm overflow-hidden flex-shrink-0">
                    <img
                      className="w-full h-full object-cover"
                      alt="Jazz album cover with dark moody atmosphere and golden highlights"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuD9b2R93wIr1jTdP9Uf3NuRVxDIuN5xMueSUKSBH9pbpCJTmbVksYleDlZDcGm1tPYkwKtKh0_MaPbdTY9SsG7QP2A2hayEPrj7htrv_8-QWr4t-_8QTqFJWT9Ty1dw7S_IUiva3dQpw21275yy3GJdm4oNZrg-zOsBcrj8Lxuci7PZipaf2Be4vSpIj_zPxf-mnTyPlfbEO_TzHtq4D6v8nX3W21uAfHqBWnfwApWJ7vW0m2Rtd1JDhc2csJRnKVUJ2OOJYGFUtRt6"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold truncate text-on-surface">
                      Parisian Thoroughfare
                    </p>
                    <p className="text-xs text-outline truncate">Bud Powell</p>
                  </div>
                  <span className="material-symbols-outlined text-outline opacity-0">
                    check_circle
                  </span>
                </div>
              </div>
            </section>

            {/* Actions */}
            <div className="grid grid-cols-2 gap-4 mt-auto pt-6">
              <button className="flex items-center justify-center gap-2 border-b-2 border-outline-variant/20 py-4 text-sm font-medium hover:border-on-background transition-all text-on-surface">
                <span className="material-symbols-outlined text-sm">save</span>
                Save Draft
              </button>
              <button className="flex items-center justify-center gap-2 bg-secondary-container text-on-secondary-container py-4 rounded-xl text-sm font-medium hover:brightness-95 transition-all">
                <span className="material-symbols-outlined text-sm">
                  collections
                </span>
                Add to Archive
              </button>
            </div>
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
