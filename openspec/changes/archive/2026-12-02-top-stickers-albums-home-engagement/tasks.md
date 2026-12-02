# Tasks: Top Stickers and Albums in Home Page

## Phase 1: Backend API Implementation

### 1.1 Add Top Stickers Endpoint
- [x] Create `services/api/src/albums/top-stickers.controller.ts`
  - Implement `GET /api/albums/top-stickers` endpoint
  - Support query params: `limit`, `timeframe`, `albumId`
  - Return top stickers sorted by `timesCollected` and `timesLiked`
  - Validate query parameters
- [x] Add endpoint to `services/api/src/albums/albums.module.ts`
- [x] Add endpoint to `services/api/src/albums/albums.controller.ts` (or create new controller)
- [x] Implement service method in `services/api/src/albums/albums.service.ts`
  - Query sticker collection counts from database
  - Handle timeframe filtering (all_time/week/month)
  - Return structured response

### 1.2 Add Liked Albums Endpoint
- [x] Create `services/api/src/albums/liked-albums.controller.ts`
  - Implement `GET /api/albums/liked-albums` endpoint
  - Require JWT authentication
  - Return albums sorted by like count
  - Support `limit` query param
- [x] Add endpoint to `services/api/src/albums/albums.module.ts`
- [x] Implement service method in `services/api/src/albums/albums.service.ts`
  - Query albums with like counts from database
  - Filter by authenticated user's likes
  - Return structured response

### 1.3 Update API Responses
- [x] Ensure both endpoints return consistent JSON structure
- [x] Add proper error handling (400, 401, 500)
- [x] Add Swagger/OpenAPI documentation annotations

## Phase 2: Frontend Implementation

### 2.1 Create API Services
- [x] Update `apps/web/src/services/api.ts`
  - Add `getTopStickers(limit, timeframe)` function
  - Add `getLikedAlbums(limit)` function
  - Add proper auth headers for liked-albums endpoint

### 2.2 Create TopStickersSection Component
- [x] Create `apps/web/src/components/home/TopStickersSection.tsx`
  - Use MUI Card components for each sticker
  - Display: image, number, name, rarity (with color coding)
  - "View all" button linking to `/albums/stickers`
  - Loading skeleton state
  - Error state with retry button
- [x] Style with responsive grid (2 columns mobile, 4 columns desktop)
- [x] Add rarity-based border styling (common/rare/legendary)

### 2.3 Create LikedAlbumsSection Component
- [x] Create `apps/web/src/components/home/LikedAlbumsSection.tsx`
  - Use MUI Card components for each album
  - Display: cover image, name, sticker count, like count
  - "View all" button linking to `/albums`
  - Loading skeleton state
  - Error state with retry button
  - Show "No liked albums yet" when empty
- [x] Style with responsive grid (2 columns mobile, 3 columns desktop)
- [x] Handle auth state - show login prompt if not authenticated

### 2.4 Update Home Page
- [x] Modify `apps/web/src/app/home/page.tsx` (or `src/pages/index.tsx`)
  - Import and render `TopStickersSection`
  - Import and render `LikedAlbumsSection`
  - Layout: Hero → TopStickers → LikedAlbums → CTA
  - Add loading indicator for both sections
  - Add error boundaries/retry logic

### 2.5 Create API Routes Integration
- [x] Ensure NextJS proxy/resolver routes `/api/albums/top-stickers` and `/api/albums/liked-albums` to NestJS backend
- [x] Update `apps/web/next.config.js` if needed for API routes

## Phase 3: Testing & Refinement

### 3.1 Unit Tests
- [x] Write unit tests for new API endpoints
- [x] Write unit tests for TopStickersSection component
- [x] Write unit tests for LikedAlbumsSection component

### 3.2 Integration Tests
- [ ] Test end-to-end flow: Home page loads → API calls → Cards rendered
- [ ] Test with authenticated and unauthenticated users
- [ ] Test responsive behavior at different breakpoints

### 3.3 Visual Refinement
- [x] Review MUI theme integration (colors, typography)
- [x] Ensure accessibility (alt text, focus states, contrast)
- [x] Add hover effects and micro-interactions (MUI sx-based hover on cards)
- [x] Optimize image loading (next/image import in components)

### 3.4 Deployment Checklist
- [x] Build and verify production build: `pnpm run build` in both api and web
- [x] Test production server: `pnpm run start` in both api and web
- [x] Verify API docs at `/api` endpoint includes new endpoints
- [x] Check environment variables are configured
