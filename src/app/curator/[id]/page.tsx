import React from "react";
import { TopAppBar } from "@/components/layout/TopAppBar";
import { PostcardItem } from "@/components/postcard/PostcardItem";

export default function CuratorProfilePage() {
  return (
    <>
      <TopAppBar />
      <div className="flex-1 min-w-0 pb-24">
        {/* Hero Section */}
        <section className="relative h-[614px] overflow-hidden bg-surface-container-low">
          <img
            alt="Wide cinematic shot of minimalist brutalist architecture in Milan under a soft grey winter sky, clean lines and serene atmosphere"
            className="w-full h-full object-cover grayscale opacity-90"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuD5TrmJXKhbKPlwRl_tyD0IwM13vJl1BjJ8KST0n95LBrIK8Y_PcDzAaftNDMgj30jdiTKJ5f4FD03W6nb5RfWW_kbayjaaoerzXO52TbiIO6cmKYBcOGIwf_tGLv5QEw71bcNPrDx7udn5qsRyJvvIshkByl0VKBf5LICzwE-riFHWP_ANAyxUJDxw3JDn9h8Unog7DQ_q1C-EYzemCdtM2En2bZpJBI01BfJJpKAoAGTXaRuOf7kd1JJkE5YD5hxKk7RWLIi3-vlP"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent"></div>
        </section>

        {/* Profile Info Overlay */}
        <section className="max-w-6xl mx-auto px-6 -mt-32 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end gap-8 pb-12">
            <div className="flex-1 space-y-6">
              <h1 className="text-6xl lg:text-[4.5rem] font-serif text-on-surface leading-tight tracking-tight">
                Elena Moretti
              </h1>
              <p className="max-w-md text-xl font-serif italic text-on-surface-variant leading-relaxed">
                &quot;Capturing the architectural ghosts of Milan through a 35mm lens.&quot;
              </p>
              <div className="flex gap-8 items-center pt-2">
                <div className="flex flex-col">
                  <span className="text-2xl font-serif text-on-surface">142</span>
                  <span className="text-[10px] uppercase tracking-widest font-label text-on-surface/50">
                    Postcards
                  </span>
                </div>
                <div className="flex flex-col">
                  <span className="text-2xl font-serif text-on-surface">12.8k</span>
                  <span className="text-[10px] uppercase tracking-widest font-label text-on-surface/50">
                    Followers
                  </span>
                </div>
              </div>
            </div>
            <div className="flex gap-4 pb-4">
              <button className="px-8 py-3 bg-on-background text-surface text-sm font-label font-medium rounded-full hover:opacity-90 transition-opacity">
                Follow
              </button>
              <button className="px-8 py-3 bg-surface-container-high text-on-surface text-sm font-label font-medium rounded-full hover:bg-surface-container-highest transition-colors">
                Message
              </button>
            </div>
          </div>

          {/* Curated Grid */}
          <div className="py-16">
            <div className="flex justify-between items-center mb-12">
              <h2 className="font-serif text-3xl italic">Recent Postcards</h2>
              <div className="flex gap-2">
                <span className="w-8 h-[1px] bg-outline-variant/30 self-center"></span>
                <span className="text-[10px] uppercase tracking-widest text-on-surface/50">
                  Scroll to explore
                </span>
              </div>
            </div>

            <div className="grid grid-cols-12 gap-12">
              <PostcardItem
                id="postcard-1"
                title="The Brutalist Winter"
                category="MILAN"
                date="January 2024"
                imageSrc="https://lh3.googleusercontent.com/aida-public/AB6AXuCgToAcNECgXrq6Z4tqFDVx-lWJlFQav5y6wyCpYTD2xbiSKCXNJJze0dGlNUXUgiWHYHiS8hnOHdhgWDe5bTOYGEB_zs7QE58sCZPptx-FCMBkXc2Fj0agwBsHL5vZ3eiRUgiCNbYmwuLwHOaxwq_eggJP2WWPLhrulPtTb9dH0_Gv3b-Af7qlEvOCzlWPKEK9PAIk05QHdOIIvd_caC-ul4hjhutTMNTS9aUaPZL8BKmj3j5-yeK2CfZMRNtxZxQyf0EMb1XRt8a0"
                imageAlt="Low angle shot of a concrete staircase in a brutalist building, dramatic shadows, monochromatic tones"
                postmark="POSTMARK 01"
                aspectRatio="aspect-[4/5]"
                colSpan="col-span-12 md:col-span-6 lg:col-span-4"
              />

              <PostcardItem
                id="postcard-2"
                title="Neon Nocturnes"
                category="SHINJUKU"
                date="December 2023"
                imageSrc="https://lh3.googleusercontent.com/aida-public/AB6AXuCUGkz4aLvpN0yGoipqbJ82F2CbZA7s1tDvGGge6P_hkHJUPxGueFE4KjU32s29oizmb_LeIKq6ou2txGyt-5IOI1cF7qu9gcZF61tAMt0StmPyJu_dX_yryhZiuwMxIaXsalTX06RUYUIA0rDK1fiEzcnaXAgbJnqnQU-NAKc-DJWr9t2DWI09t-Fh7WHbZzbLshecrJW-kjMmpvU0o-0aFx0M8t5a0hYVqRA9bEo7PnzB392GE8kINqM_JKyl6YUSe1it2gyC6vJB"
                imageAlt="Soft focused neon lights reflected in rain-slicked pavement at night, cinematic teal and orange tones, atmospheric"
                postmark="POSTMARK 02"
                aspectRatio="aspect-[4/5]"
                colSpan="col-span-12 md:col-span-6 lg:col-span-4"
                customClasses="md:translate-y-12"
              />

              <PostcardItem
                id="postcard-3"
                title="The Silent Library"
                category="BOLOGNA"
                date="November 2023"
                imageSrc="https://lh3.googleusercontent.com/aida-public/AB6AXuCxE7E-gHHfrNP3CfMF0k6pTyH9XL8xmsuo7vT8_ofX_-hVEvStP9kv8c8BZO0UQphtP3ouMVT0ARtrrLtOLgqKpN-mMtCZwnXZScK5XnDTkaV_43LtpqZ6iDD_aj2nlo2ov3AL2jsUEu9MSkCGa61WHtHo_06sfCN2THBKsHO6RRg5NYk0QgNc3zgq__unfqtuMWaIT5fcQfJ1TAkgPMhZbs5Tvsk-q3HtEmQPh-Wv5IYBNvRNVBzU-Ox_IO30fdxozObUqhw_sz2x"
                imageAlt="Minimalist interior of an old library with high ceilings, soft dust motes dancing in shafts of afternoon sunlight"
                postmark="POSTMARK 03"
                aspectRatio="aspect-[4/5]"
                colSpan="col-span-12 md:col-span-6 lg:col-span-4"
              />
            </div>
          </div>

          {/* Footer spacer */}
          <div className="py-24 text-center">
            <span className="w-12 h-12 inline-flex items-center justify-center rounded-full bg-surface-container-low">
              <span className="material-symbols-outlined text-secondary opacity-30">
                filter_vintage
              </span>
            </span>
            <p className="mt-4 text-[10px] uppercase tracking-[0.2em] font-label text-on-surface/30">
              End of Curator&apos;s Feed
            </p>
          </div>
        </section>
      </div>
    </>
  );
}
