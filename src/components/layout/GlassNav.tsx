import React from "react";

export function GlassNav() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-40 bg-surface/80 backdrop-blur-xl border-b border-outline-variant/15 px-6 pt-safe pb-4">
      <div className="max-w-screen-xl mx-auto flex items-center justify-between pt-4">
        {/* Logo / Title typography using the 'Soul' serif font */}
        <div className="font-serif text-2xl tracking-tight text-foreground">
          Folio.
        </div>
        
        {/* Functional elements using 'Tool' sans-serif font */}
        <button className="text-sm font-sans font-medium text-on-surface-variant hover:text-foreground transition-colors px-4 py-2 border border-outline-variant/20 rounded-full">
          Save to Collection
        </button>
      </div>
    </nav>
  );
}
