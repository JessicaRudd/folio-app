// MOCK Firebase Admin SDK
// This simulates an SSR fetch from Firestore for the secureToken verification.

interface PostcardData {
  id: string;
  title: string;
  content: string;
  dateStr: string;
  imageUrl: string;
}

interface FolioData {
  id: string;
  theme: string;
  postcards: PostcardData[];
  guestMusicTrack?: {
    title: string;
    artist: string;
  };
}

export async function verifyAndFetchFolio(
  folioId: string, 
  secureToken: string
): Promise<FolioData | null> {
  // Simulate network latency
  await new Promise((resolve) => setTimeout(resolve, 800));

  // Mock token verification logic
  if (secureToken !== "guest-pass-123") {
    return null; // Invalid token
  }

  // Return mock Folio data based on the Stitch 'Curated Gallery' aesthetics
  return {
    id: folioId,
    theme: "editorial",
    guestMusicTrack: {
      title: "Clair de Lune",
      artist: "Claude Debussy",
    },
    postcards: [
      {
        id: "post_1",
        title: "Morning in Kyoto",
        content: "The mist settled over the bamboo grove. Everything felt quiet, unhurried. I spent hours just watching the light change against the deep greens. This is what peace looks like.",
        dateStr: "OCTOBER 12, 2026",
        imageUrl: "https://images.unsplash.com/photo-1493976040375-3015af28cdfb?q=80&w=2000&auto=format&fit=crop",
      },
      {
        id: "post_2",
        title: "The Kamo River",
        content: "Walking along the riverbank as the evening descended. The reflection of lanterns on the water created a surreal, floating world. A momentary escape.",
        dateStr: "OCTOBER 14, 2026",
        imageUrl: "https://images.unsplash.com/photo-1492571350019-22de08371fd3?q=80&w=2000&auto=format&fit=crop",
      }
    ]
  };
}
