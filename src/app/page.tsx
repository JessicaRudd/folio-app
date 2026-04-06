import React from "react";
import { PostcardItem } from "@/components/postcard/PostcardItem";
import { TopAppBar } from "@/components/layout/TopAppBar";

export default function Home() {
  return (
    <>
      <TopAppBar />
      <div className="p-12">
        <section className="mb-16">
          <h1 className="text-6xl font-serif text-on-background mb-4 leading-tight">
            My Gallery
          </h1>
          <p className="text-outline text-lg max-w-xl font-light leading-relaxed">
            A digital journal of captured moments, ephemeral thoughts, and visual poems. Collected and curated for eternity.
          </p>
        </section>

        <div className="grid grid-cols-12 gap-10">
          <PostcardItem
            id="glencoe"
            title="Silent Valleys of Glencoe"
            category="Landscape • Travelogue"
            date="12th Oct, 2024"
            imageSrc="https://lh3.googleusercontent.com/aida-public/AB6AXuBL9-UlLHbasir4ItCJRuFsneSX7ZDfERSs9ZcqhR62geWL5wJzvX9b9RXT6I8iuFVNL3q95Fk9LJS8d0Ab-_9tcOAIFL5OyZ6qne4fZDD-zEtwWCEj7jX0H3uN7CsoLH-9y8W0neDW83FmBFUeLNWaP6CbRiKbFayLUUyDv-a9miEh-SQ7VVhM4k1AHleIENVsNPY0DwA6JYWNzyuQDlGAwSMRGXHXS1f2wIj6jrxSA-EeRl1r_pe2RUuZ4AAMJa2C2TLyAZGn1v6T"
            imageAlt="dramatic mountain peaks at sunrise with thick fog rolling through valley and ethereal orange light"
            postmark="OCT 2024"
            aspectRatio="aspect-[16/10]"
            colSpan="col-span-12 lg:col-span-8"
          />

          <PostcardItem
            id="introspection"
            title="Ink & Introspection"
            category="Personal • Reflections"
            date=""
            imageSrc="https://lh3.googleusercontent.com/aida-public/AB6AXuD0PiP0OdVdlh2V4suDJhQZOWeKDTs5Nik5l9vptdVVo6pEYkmxqPCpw5vFFMg8E0Zy6H1akzRDSL3f9L4AnDFIEVRVrfqRFW6TiUpBSNXI0yfmqTJXvtBLMqgF18thmtfD6kVhjPF7Z5Eo_KnkpPBJa-M8-iEzFz7aEz9mb4c5UZMZVETZi5qz9h16GunI-cjrlYXk60RlDZPuSMjbrY9EIxelZJdulsDkzswYMXTUADFJR90KwHUUWepE6eeTazA8WT7DxHzkFHDE"
            imageAlt="close up of handwritten poetry in a leather bound journal with vintage fountain pen and soft candle light"
            excerpt="The words flow like water over stones..."
            aspectRatio="aspect-square"
            colSpan="col-span-12 lg:col-span-4"
            customClasses="mt-12"
          />

          <PostcardItem
            id="architecture"
            title="Shadows of Architecture"
            category="Visual Art"
            date=""
            imageSrc="https://lh3.googleusercontent.com/aida-public/AB6AXuCIitPpAMhLmJy-8LdX-YZy8WnhCps1Zdul9OQqcxHvGJCE1mx6X7wmg3EH9AncUiYaiApsPMBluTpqI1CpOZprpd3x7QBk6sL0aFLAqscqVfB_8Db3UWCrM29bQAxsue2s00qfvj7KrfkHIkCfpqxZblvdIhlqHY9pjriJIRjBQ3kZ67xSqKvpTaio-X6u_9e4M-sM7KokzXXTwAERmGk1ffqasve82gNC2llTi8T3UCcN69q-ypjNLtEN11lZDy1CIR3K_57KApDu"
            imageAlt="minimalist architectural shadows on a white concrete wall at high noon with sharp geometric lines"
            aspectRatio="aspect-[4/5]"
            colSpan="col-span-12 lg:col-span-4"
          />

          <PostcardItem
            id="lakeside"
            title="Echoes of the Lakeside"
            category=""
            date="05th Sept, 2024"
            imageSrc="https://lh3.googleusercontent.com/aida-public/AB6AXuCI2KWdFb2vgRDQ8-JP3eoa8XWK2RwV9nfbbIMPF7yUiPpgZTU7vpBJszWDSDOtDvoRzen1Vlcmq9oBRSDQyh-T3Gr8P_1c2xDWPuwniF7rPolSVDfGFDT_LGYz3O-WxCvBy2Op3QB5lQ0zoRZ1T6MW854yGseWPRfh3vevc6grMlmnQxzUnwDq7IpEvHxdV-icVB0TYG-z0ZuEDbZCXLvFTDHy5jD65UZIMhfj5s45n0TzQifcp539TwM0kYBxjpE4gBrfRqYaHa2M"
            imageAlt="calm lake reflecting a wooden cabin at dusk with deep teal water and soft violet sky"
            aspectRatio="aspect-[16/8]"
            colSpan="col-span-12 lg:col-span-8"
            customClasses="lg:pl-10"
          />

          <PostcardItem
            id="drift"
            title="The Turquoise Drift"
            category="Nature • Serenity"
            date=""
            imageSrc="https://lh3.googleusercontent.com/aida-public/AB6AXuAQqtXazqJQTi9qWFvYhw1XsNG7RTcxgPO08d9YQwyNGixNpz7UlWyFeu-c1aNEnhReQPULiYDhf19HcXVZm-JsZkIuA8isW9BKUDsRCyc9bBeixQ5C0PWSLKIpy76WCJGGM2QrthkLSOwWpngi0OeI6f6H5R8-VrJ7unMhQtwS9eZm2Spwi74DXZu5Rtz2RHF9C6nTe1FtsC6e967zNRKeFqj-YK76AqbApKJodamrL9utx2NRUmbc2DSRY4DAPfIHfKcTD1eFQiN2"
            imageAlt="aerial view of a small boat on crystal clear turquoise ocean water with white sandy bottom ripples"
            aspectRatio="aspect-[1/1]"
            colSpan="col-span-12 xl:col-span-6"
            customClasses="xl:pr-5"
          />

          <PostcardItem
            id="wildflower"
            title="Wildflower Whispers"
            category="Botanical"
            date=""
            imageSrc="https://lh3.googleusercontent.com/aida-public/AB6AXuBcdHewiUkJxC_XUotKVuCguVL26JIRB1udg4HwodFffqs4EStYBXMUS-5HnaUtseWqDWE0dX6VdGliZ-Kgikjji8HvjpngKCCNO8koH6sG2QT_8XM91jQZ5rpGpmyJ-OGsidfYUs89-fi17gDN8OfkHmr3qpMWqZUTwW0NXd-a5I2-82qBkCfZWAqtjXBZBCOWJAky8OhFXC8-tfz4L2HOULesmbM_sn-VD15BMfx-lpB3UHjTP9NbuySdt1m7Z4pCtNxgniinCFH_"
            imageAlt="detailed macro shot of a wild wildflower meadow with focus on a single lavender sprig in golden sunlight"
            aspectRatio="aspect-[1/1.2]"
            colSpan="col-span-12 xl:col-span-6"
            customClasses="xl:pl-5 xl:pt-20"
          />
        </div>

        <div className="fixed bottom-12 right-12 flex flex-col items-end gap-4 pointer-events-none">
          <div className="bg-surface-container-highest/90 backdrop-blur-md p-4 rounded-xl border-outline-variant/20 border pointer-events-auto shadow-2xl opacity-0 hover:opacity-100 transition-opacity">
            <p className="text-[10px] font-label tracking-tighter text-on-background/60 uppercase mb-2">
              Status
            </p>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-secondary"></span>
              <span className="text-xs font-medium">All entries synced</span>
            </div>
          </div>
          <button className="h-16 w-16 bg-on-background text-on-primary rounded-full flex items-center justify-center shadow-xl pointer-events-auto hover:scale-105 active:scale-95 transition-all">
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
              add
            </span>
          </button>
        </div>

        <footer className="py-20 text-center">
          <div className="w-16 h-[1px] bg-outline-variant/30 mx-auto mb-10"></div>
          <p className="font-serif italic text-2xl text-on-surface-variant mb-4">
            Fin.
          </p>
          <p className="font-label text-[10px] uppercase tracking-[0.3em] text-outline">
            Folio Digital Ephemera © 2024
          </p>
        </footer>
      </div>
    </>
  );
}
