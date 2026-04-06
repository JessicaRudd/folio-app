import { NextResponse } from "next/server";
import { db } from "@/lib/firebase/client";
import { collection, doc, setDoc, serverTimestamp } from "firebase/firestore";

export async function GET() {
  try {
    // 1. Seed Users
    const users = [
      {
        uid: "elena_moretti",
        displayName: "Elena Moretti",
        username: "elena",
        photoURL: "https://lh3.googleusercontent.com/aida-public/AB6AXuDyhjfN5W8VhMXOJy-APA2G2FjK1-Mp98vOFgnOdxHQRqVbIBLoaWpVNHbrJMsYBCkUENdCfNcPgD5q4yjGrLvdK7XxH2SmDHQWPzYuYBpMM0Ljl2HXfJXOayrkE4O4mJwEb_Yo-F_30yd_vwbOPLiFGigNwogL86rxU6oB1ZUrWLntHu5yYceU0u8pTuOh3Y04kvVHQ0FgnqmAAbSwtxyvTyfvNtJCkIxq5D9D3QX9sgPnwe0rWJW01bOIwZGax_AdRRo-iN6bj8sT",
        bio: "Seeking the architectural ghosts of Milan through a 35mm lens.",
        stats: { postcards: 12, followers: 842, following: 156 }
      },
      {
        uid: "julian_thorne",
        displayName: "Julian Thorne",
        username: "julian",
        photoURL: "https://lh3.googleusercontent.com/aida-public/AB6AXuBgNxyIJRCYejB5D1dDK5wqWaOpCPoNNbO3XK2u0qE1JtKuNWlQZjbUPs5zhcGqy1P4g5r0ZS6TAmSYOSJTWGdN1ht5t72rB3ApDfckK_KvaS02WXNILEX3upspTOJsPFklO-2D4gTflkfetOrcVJYxFrKD9yldsLihvS5DvBxMcnppL-KAb-wKaqU7Dt4Q4xcH7HWMDskn744J3nT4MFQAzltVSwqiRJFEuQ-ksSmWHgCpWZu6OuZydJKby6ewoMgpEe1kW0J8RFIP",
        bio: "Digital diarist and visual archivist. Capturing brutalist textures.",
        stats: { postcards: 45, followers: 1200, following: 300 }
      }
    ];

    for (const user of users) {
      await setDoc(doc(db, "users", user.uid), user);
    }

    // 2. Seed Postcards
    const postcards = [
      {
        id: "postcard_1",
        creatorId: "elena_moretti",
        title: "Morning in Kyoto",
        content: "The mist settled over the bamboo grove. Everything felt quiet, unhurried. I spent hours just watching the light change against the deep greens.",
        imageUrl: "https://images.unsplash.com/photo-1493976040375-3015af28cdfb?q=80&w=2000&auto=format&fit=crop",
        category: "Memory",
        location: "Kyoto, Japan",
        atmosphere: "Quiet",
        createdAt: serverTimestamp()
      },
      {
        id: "postcard_2",
        creatorId: "julian_thorne",
        title: "Brutalist Winter",
        content: "The raw concrete against the stark white of the December snow. There is a brutal honesty in this composition that I can't look away from.",
        imageUrl: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2000&auto=format&fit=crop",
        category: "Architecture",
        location: "London, UK",
        atmosphere: "Stark",
        createdAt: serverTimestamp()
      }
    ];

    for (const post of postcards) {
      await setDoc(doc(db, "postcards", post.id), post);
    }

    return NextResponse.json({ success: true, message: "Database seeded successfully" });
  } catch (error: any) {
    console.error("Seeding error:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
