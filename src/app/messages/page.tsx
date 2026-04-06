import React from "react";
import { GlassNav } from "@/components/layout/GlassNav";
import Link from "next/link";

export default function MessagesDirectory() {
   const chats = [
      { id: "chat-123", name: "Elena", lastMessage: "The new photos look incredible.", time: "2h ago", unread: true },
      { id: "chat-456", name: "Marcus", lastMessage: "Let's sync up tomorrow.", time: "1d ago", unread: false },
   ];

   return (
      <div className="min-h-screen bg-surface flex flex-col font-sans text-on-surface">
         <GlassNav />
         <main className="flex-1 flex flex-col p-6 md:p-12 lg:p-24 pt-32 lg:pt-40 max-w-4xl mx-auto w-full">
            <header className="mb-16 md:mb-24">
               <h1 className="text-5xl md:text-7xl font-serif text-on-surface tracking-tight mb-4">
                  Messages
               </h1>
            </header>

            <div className="flex flex-col gap-4">
               {chats.map((chat) => (
                  <Link 
                     href={`/messages/${chat.id}`} 
                     key={chat.id}
                     className={`flex items-center gap-6 p-6 rounded-[2rem] transition-colors ${
                        chat.unread ? 'bg-surface-container' : 'bg-surface hover:bg-surface-container-low'
                     }`}
                  >
                     <div className="h-14 w-14 rounded-full bg-surface-container-highest shrink-0 relative">
                        {chat.unread && <span className="absolute top-0 right-0 h-3 w-3 bg-primary rounded-full border-2 border-surface"></span>}
                     </div>
                     <div className="flex-1 flex flex-col">
                        <div className="flex justify-between items-center mb-1">
                           <span className="font-serif text-2xl text-on-surface">{chat.name}</span>
                           <span className="text-xs text-on-surface-variant uppercase tracking-widest">{chat.time}</span>
                        </div>
                        <span className={`text-sm ${chat.unread ? 'text-on-surface font-medium' : 'text-on-surface-variant'}`}>
                           {chat.lastMessage}
                        </span>
                     </div>
                  </Link>
               ))}
            </div>
         </main>
      </div>
   );
}
