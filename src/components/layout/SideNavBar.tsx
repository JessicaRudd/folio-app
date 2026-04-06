"use client";

import React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/lib/contexts/AuthContext";
import { signOut } from "@/lib/firebase/auth";

export function SideNavBar() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, profile, loading } = useAuth();

  const handleSignOut = async () => {
    await signOut();
    router.push("/login");
  };

  const links = [
    { name: "Home", href: "/", icon: "home" },
    { name: "Explore", href: "/friends", icon: "explore" },
    { name: "Notifications", href: "/notifications", icon: "notifications" },
    { name: "Messages", href: "/messages", icon: "chat" },
    { name: "Profile", href: user ? `/curator/${user.uid}` : "/login", icon: "person" },
  ];

  return (
    <aside className="h-screen w-64 fixed left-0 top-0 border-r border-outline-variant/5 bg-surface flex flex-col py-10 px-8 z-50">
      <div className="flex items-center gap-3 mb-10 group cursor-pointer" onClick={() => router.push('/')}>
        <div className="w-8 h-8 bg-on-surface rounded-sm flex items-center justify-center">
            <span className="material-symbols-outlined text-surface text-xl">layers</span>
        </div>
        <div className="text-2xl font-serif italic text-on-surface">Folio</div>
      </div>

      <nav className="space-y-6 flex-grow">
        {links.map((link) => {
          const isActive = pathname === link.href || (link.href !== '/' && pathname?.startsWith(link.href));
          return (
            <Link
              key={link.name}
              href={link.href}
              className={`flex items-center gap-4 group transition-all duration-300 ease-in-out ${
                isActive
                  ? "text-on-surface font-bold border-r-2 border-on-surface pr-4 active:scale-95"
                  : "text-outline hover:text-on-surface"
              }`}
            >
              <span
                className={`material-symbols-outlined transition-transform ${
                  !isActive && "group-hover:scale-110"
                }`}
                data-icon={link.icon}
              >
                {link.icon}
              </span>
              <span className="text-sm tracking-wide">{link.name}</span>
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto space-y-8">
        {/* User Profile Section */}
        {!loading && (
          <div className="pt-8 border-t border-outline-variant/10">
            {user ? (
              <div className="flex flex-col gap-6">
                <Link 
                  href={`/curator/${user.uid}`}
                  className="flex items-center gap-3 group/profile hover:bg-surface-container-low p-2 -m-2 rounded-xl transition-all"
                >
                  <div className="w-10 h-10 rounded-full overflow-hidden bg-surface-container-highest flex-shrink-0 border border-outline-variant/20 shadow-sm transition-transform group-hover/profile:scale-110">
                    <img 
                      src={profile?.photoURL || user.photoURL || `https://ui-avatars.com/api/?name=${user.email || 'U'}&background=random`} 
                      alt={profile?.displayName || user.email || ""} 
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${encodeURIComponent(user.displayName || user.email || 'U')}&background=random`;
                      }}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold text-on-surface truncate group-hover/profile:text-primary transition-colors">
                      {profile?.displayName || user.displayName || user.email?.split('@')[0]}
                    </p>
                    <p className="text-[10px] text-outline truncate uppercase tracking-tighter">
                      Curator
                    </p>
                  </div>
                </Link>
                
                <div className="space-y-3">
                    <Link
                      href="/creator"
                      className="w-full flex items-center justify-center gap-3 py-3.5 bg-on-surface text-surface rounded-full hover:opacity-90 transition-all shadow-md active:scale-95"
                    >
                      <span className="material-symbols-outlined text-lg" data-icon="add_circle">
                        add_circle
                      </span>
                      <span className="font-bold text-[10px] tracking-[0.2em]">CREATE</span>
                    </Link>
                    
                    <button 
                      onClick={handleSignOut}
                      className="w-full flex items-center gap-3 px-4 py-2 text-outline hover:text-on-surface transition-colors text-xs font-medium"
                    >
                      <span className="material-symbols-outlined text-sm">logout</span>
                      Sign Out
                    </button>
                </div>
              </div>
            ) : (
              <Link
                href="/login"
                className="w-full flex items-center justify-center gap-2 py-4 border border-outline-variant/30 text-on-surface rounded-full hover:bg-surface-container-low transition-all"
              >
                <span className="material-symbols-outlined text-lg">login</span>
                <span className="font-medium text-sm">Join Folio</span>
              </Link>
            )}
          </div>
        )}
      </div>
    </aside>
  );
}
