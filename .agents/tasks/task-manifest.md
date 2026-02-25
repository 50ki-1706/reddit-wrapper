# Task Manifest: Reddit Timeline Implementation

## Scope
Transform the boilerplate TanStack Start page into a Reddit timeline view.

## Risk Class
R1 (Medium) - Multiple file changes, external API integration

## Tasks

### Task 1: API (tRPC)
- **Target**: `src/integrations/trpc/router.ts`
- **Action**: Add `redditRouter` with `getFeed` procedure
- **Spec**:
  - Fetch from `https://www.reddit.com/domain/old.reddit.com/.json`
  - Use `User-Agent: 'MyBot/1.0'` header
  - Return fields: id, title, url, author, subreddit_name_prefixed, permalink, created_utc, selftext, num_comments, score
- **Mode**: surgical
- **Acceptance**: TypeScript compiles, tRPC procedure works

### Task 2: Helpers
- **Target**: `src/lib/utils.ts` (new file)
- **Action**: Create date formatting utility for relative time
- **Mode**: surgical
- **Acceptance**: TypeScript compiles, function works correctly

### Task 3: UI
- **Target**: `src/routes/index.tsx`
- **Action**: Replace landing page with Reddit timeline
- **Dependencies**: Task 1, Task 2
- **Spec**:
  - Dark-themed layout with TailwindCSS
  - Post cards with: title (link), score, comments, author, subreddit, timestamp
  - Loading skeleton state
  - Use tRPC hook: `trpc.reddit.getFeed.useQuery()`
- **Mode**: surgical
- **Acceptance**: TypeScript compiles, page renders without errors

## Verification Gates
1. Build check: `pnpm build` (or `pnpm check`)
2. Type check: `tsc --noEmit` or biome check
3. Dev server: `pnpm dev` - page loads without errors

## Test Strategy
- Existing vitest setup
- Verify compilation and rendering
