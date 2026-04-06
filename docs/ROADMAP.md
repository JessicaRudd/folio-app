# Folio — Product Roadmap & Future Updates

A living document tracking planned features, technical improvements, and research items for the Folio application. Items are grouped by theme and marked by priority/complexity.

---

## 🤖 AI & Intelligence

### Aesthetic Matching (New Perspectives)
**File:** `src/lib/firebase/service.ts` → `getNewPerspectivesCurators()`  
**Status:** Stubbed — currently returns recent public curators as a placeholder.

**Plan:**
- Generate **embedding vectors** from each curator's postcard `atmosphere`, `category`, and `content` fields using the Gemini Embeddings API (`text-embedding-004`).
- Store vectors in Firestore (or Vertex AI Vector Search for scale).
- On Explore page load, compute cosine similarity between the current user's aggregate postcard embeddings and the curator pool.
- Return the top N most similar curators as "New Perspectives."

**References:**
- [Vertex AI Vector Search](https://cloud.google.com/vertex-ai/docs/vector-search/overview)
- [Gemini Embeddings API](https://ai.google.dev/gemini-api/docs/embeddings)
- `src/app/explore/page.tsx` — New Perspectives section

---

### Smart Feed Ranking
**Status:** Not started.

The home feed currently sorts by `createdAt` desc. Future ranking could incorporate:
- Recency (decay factor)
- Like + comment velocity
- Relationship strength (close follows vs. all follows)
- Content diversity (avoid same-creator clustering)

---

## 👥 Social Graph

### Follower Count Sync
**File:** `src/lib/firebase/service.ts` → `toggleFollow()`  
**Status:** Follow relationships write correctly but `stats.followers` / `stats.following` counts on `UserProfile` are **not yet updated**.

**Plan:** Use a Firestore **transaction** or **Cloud Function trigger** to atomically increment/decrement `stats.followers` on the target user and `stats.following` on the current user when a follow document is created or deleted.

---

### Private Profile Invite Links
**Status:** Architecture decided, V1.1 — token-based URL access deferred.

**Decided model:**
- `privateToken` field on `UserProfile` — a stable UUID with no expiration by default.
- Curators can **rotate** the token (invalidating all previously shared links).
- Curators can **revoke individual access** from users who were explicitly granted access.
- Visiting `/curator/{uid}?key={privateToken}` grants access to the curator's private (non-personal) content.
- Token validation must be done server-side (Next.js API route or Server Component) since Firestore rules cannot validate URL query params.

**V1 behaviour (current):** Private profiles are only visible to their owner. Token URL validation is not yet implemented.

---

## 🔒 Privacy & Visibility

### Album-Level Visibility
**Status:** Not started — postcards have `isPublic` but albums don't exist yet.

When albums are built, each album should carry its own `isPublic` flag, independent of the parent profile's setting (matching the per-postcard granularity already in place).

---

### Granular Postcard Visibility on Profile Page
**Status:** Not started.

The `/curator/[id]` profile page should allow the profile owner to toggle individual postcards between public/private inline without going to the Creator Studio.

---

## 📬 Comments & Engagement

### Comments on Postcards
**Status:** Not started. `commentCount` field exists on `Postcard` but no comment collection.

**Plan:**
- Subcollection: `/postcards/{id}/comments/{commentId}`
- Fields: `authorId`, `content`, `createdAt`, `isPublic`
- Real-time listener using `onSnapshot` on the postcard detail page.

---

### Likes System
**Status:** `likesCount` field exists but no like collection or UI.

**Plan:**
- Subcollection: `/postcards/{id}/likes/{uid}` (document existence = liked)
- Atomic increment/decrement via Cloud Function or transaction.
- Heart button on `PostcardItem` component.

---

## 🗓️ Discovery Feed

### Engagement-Weighted Discovery (30-day window)
**File:** `src/lib/firebase/service.ts` → `getDiscoveryFeed()`  
**Status:** Filters to last 30 days + `isPublic`. Needs a **Firestore composite index** on `(isPublic, createdAt, likesCount)`.

**Action needed:** When the Discovery feed is first queried, Firestore will log a link to auto-create the required composite index. Click it once to activate. Alternatively add to `firestore.indexes.json`.

---

## 📦 Albums

**Status:** 🚧 In progress.

**Implemented:**
- `Album` data model with `isPublic: false` by default (even for public profiles)
- "Loose Leaves" default album auto-created per curator
- Albums CRUD in `service.ts`
- Album selector + 3-tier privacy picker in Creator Studio
- Album tabs on curator profile page
- Album detail page at `/curator/{id}/album/{albumId}`
- Personal token-based sharing link at `/v/{token}`

**Remaining V1:**
- Inline postcard re-organization (drag postcards between albums from profile page)
- Album cover image upload
- Album description editing
- Album-level public toggle from profile page (currently only in Creator Studio)

**V2:**
- Phone number grants for Personal-tier sharing (deferred — requires Twilio or Firebase Phone lookup)
- Token URL validation for private profile links (see Private Profile Invite Links above)

---

## 🎨 UI / Polish

### Loading Skeletons
**Status:** Explore page has skeletons. Home feed and Profile page do not.

- `src/app/page.tsx` — add postcard grid skeletons
- `src/app/curator/[id]/page.tsx` — add profile skeleton

### Notifications Page
**Status:** Link exists in sidebar (`/notifications`) but page is not built.

### Messages Page
**Status:** Link exists and basic structure may exist. Full conversation threading not implemented.

---

## 🔧 Infrastructure

### Firestore Composite Indexes
Ensure the following indexes exist in `firestore.indexes.json`:
- `postcards`: `(isPublic ASC, createdAt DESC)`
- `postcards`: `(isPublic ASC, createdAt DESC, likesCount DESC)` ← Discovery feed
- `postcards`: `(creatorId ASC, createdAt DESC)` ← User feed
- `users`: `(isPublic ASC, stats.postcards DESC)` ← Active Circle

### Cloud Functions
Several operations currently rely on client-side writes that should eventually be atomic server-side:
- `toggleFollow` → update follower/following counts
- `createPostcard` → update `stats.postcards` on `UserProfile`
- Like/comment → update `likesCount` / `commentCount`

### Firebase Storage CORS
**Status:** ✅ Resolved. CORS policy applied to `gs://folio-app-v1-jrudd.firebasestorage.app`.  
See `storage-cors.json` in the repo root.

---

## 📝 Notes

- **Default Privacy**: All profiles and postcards default to `isPublic: false`. Users must explicitly opt in to public visibility via Settings or the Creator Studio toggle.
- **AI Aesthetic Matching**: The `getNewPerspectivesCurators()` stub is the entry point for the AI matching feature. It's clearly documented in `service.ts` with a TODO comment.
- This document should be updated as features ship or priorities change.
