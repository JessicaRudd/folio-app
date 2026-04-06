"use client";

import React from "react";
import { useAuth } from "@/lib/contexts/AuthContext";
import Link from "next/link";

export function TopAppBar() {
  const { user, profile, loading } = useAuth();

  return (
    <header className="docked full-width top-0 sticky z-40 bg-surface/80 backdrop-blur-xl flex justify-between items-center px-12 py-6 border-b border-outline-variant/5">
      <div className="flex items-center gap-4 flex-1">
        <div className="relative w-full max-w-md">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-sm">
            search
          </span>
          <input
            className="w-full bg-surface-container-low border-none focus:ring-1 focus:ring-primary text-sm pl-10 rounded-full py-2 transition-all outline-none"
            placeholder="Search entries..."
            type="text"
          />
        </div>
      </div>
      <div className="flex items-center gap-6">
        <button className="text-outline hover:text-on-surface transition-opacity">
          <span className="material-symbols-outlined" data-icon="tune">
            tune
          </span>
        </button>
        
        {user ? (
          <div className="flex items-center gap-4">
            <Link 
              href={`/curator/${user.uid}`}
              className="text-outline hover:text-on-surface transition-opacity"
              title="Settings"
            >
              <span className="material-symbols-outlined">settings</span>
            </Link>
            <div className="h-8 w-8 rounded-full bg-surface-container-highest overflow-hidden border border-outline-variant/20 shadow-sm">
              <img
                className="w-full h-full object-cover"
                alt={profile?.displayName || "User"}
                src={profile?.photoURL || user.photoURL || `https://ui-avatars.com/api/?name=${user.email}&background=random`}
                onError={(e) => {
                  (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${user.email}&background=random`;
                }}
              />
            </div>
          </div>
        ) : (
          !loading && (
            <Link 
              href="/login" 
              className="px-4 py-1.5 bg-on-surface text-surface text-xs font-bold rounded-full hover:opacity-90 transition-all"
            >
              SIGN IN
            </Link>
          )
        )}
      </div>
    </header>
  );
}
