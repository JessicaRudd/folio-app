import React from "react";
import { TopAppBar } from "@/components/layout/TopAppBar";

export default function MessagesPage() {
  return (
    <>
      <TopAppBar />
      <div className="p-12">
        {/* Page Header */}
        <header className="mb-16">
          <h2 className="text-6xl font-serif text-on-surface mb-4 tracking-tight">
            Messages
          </h2>
          <p className="text-on-surface-variant font-body max-w-lg leading-relaxed">
            Connecting with curators and fellow collectors. Every conversation is a shared discovery.
          </p>
        </header>

        {/* Conversations Grid (Bento Style) */}
        <div className="grid grid-cols-12 gap-8">
          {/* Active Conversation Panel */}
          <div className="col-span-12 lg:col-span-8 flex flex-col">
            <div className="bg-surface-container-lowest rounded-xl shadow-sm overflow-hidden flex flex-col h-[650px]">
              {/* Conversation Header */}
              <div className="p-6 bg-surface-bright flex justify-between items-center border-b border-surface-container-high/50">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full overflow-hidden">
                    <img
                      className="w-full h-full object-cover"
                      alt="professional male portrait with artistic soft lighting, wearing dark minimalist clothing against a neutral studio background"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuCBz1ZjiGeMHckMaMbWUdQHZhFMxlrgsFu9wxCTDQLZk3ey6g0d_nZQ0Tg2rwA7AOpxKCg7hywpKGwIoEOWYJV3x4oIGuEWSUenqMOZgkee4pBO27FuyJhzTPQyQK-GCoiILMPM4Fp7HZBqMynuBxHF12n4MINBrIcTPFS7WQuDJx3pA-r_EzC2IU6Z8x8CLML732ezfGeCHTcvR7BBds7OLeWGusg3tCL2GNYvhfUafqJVOvxfowLnEwc__B35eaDV0tpuZ-6lFVIl"
                    />
                  </div>
                  <div>
                    <h3 className="font-serif text-xl text-on-surface">Julian Thorne</h3>
                    <p className="text-xs text-secondary tracking-widest uppercase mt-1">
                      Senior Curator
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <button className="p-2 text-on-surface-variant hover:text-on-surface transition-colors">
                    <span className="material-symbols-outlined">call</span>
                  </button>
                  <button className="p-2 text-on-surface-variant hover:text-on-surface transition-colors">
                    <span className="material-symbols-outlined">more_vert</span>
                  </button>
                </div>
              </div>

              {/* Message Thread */}
              <div className="flex-1 overflow-y-auto p-8 space-y-8 bg-surface-container-low/30">
                {/* Outgoing Message */}
                <div className="flex flex-col items-end gap-2">
                  <div className="bg-on-background text-surface p-4 rounded-xl max-w-md text-sm leading-relaxed rounded-tr-sm">
                    Julian, I&apos;ve just uploaded the new &quot;Brutalist Botany&quot; series to the archive. I&apos;d love your thoughts on the sequence.
                  </div>
                  <span className="text-[10px] text-on-surface-variant font-medium tracking-wider">
                    10:42 AM
                  </span>
                </div>

                {/* Incoming Message */}
                <div className="flex flex-col items-start gap-2">
                  <div className="flex gap-3 items-end">
                    <div className="w-8 h-8 rounded-full overflow-hidden flex-shrink-0">
                      <img
                        className="w-full h-full object-cover"
                        alt="minimalist portrait of a man with short hair in soft natural light"
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuCLyB3Q-O_TSTVDP3BZBTYbNBqxdrqVX0j_lT60rlPscl6sjgXRpDSbyS1lKvz8MxbB8ZE9kbK_-MOoq1Zc1wjfBd4iVgNaYBsgJuQEE4V5cNROquXuOUVUIfIzx6RAZDyk4EQ2FievZsRy67TAUs2RUZ29YyW1hLhN1PhrwvpAMLhtm3NZoQaFfqFaNGasHh8_mXJrf2xvTSRc1wdK54WIQFpNrRgCYDYBTP1EZQbaqsglvIiPoC3QlNt7myjeMR8G87KJCKfo-GNE"
                      />
                    </div>
                    <div className="bg-surface-container-lowest p-4 rounded-xl max-w-md text-sm leading-relaxed border border-outline-variant/20 rounded-tl-sm">
                      The textures are exquisite. I particularly enjoy the tension between the concrete and the fern. I suggest moving the monochrome study to the third slot.
                    </div>
                  </div>
                  <span className="text-[10px] ml-11 text-on-surface-variant font-medium tracking-wider">
                    11:15 AM
                  </span>
                </div>

                {/* Image Postcard Message (Incoming) */}
                <div className="flex flex-col items-start gap-2">
                  <div className="flex gap-3 items-end">
                    <div className="w-8 h-8 rounded-full overflow-hidden flex-shrink-0">
                      <img
                        className="w-full h-full object-cover"
                        alt="minimalist portrait of a man"
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuD-jCO6KBjo9V-fvvK2eTmGpCM6dlnEGeEmSC9TZqRPnDmKgayIFQYjtzUiWXQYg76-wzZSIKSROcRC4bjGznb755FeN8M2Y1OAl6qkh6YqPAXqP0BleGegcAtHXvZi-DuaBc84cdy54Xo8n8toeo4L-n_GHxGXY-H6SJIvZwexIKwJlkXvi7d_JplygR1sckfQ-gsgCzIbqJ5Hs9VbjA-mf5zRKx03rZpGJ4Vkev9aACWVp-hJxbdS6w4oytYMV_L9LFcSdtPbj4DL"
                      />
                    </div>
                    <div className="bg-surface-container-lowest p-2 rounded-xl max-w-xs border border-outline-variant/20 shadow-sm overflow-hidden transform -rotate-1 rounded-tl-sm cursor-pointer hover:shadow-md transition-shadow">
                      <img
                        className="rounded-lg w-full mb-2 object-cover aspect-video"
                        alt="monochrome architectural photograph of a spiral concrete staircase with dramatic shadows and light"
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuBS6FimgOuMSDRVrlKtmzq2yO9s5s0y3JaefHGT5Y1zZZO0nwoMeig1ep22hArHykjLPUqvb30yI2HeZRA0pELeeZalUKnKXS9pUzcZVvnOlyi9nrUJD-Js2YivdDfTiHNdGUPeg3F96FVcSbfoKZEpqLUxUuRHoPnfX3ebpnwqhCDEHvfzIPL6SF5tO4VwDnQIkBwFaTCBRj6ey_u3tpzwl3fVYC6v6csL_TmCM3CNhJecz_fdnUNm-0projJgJDNMSe83QS9BJxLC"
                      />
                      <div className="p-2">
                        <p className="text-xs font-serif italic text-on-surface">
                          This is the study I was referring to.
                        </p>
                      </div>
                    </div>
                  </div>
                  <span className="text-[10px] ml-11 text-on-surface-variant font-medium tracking-wider">
                    11:16 AM
                  </span>
                </div>
              </div>

              {/* Message Input */}
              <div className="p-6 bg-surface-bright border-t border-outline-variant/20">
                <div className="flex items-center gap-4 bg-surface-container-low px-4 py-2 rounded-full border border-outline-variant/10">
                  <span className="material-symbols-outlined text-outline cursor-pointer hover:text-on-surface transition-colors">
                    attach_file
                  </span>
                  <input
                    className="flex-1 bg-transparent border-none text-sm focus:ring-0 outline-none placeholder:text-outline"
                    placeholder="Compose your response..."
                    type="text"
                  />
                  <button className="w-8 h-8 rounded-full bg-on-background flex items-center justify-center text-surface hover:opacity-90 transition-opacity">
                    <span className="material-symbols-outlined text-sm">send</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Curators List (Sidebar) */}
          <div className="col-span-12 lg:col-span-4 space-y-6">
            <div className="flex flex-col gap-4">
              <h4 className="text-xs font-medium uppercase tracking-widest text-outline px-2">
                Recent Curators
              </h4>

              {/* Conversation Item: Julian (Active) */}
              <div className="group flex items-center gap-4 p-4 rounded-xl bg-surface-container-highest transition-all cursor-pointer">
                <div className="relative">
                  <div className="w-14 h-14 rounded-full overflow-hidden">
                    <img
                      className="w-full h-full object-cover"
                      alt="portrait of a man"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuBLlIYMENUXZCMrO3L2vtgCWier7G-pA_ZIcnBwOzqBVT0OH-yRDhp9bfjoqQDXopFcbCFHZr4LJ6b7Yol_MukS3-I01H-Spfs-vv4-0JNBt4W0ga5U8Wt7pX_vm93RMqcN9yqCpDAo-9EX8aIug5Cjw_lWj85rIykxgUoaD40CpXlZhfg5pbtVMePcbJj7a6Tc1Ki3EYxukgJeLyZSpR0FX3xwGP95hteQRj5zzBbMIChAS3XKtbgkUJRpEeUfU-8ksvcSYAIubiPn"
                    />
                  </div>
                  <div className="absolute bottom-0 right-0 w-3 h-3 bg-secondary rounded-full border-2 border-surface-container-highest"></div>
                </div>
                <div className="flex-1 w-0">
                  <div className="flex justify-between items-start mb-0.5">
                    <h5 className="font-serif text-lg text-on-surface truncate">
                      Julian Thorne
                    </h5>
                    <span className="text-[10px] text-on-surface-variant flex-shrink-0 pt-1">
                      11:16 AM
                    </span>
                  </div>
                  <p className="text-xs text-on-surface font-medium truncate">
                    This is the study I was referring to.
                  </p>
                </div>
              </div>

              {/* Conversation Item: Elena */}
              <div className="group flex items-center gap-4 p-4 rounded-xl hover:bg-surface-container transition-all cursor-pointer">
                <div className="w-14 h-14 rounded-full overflow-hidden">
                  <img
                    className="w-full h-full object-cover"
                    alt="close-up portrait of a woman with curly hair looking directly at camera with a soft neutral expression"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuB1UYISuqkng9p2gcGERYrkw_6QB1miO8Q_FodL6dtTdcgfa4BxePQuX76MAe8Rz-XrvGtfR4QlIKZ9PIS0lSCcjL0B96G-6grup8VPZReTzKqGq59tFvoMXYVGlNWPtIM_kzFNXzkblaRWb9qreMeI4yBFYgE9JCKqymW8Ovg_J-1Wg1LvN-0y_9zyHCOF-4OFvEC7702Cyt_kMh-7MR9F5Af070JUaRoLcK6f-OJiA2q7SWlpvFaKBd1b35PF4siHrdKYoXjcveDr"
                  />
                </div>
                <div className="flex-1 w-0">
                  <div className="flex justify-between items-start mb-0.5">
                    <h5 className="font-serif text-lg text-on-surface truncate">
                      Elena Rossi
                    </h5>
                    <span className="text-[10px] text-outline flex-shrink-0 pt-1">
                      Yesterday
                    </span>
                  </div>
                  <p className="text-xs text-outline truncate">
                    The exhibition dates have been finalized for the Venice...
                  </p>
                </div>
              </div>

              {/* Conversation Item: Marcus */}
              <div className="group flex items-center gap-4 p-4 rounded-xl hover:bg-surface-container transition-all cursor-pointer">
                <div className="w-14 h-14 rounded-full overflow-hidden">
                  <img
                    className="w-full h-full object-cover"
                    alt="portrait of a man with short black hair and glasses in a soft lit indoor environment"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuD_EfVKo89vf34JADFLrfLSyie-3MWmus-y1a6fmezmszveh_Q5nXxlvF1UAWrvzThdjIao3FJwohxnMeoT0tws1g2kOWaJlUwt4y1a4BdZ9T7vzqRB8y_W_q2WCgYpOnAHPyK8gY7XioXO0UaEko2qSgj1Q2_UswZ_nx4-F8sl-6q7rtQIEr9fBjqdmy2TFAfeTbnW6_lTis6uwMNss30a6kNZ38nnk8JYFSQUEUeeoblZsTmtHNDkce5FYwXLOOuA8rKS4gmgbymf"
                  />
                </div>
                <div className="flex-1 w-0">
                  <div className="flex justify-between items-start mb-0.5">
                    <h5 className="font-serif text-lg text-on-surface truncate">
                      Marcus Chen
                    </h5>
                    <span className="text-[10px] text-outline flex-shrink-0 pt-1">
                      Tue
                    </span>
                  </div>
                  <p className="text-xs text-outline truncate">
                    Would you be interested in collaborating on the upcoming...
                  </p>
                </div>
              </div>
            </div>

            {/* Postcard Preview Placeholder (Curator Tip) */}
            <div className="bg-secondary-container/30 p-6 rounded-xl relative overflow-hidden group mt-8">
              <div className="absolute top-4 right-4 rotate-12 opacity-40">
                <span className="material-symbols-outlined text-secondary text-5xl">
                  potted_plant
                </span>
              </div>
              <h6 className="font-serif text-on-secondary-container mb-2">
                Curator Tip
              </h6>
              <p className="text-xs text-on-secondary-container/80 leading-relaxed max-w-[80%]">
                Maintain a consistent visual dialogue with your curators to increase archive visibility.
              </p>
              <div className="mt-4 flex justify-end">
                <span className="text-[10px] font-medium uppercase tracking-widest text-on-secondary-container cursor-pointer border-b border-on-secondary-container/20 pb-0.5 hover:border-on-secondary-container transition-colors relative z-10">
                  Learn More
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
