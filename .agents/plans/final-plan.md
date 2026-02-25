# Reddit Wrapper Implementation Plan (Fast Path)

## Scope
Transform the current boilerplate index page into a modern timeline view that fetches and displays posts from `https://www.reddit.com/domain/old.reddit.com/.json`.

## Architecture & Implementation
1. **API (tRPC)**:
   - Create a `redditRouter` in `src/integrations/trpc/router.ts`.
   - Add a `getFeed` procedure that fetches data server-side from Reddit's JSON endpoint to bypass CORS and improve performance.
2. **UI Design (`src/routes/index.tsx`)**:
   - Replace the existing landing page with a clean, modern, dark-themed timeline layout using TailwindCSS.
   - Display a list of post cards containing:
     - Post title and external link (Lucide icons: Link, ExternalLink).
     - Score (Upvotes) and Comment count (Lucide icons: ArrowBigUp, MessageSquare).
     - Author, Subreddit name, and relative timestamp (e.g., "2 hours ago").
   - Include a loading skeleton state for better UX.
3. **Helpers**:
   - Add a lightweight date-formatting utility to display relative time (e.g., "1 hour ago").

## Risk Class
**R0 (Low)** - Modifying the frontend and adding a single server route for an external public JSON API.
