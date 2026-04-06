"use client";

import { useState } from "react";
import { db } from "@/lib/firebase/client";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";

export default function SeedPage() {
    const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
    const [error, setError] = useState<string | null>(null);

    async function handleSeed() {
        setStatus("loading");
        setError(null);
        try {
            // Seed Users
            const elenaRef = doc(db, "users", "elena_moretti");
            await setDoc(elenaRef, {
                uid: "elena_moretti",
                displayName: "Elena Moretti",
                username: "elena",
                photoURL: "https://lh3.googleusercontent.com/aida-public/AB6AXuDyhjfN5W8VhMXOJy-APA2G2FjK1-Mp98vOFgnOdxHQRqVbIBLoaWpVNHbrJMsYBCkUENdCfNcPgD5q4yjGrLvdK7XxH2SmDHQWPzYuYBpMM0Ljl2HXfJXOayrkE4O4mJwEb_Yo-F_30yd_vwbOPLiFGigNwogL86rxU6oB1ZUrWLntHu5yYceU0u8pTuOh3Y04kvVHQ0FgnqmAAbSwtxyvTyfvNtJCkIxq5D9D3QX9sgPnwe0rWJW01bOIwZGax_AdRRo-iN6bj8sT",
                bio: "Seeking the architectural ghosts of Milan through a 35mm lens.",
                stats: { postcards: 12, followers: 842, following: 156 }
            });

            const julianRef = doc(db, "users", "julian_thorne");
            await setDoc(julianRef, {
                uid: "julian_thorne",
                displayName: "Julian Thorne",
                username: "julian",
                photoURL: "https://lh3.googleusercontent.com/aida-public/AB6AXuBgNxyIJRCYejB5D1dDK5wqWaOpCPoNNbO3XK2u0qE1JtKuNWlQZjbUPs5zhcGqy1P4g5r0ZS6TAmSYOSJTWGdN1ht5t72rB3ApDfckK_KvaS02WXNILEX3upspTOJsPFklO-2D4gTflkfetOrcVJYxFrKD9yldsLihvS5DvBxMcnppL-KAb-wKaqU7Dt4Q4xcH7HWMDskn744J3nT4MFQAzltVSwqiRJFEuQ-ksSmWHgCpWZu6OuZydJKby6ewoMgpEe1kW0J8RFIP",
                bio: "Digital diarist and visual archivist. Capturing brutalist textures.",
                stats: { postcards: 45, followers: 1200, following: 300 }
            });

            // Seed Postcards
            const post1Ref = doc(db, "postcards", "postcard_1");
            await setDoc(post1Ref, {
                id: "postcard_1",
                creatorId: "elena_moretti",
                title: "Morning in Kyoto",
                content: "The mist settled over the bamboo grove. Everything felt quiet, unhurried. I spent hours just watching the light change against the deep greens.",
                imageUrl: "https://images.unsplash.com/photo-1493976040375-3015af28cdfb?q=80&w=2000&auto=format&fit=crop",
                category: "Memory",
                location: "Kyoto, Japan",
                atmosphere: "Quiet",
                createdAt: serverTimestamp()
            });

            const post2Ref = doc(db, "postcards", "postcard_2");
            await setDoc(post2Ref, {
                id: "postcard_2",
                creatorId: "julian_thorne",
                title: "Brutalist Winter",
                content: "The raw concrete against the stark white of the December snow. There is a brutal honesty in this composition that I can't look away from.",
                imageUrl: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2000&auto=format&fit=crop",
                category: "Architecture",
                location: "London, UK",
                atmosphere: "Stark",
                createdAt: serverTimestamp()
            });

            setStatus("success");
        } catch (err: any) {
            console.error("Seed error:", err);
            setError(err.message);
            setStatus("error");
        }
    }

    return (
        <div className="min-h-screen bg-surface flex items-center justify-center p-8">
            <div className="bg-surface-container p-12 rounded-3xl max-w-md w-full text-center">
                <h1 className="font-serif text-4xl mb-8">Initialize Folio Data</h1>
                <p className="text-on-surface-variant mb-12">
                    Click the button below to seed your Firestore with initial curators and postcards.
                </p>
                
                {status === "idle" && (
                    <button 
                        onClick={handleSeed}
                        className="w-full py-4 bg-on-surface text-surface rounded-full font-bold tracking-widest uppercase hover:opacity-90 active:scale-95 transition-all"
                    >
                        Seed Database
                    </button>
                )}

                {status === "loading" && (
                    <div className="flex flex-col items-center gap-4">
                        <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full"></div>
                        <p className="text-sm font-sans italic">Connecting to Firestore...</p>
                    </div>
                )}

                {status === "success" && (
                    <div className="text-primary flex flex-col items-center gap-4">
                        <span className="material-symbols-outlined text-5xl">check_circle</span>
                        <p className="font-bold uppercase tracking-widest text-sm">Folio Seeded Successfully</p>
                        <a href="/" className="mt-4 text-xs underline opacity-70">Go to Home</a>
                    </div>
                )}

                {status === "error" && (
                    <div className="text-error flex flex-col items-center gap-4">
                        <span className="material-symbols-outlined text-5xl">error</span>
                        <p className="font-bold uppercase tracking-widest text-sm text-red-500">Seeding Failed</p>
                        <p className="text-xs text-on-surface-variant max-h-32 overflow-y-auto">{error}</p>
                        <button 
                            onClick={handleSeed}
                            className="mt-6 px-6 py-2 border border-outline rounded-full text-xs"
                        >
                            Retry
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}
