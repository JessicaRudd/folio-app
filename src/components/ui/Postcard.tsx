import React from "react";
import Image from "next/image";

interface PostcardProps {
  imageUrl?: string;
  title: string;
  content: string;
  dateStr: string;
}

export function Postcard({
  imageUrl = "https://images.unsplash.com/photo-1542435503-956c26b96af5?q=80&w=2000&auto=format&fit=crop",
  title,
  content,
  dateStr,
}: PostcardProps) {
  return (
    <article className="w-full max-w-2xl mx-auto flex flex-col md:flex-row gap-8 items-start mb-24 relative">
      {/* 
        Editorial Tension: Asymmetrical 
        Image bleeds to edges on mobile, but uses a sleek border radius.
      */}
      <div className="w-full md:w-5/12 shrink-0">
        <div className="relative aspect-[3/4] w-full rounded-2xl overflow-hidden bg-surface-container-low">
          <Image
            src={imageUrl}
            alt={title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>
        {/* Digital Postmark (Ghost element) */}
        <div className="absolute -left-6 top-12 -rotate-3 opacity-40 mix-blend-multiply pointer-events-none text-secondary">
          <svg width="84" height="84" viewBox="0 0 100 100" fill="currentColor">
            <circle cx="50" cy="50" r="48" stroke="currentColor" strokeWidth="2" fill="none" strokeDasharray="6 6"/>
            <text x="50%" y="54%" textAnchor="middle" fontSize="18" fontFamily="Inter" fontWeight="bold">FOLIO</text>
          </svg>
        </div>
      </div>

      <div className="w-full md:w-7/12 flex flex-col pt-4 md:pt-16 px-6 md:px-0">
        <div className="mb-4 text-xs font-mono text-outline uppercase tracking-widest">
          {dateStr}
        </div>
        
        {/* Soul: Serif Typography */}
        <h2 className="text-4xl md:text-5xl font-serif text-foreground leading-[1.1] mb-6">
          {title}
        </h2>
        
        {/* Tool: Sans-Serif Typography */}
        <div className="text-on-surface-variant font-sans text-base leading-relaxed tracking-wide space-y-4">
          <p>{content}</p>
        </div>
        
        {/* Ghost Border Divider */}
        <div className="mt-12 w-12 border-t border-outline-variant/30"></div>
      </div>
    </article>
  );
}
