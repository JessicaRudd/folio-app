import React from "react";

interface MusicPillProps {
  trackTitle?: string;
  artistName?: string;
}

export function MusicPill({
  trackTitle = "Song Title",
  artistName = "Artist Name",
}: MusicPillProps) {
  return (
    <div className="fixed bottom-8 max-w-[90%] left-1/2 -translate-x-1/2 flex items-center gap-3 px-4 py-2 bg-surface/80 backdrop-blur-xl border border-outline-variant/15 rounded-full shadow-[0_24px_40px_-12px_rgba(45,52,50,0.08)] z-50 transition-all hover:bg-surface/90 cursor-pointer">
      <div className="w-8 h-8 rounded-full bg-surface-container-highest flex items-center justify-center shrink-0">
        <svg width="12" height="14" viewBox="0 0 24 24" fill="currentColor" className="text-primary ml-0.5">
          <path d="M8 5v14l11-7z" />
        </svg>
      </div>
      <div className="flex flex-col pr-2">
        <span className="font-sans text-sm font-medium text-foreground leading-tight line-clamp-1">
          {trackTitle}
        </span>
        <span className="font-sans text-xs text-on-surface-variant leading-tight line-clamp-1">
          {artistName}
        </span>
      </div>
    </div>
  );
}
