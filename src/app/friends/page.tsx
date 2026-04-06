import React from "react";
import { TopAppBar } from "@/components/layout/TopAppBar";

export default function FriendsPage() {
  return (
    <>
      <TopAppBar />
      <div className="p-12">
        {/* Header Section */}
        <section className="mb-16">
          <h1 className="font-serif text-6xl md:text-8xl text-on-surface tracking-tighter mb-4 leading-none italic">
            Fellow Curators
          </h1>
          <p className="text-on-surface-variant font-light text-lg max-w-xl">
            Connecting with the minds behind the most inspiring collections. Your directory of digital diarists and visual archivists.
          </p>
        </section>

        {/* Featured Network Grid (Asymmetric) */}
        <section className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-24">
          {/* Person 1: Large Card */}
          <div className="md:col-span-7 group">
            <div className="bg-surface-container-low rounded-xl overflow-hidden p-8 transition-all hover:bg-surface-container duration-500 h-full">
              <div className="flex flex-col md:flex-row gap-8 items-stretch h-full">
                <div className="w-full md:w-1/2 aspect-[4/5] overflow-hidden rounded-lg">
                  <img
                    className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                    alt="fashion editorial portrait of a woman looking thoughtfully away, soft cinematic lighting, neutral tones"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDyhjfN5W8VhMXOJy-APA2G2FjK1-Mp98vOFgnOdxHQRqVbIBLoaWpVNHbrJMsYBCkUENdCfNcPgD5q4yjGrLvdK7XxH2SmDHQWPzYuYBpMM0Ljl2HXfJXOayrkE4O4mJwEb_Yo-F_30yd_vwbOPLiFGigNwogL86rxU6oB1ZUrWLntHu5yYceU0u8pTuOh3Y04kvVHQ0FgnqmAObSwtxyvTyfvNtJCkIxq5D9D3QX9sgPnwe0rWJW01bOIwZGax_AdRRo-iN6bj8sT"
                  />
                </div>
                <div className="w-full md:w-1/2 flex flex-col justify-between py-4">
                  <div>
                    <span className="font-sans text-[10px] uppercase tracking-widest text-outline block mb-2">
                      Editor-in-Chief
                    </span>
                    <h3 className="font-serif text-4xl mb-4">Elena Moretti</h3>
                    <p className="text-on-surface-variant text-sm leading-relaxed mb-6 italic">
                      &quot;Seeking the architectural ghosts of Milan through a 35mm lens.&quot;
                    </p>
                    <div className="flex flex-wrap gap-2 mb-8">
                      <span className="px-3 py-1 bg-surface-container-highest text-[10px] rounded-full uppercase tracking-tighter text-on-surface-variant">
                        Minimalism
                      </span>
                      <span className="px-3 py-1 bg-surface-container-highest text-[10px] rounded-full uppercase tracking-tighter text-on-surface-variant">
                        Architecture
                      </span>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <button className="px-6 py-2 bg-on-background text-surface text-xs font-medium rounded-full uppercase tracking-widest hover:opacity-90 transition-opacity">
                      Message
                    </button>
                    <button className="px-6 py-2 border border-outline-variant text-on-surface-variant text-xs font-medium rounded-full uppercase tracking-widest hover:bg-surface-container-highest transition-colors">
                      Following
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Person 2 & 3: Stacked Small */}
          <div className="md:col-span-5 flex flex-col gap-8">
            {/* Curator Card */}
            <div className="bg-surface-container-low rounded-xl p-6 flex flex-col lg:flex-row items-center lg:items-start text-center lg:text-left gap-6 flex-1 justify-center">
              <div className="h-24 w-24 flex-shrink-0 rounded-full overflow-hidden border-2 border-surface">
                <img
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                  alt="minimalist headshot of a man with short hair in a linen shirt, natural outdoor lighting"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBgNxyIJRCYejB5D1dDK5wqWaOpCPoNNbO3XK2u0qE1JtKuNWlQZjbUPs5zhcGqy1P4g5r0ZS6TAmSYOSJTWGdN1ht5t72rB3ApDfckK_KvaS02WXNILEX3upspTOJsPFklO-2D4gTflkfetOrcVJYxFrKD9yldsLihvS5DvBxMcnppL-KAb-wKaqU7Dt4Q4xcH7HWMDskn744J3nT4MFQAzltVSwqiRJFEuQ-ksSmWHgCpWZu6OuZydJKby6ewoMgpEe1kW0J8RFIP"
                />
              </div>
              <div className="flex-1 flex flex-col justify-center h-full">
                <h4 className="font-serif text-2xl mb-1">Julian Thorne</h4>
                <p className="text-on-surface-variant text-xs mb-3 italic uppercase tracking-wide">
                  Recent: The Brutalist Winter
                </p>
                <div>
                    <button className="text-on-background text-[10px] font-bold uppercase tracking-widest underline decoration-outline-variant underline-offset-4 hover:decoration-on-background transition-colors">
                    Follow Curator
                    </button>
                </div>
              </div>
            </div>

            {/* Curator Card */}
            <div className="bg-surface-container-low rounded-xl p-6 flex flex-col lg:flex-row items-center lg:items-start text-center lg:text-left gap-6 flex-1 justify-center">
              <div className="h-24 w-24 flex-shrink-0 rounded-full overflow-hidden border-2 border-surface">
                <img
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                  alt="vibrant portrait of a woman with curly hair laughing, golden hour light, blurred park background"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDS5ANsE4tmJfFimqIeYSborKYpiN4s6QlQfO4bYj--SGQvDmPxS09KX4yRmGCv9-Qa46WzCVbnX3AZaFJDALGdyUDV2WKylESXIyScnwkEFmYG9zLJej8MtogScIKwVXBxNOve3-fLbShIch903fvBGL7-huTfKOUjnRUH7X3SdzrT-y3Ljfa75VQHhMoWekBGnnkMn6H72Ny2YODAJGgyAAC63iOhsmYa0DTEtIql_JyA-XfywQRQpKpY3t3jBk-tjxoGSrrhUiHL"
                />
              </div>
              <div className="flex-1 flex flex-col justify-center h-full">
                <h4 className="font-serif text-2xl mb-1">Sasha Kim</h4>
                <p className="text-on-surface-variant text-xs mb-3 italic uppercase tracking-wide">
                  Recent: Neon Nocturnes
                </p>
                <div>
                    <button className="text-on-background text-[10px] font-bold uppercase tracking-widest underline decoration-outline-variant underline-offset-4 hover:decoration-on-background transition-colors">
                    Follow Curator
                    </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Directory Section */}
        <section className="mb-24">
          <div className="flex justify-between items-end mb-8 border-b border-outline-variant/30 pb-4">
            <h2 className="font-serif text-3xl">Active Circle</h2>
            <span className="text-[10px] uppercase tracking-widest text-outline">
              128 Curators
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {/* Curator Item */}
            <div className="group cursor-pointer">
              <div className="aspect-square bg-surface-container-low rounded-full mb-6 overflow-hidden relative">
                <img
                  className="w-full h-full object-cover grayscale transition-transform duration-700 group-hover:scale-105"
                  alt="artistic close-up profile of a person with unique features, soft shadows, warm neutral tones"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAL3b4zUa46oh4-sRINhvMARyaiz3iIYoJ2iAH0njIfhFosENi2FfGZkZ0B7ZswpraSStHec-69OQtRKonKVp66IMkr6d89XyelHilS-baHN5VXAhb7A_1_Jeo5-2y0-orDkc81PkfdVoV_-uUmeh6QpZhHcPSe32YVYz1YG3bZgECOB2Ro75SNIcP5B7em4p7zBFnoahpphm3udy21x1yPr40ctBsHTlWJ9dbqtW5U0p4lWq9aZwMoN2gnOEuEORlU1063h5SPoB4l"
                />
                <div className="absolute inset-0 bg-on-background/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="material-symbols-outlined text-surface text-4xl">
                    add
                  </span>
                </div>
              </div>
              <h5 className="font-serif text-xl text-center mb-1">Liam Chen</h5>
              <p className="text-[10px] uppercase tracking-widest text-outline text-center">
                Pacific Archives
              </p>
            </div>

            {/* Curator Item */}
            <div className="group cursor-pointer">
              <div className="aspect-square bg-surface-container-low rounded-full mb-6 overflow-hidden relative">
                <img
                  className="w-full h-full object-cover grayscale transition-transform duration-700 group-hover:scale-105"
                  alt="portrait of a woman in a high-fashion pose with dramatic lighting, soft grain texture"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuABTHn-ddNpRCiRf44l5_ZXYE-MS5Uz_0hAwiMV1ZTJ0P-GD6yBqvTSyua0JTSvyvngrpZQLfns-LwcnArwZxv_0nCaTY2jV1Zy2O0u8C_Rv1zA37ecp3DumN2GFN4ZuPuIOJt7liw3poR_1_ihbus0M8yDb2IFZudf7mEeUyD2c1pH5dzVhOvBAIR4azCO0-AtzRvqTwcYbjdoTrk7LThcw3TI35vqrS8MjJP_cGaOfiQ8QCvFaxDHssntvYtSsbeb2cEIDyizySra"
                />
                <div className="absolute inset-0 bg-on-background/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="material-symbols-outlined text-surface text-4xl">
                    add
                  </span>
                </div>
              </div>
              <h5 className="font-serif text-xl text-center mb-1">Amara Okafor</h5>
              <p className="text-[10px] uppercase tracking-widest text-outline text-center">
                Earth & Clay
              </p>
            </div>

            {/* Curator Item */}
            <div className="group cursor-pointer">
              <div className="aspect-square bg-surface-container-low rounded-full mb-6 overflow-hidden relative">
                <img
                  className="w-full h-full object-cover grayscale transition-transform duration-700 group-hover:scale-105"
                  alt="close up headshot of a woman with a calm expression, soft morning light in a clean interior"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBxSZ3EIVQHw9tcXTE4TSH38Q8axP2WJ_0D5Zsagbkc4paMFnmqMP4CKl1qTzaXbOMDn8QtnW4w_G-N30KOOGB-CxoElSxzVya48fgOIlS89cW_XgRfCrnb0xl1ulVPPW5jf8Y40lE7pcIZP5D1C9hjGd6KsQcA7kOVPCxYfgVMUJ5BXhwvBfylNvKThMvmLFXZly1zunkOq7PZAvM_EE_bgirQzL5HNCSuCb5MsVzUmQOoVtVheU6Syy0sYUzw9lzy13zVrv2kFIRI"
                />
                <div className="absolute inset-0 bg-on-background/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="material-symbols-outlined text-surface text-4xl">
                    add
                  </span>
                </div>
              </div>
              <h5 className="font-serif text-xl text-center mb-1">Sophie Vales</h5>
              <p className="text-[10px] uppercase tracking-widest text-outline text-center">
                Linen & Light
              </p>
            </div>
          </div>
        </section>

        {/* Suggested Curators (Horizontal Scroll Style) */}
        <section className="bg-secondary-container/30 -mx-12 px-12 py-16 rounded-3xl">
          <div className="mb-10">
            <h2 className="font-serif text-3xl mb-2">New Perspectives</h2>
            <p className="text-on-surface-variant text-sm">
              Discover curators whose collections match your aesthetic.
            </p>
          </div>
          <div className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide">
            {/* Suggestion 1 */}
            <div className="min-w-[280px] bg-surface-container-lowest p-6 rounded-xl flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full overflow-hidden mb-4 border border-outline-variant/20">
                <img
                  className="w-full h-full object-cover"
                  alt="professional man smiling softly, minimal office background"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAwmVAOx5F6c7rdWdXmc_dt28tCoX04FJEr60oHT09mzyqm5rExpC0P6479Kcap1EFIndLwF3aZnLIDtQzE5ll2ipwpmUJCivL2GOxoytuElkhS_dT9i_BPYMn2UXkP3jDBU1gH4lr-iKWFFie7iei8k7eHrxeZ-Qitle4gS9KdKbE_NzFPDPnqR8gHgpXSnVMGADVerRqnnqu0k3f1DbdA67d8ggX3BYLFvLetXOfcBTEO8HFdDaIfzYq8QHm0sAu86a6w0E2yQfG7"
                />
              </div>
              <h6 className="font-serif text-lg mb-1">David Park</h6>
              <p className="text-[10px] text-outline uppercase tracking-widest mb-4">
                Tokyo Street
              </p>
              <button className="w-full py-2 bg-secondary text-surface text-[10px] font-bold uppercase tracking-widest rounded-full hover:bg-secondary-dim transition-colors">
                Follow
              </button>
            </div>

            {/* Suggestion 2 */}
            <div className="min-w-[280px] bg-surface-container-lowest p-6 rounded-xl flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full overflow-hidden mb-4 border border-outline-variant/20">
                <img
                  className="w-full h-full object-cover"
                  alt="woman looking directly at camera with neutral expression, soft lighting"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuB-am3xxhASCRGdD1HctSX6VuYtR15G7QGqmeF8emmGfDX079tlgtBtmUcF6-2FIycQ1LLS90ZVcXMuDPLdb_7HpJrMIm3OEgzVcxLylFC6BOIMa5bWgfFDzWUVzKubFHjocxHg5NvkgGnTqY44WSPFYEVlKkUt8SBLnDFjH_zH7SaGpix_fbKiwsj4vv30tB_0TNp0vPkNB8C1urQqusYs29cUBJuwjTsG3aKnyras7LZB02_OHRLvVwc2SxC95ZA7V4deaSsGWY_V"
                />
              </div>
              <h6 className="font-serif text-lg mb-1">Ines Roux</h6>
              <p className="text-[10px] text-outline uppercase tracking-widest mb-4">
                Parisian Mornings
              </p>
              <button className="w-full py-2 bg-secondary text-surface text-[10px] font-bold uppercase tracking-widest rounded-full hover:bg-secondary-dim transition-colors">
                Follow
              </button>
            </div>

            {/* Suggestion 3 */}
            <div className="min-w-[280px] bg-surface-container-lowest p-6 rounded-xl flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full overflow-hidden mb-4 border border-outline-variant/20">
                <img
                  className="w-full h-full object-cover"
                  alt="young woman with natural hair and soft makeup, minimal lifestyle lighting"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuC3giy_qCIF9xwckFcF-ehC_uuTWL4WXRMyCo-UBXdq2tJ5SK80_lLB5610Td1PNKMsiES3oGiUwS6PFqWcN3J0ehj1Sdeu8a57C1zcQ36usQr1nZgguuwc-0vym9JU7nyj_6X5Y9-mvGjtNbMZQN6qPRVc-ZrNt1mzL4TQJ8cLTNpiKK5eWNl4R77eaBe9SBO3g2HrvsCP43vbVetBdSib0vLTj965JEtjCtrwpl6gJ9CCMR8qdRtg9CwiOaFf4lg6WkLRAKUH5A3q"
                />
              </div>
              <h6 className="font-serif text-lg mb-1">Zara Loft</h6>
              <p className="text-[10px] text-outline uppercase tracking-widest mb-4">
                Industrial Softness
              </p>
              <button className="w-full py-2 bg-secondary text-surface text-[10px] font-bold uppercase tracking-widest rounded-full hover:bg-secondary-dim transition-colors">
                Follow
              </button>
            </div>

            {/* Suggestion 4 */}
            <div className="min-w-[280px] bg-surface-container-lowest p-6 rounded-xl flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full overflow-hidden mb-4 border border-outline-variant/20">
                <img
                  className="w-full h-full object-cover"
                  alt="middle aged man with a beard looking thoughtfully away"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuD5UyBZN6XqBve9yT8lmUVqc7IKvYo-utg_tbJwvIeUatyVeecydJDG5SZrafpb7zwZaCQBDHfBVcc2YcLRnHHr2DeWTyov2FMGz2u8qhG-L0ZAUVTW8m4JEk8BuOzRZDFUBmLmSqwNzOWMnmoxeVbdGH8sYjkNVbRbIy8ZS-Qr6WOfzaLCtrNr3l54VpB8DgxvXod4rWZKoliSVBJiVFhG7BRZuPtN15juG7vxd8-b0wfCINCKEIJdeFF5zaFm46sqPUZboxIppSYb"
                />
              </div>
              <h6 className="font-serif text-lg mb-1">Marcus Thorne</h6>
              <p className="text-[10px] text-outline uppercase tracking-widest mb-4">
                Desert Modernism
              </p>
              <button className="w-full py-2 bg-secondary text-surface text-[10px] font-bold uppercase tracking-widest rounded-full hover:bg-secondary-dim transition-colors">
                Follow
              </button>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
