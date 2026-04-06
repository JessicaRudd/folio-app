"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function SideNavBar() {
  const pathname = usePathname();

  const links = [
    { name: "Home", href: "/", icon: "home" },
    { name: "Explore", href: "/friends", icon: "explore" },
    { name: "Notifications", href: "/notifications", icon: "notifications" },
    { name: "Messages", href: "/messages", icon: "chat" },
    { name: "Profile", href: "/curator/me", icon: "person" },
  ];

  return (
    <aside className="h-screen w-64 fixed left-0 top-0 border-r-0 bg-surface flex flex-col py-10 px-8 z-50">
      <div className="text-3xl font-serif italic text-on-surface mb-8">Folio</div>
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
      {/* Create Button */}
      <div className="mt-auto">
        <Link
          href="/creator"
          className="w-full flex items-center justify-center gap-2 py-4 bg-on-surface text-surface rounded-full hover:opacity-90 transition-opacity"
        >
          <span className="material-symbols-outlined" data-icon="add_circle">
            add_circle
          </span>
          <span className="font-medium text-sm tracking-widest">CREATE</span>
        </Link>
      </div>
    </aside>
  );
}
