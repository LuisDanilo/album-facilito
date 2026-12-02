# Design: Top Stickers and Albums in Home Page

## Overview

Add two new sections to the home page:
1. **"Top Stickers"** - Shows the most popular/sticker collected stickers
2. **"Liked Albums"** - Shows albums that have been liked/favorited by users

## Component Structure

### HomePage Component (`src/app/home/page.tsx` or `src/pages/index.tsx`)

The home page will render the following layout:

```
<HomePage>
  <HeroSection />           {/* Existing hero content */}
  
  <TopStickersSection />    {/* NEW: Top N stickers by collection count */}
  <LikedAlbumsSection />    {/* NEW: Recently liked albums */}
  
  <CTASection />           {/* Existing call-to-action */}
</HomePage>
```

### TopStickersSection Component

- **Position**: Below hero, above liked albums
- **Title**: "Top Stickers This Week" (or configurable timeframe)
- **Description**: "The most collected stickers by our community"
- **Components**:
  - `TopStickerCard` - Individual sticker card with image, number, name, rarity
  - "View all stickers" link → `/albums/stickers` page
- **Data fetching**: `useTopStickersQuery()` hook calling `GET /api/albums/top-stickers?limit=5&timeframe=week`
- **Loading state**: Skeleton cards
- **Error state**: Show "Unable to load top stickers, try again"

### LikedAlbumsSection Component

- **Position**: Below top stickers section
- **Title**: "Liked Albums"
- **Description**: "Albums our community has liked"
- **Components**:
  - `LikedAlbumCard` - Album card with cover image, name, sticker count, like count
  - "View all albums" link → `/albums` page
- **Data fetching**: `useLikedAlbumsQuery()` hook calling `GET /api/albums/liked-albums?limit=5`
- **Auth**: Requires JWT token (stored in auth context)
- **Loading state**: Skeleton cards
- **Error state**: Show "Unable to load liked albums, try again"

## API Integration

### Frontend Services

Add or update in `src/services/api.ts`:

```typescript
// Get top stickers
export const getTopStickers = async (limit = 5, timeframe = 'week') => {
  const response = await api.get(`/albums/top-stickers`, {
    params: { limit, timeframe }
  });
  return response.data.data.stickers;
};

// Get liked albums
export const getLikedAlbums = async (limit = 5) => {
  const response = await api.get(`/albums/liked-albums`, {
    params: { limit }
  });
  return response.data.data.albums;
};
```

### MUI Components Used

- `Card` - For sticker/album item display
- `CardContent` - Content inside card
- `CardMedia` - Image display for sticker/album cover
- `Typography` - Title, description, rank text
- `Button` - "View all" links
- `Skeleton` - Loading states
- `Avatar` - For rarity icons (common/rare/legendary)

## Styling & Layout

- **Grid layout**: 
  - Top stickers: 2-column grid on mobile, 3-4 column on desktop
  - Liked albums: 2-column grid on mobile, 3-column on desktop
- **Responsive breakpoints**: 
  - Mobile (< 640px): 1-2 columns
  - Tablet (≥ 640px): 2-3 columns  
  - Desktop (≥ 1024px): 3-4 columns
- **Color scheme**:
  - Top stickers: Accent color border based on rarity (common=gray, rare=purple, legendary=gold)
  - Liked albums: Heart accent color overlay
- **Accessibility**: 
  - Alt text on all images
  - Focusable "View all" links
  - Proper heading hierarchy
  - WCAG contrast compliance

## Data Flow

1. Home page mounts → triggers both data fetches concurrently
2. API returns top stickers and liked albums data
3. State is managed in component using React useState/useEffect
4. Data is rendered in MUI Card components
5. "View all" links navigate to respective pages
6. Skeletons shown while loading, error messages on failure

## Error Handling

- API errors: Display retry button
- Empty states: Show "No top stickers yet" or "No liked albums found"
- Network errors: Show "Unable to load, check your connection"
- Fallback to cached data if available

## Integration with Existing Code

- Reuse existing `AlbumFacilitoProvider` for auth context
- Connect to existing `UserCollection` and `Sticker` models via new API endpoints
- Follow existing patterns from onboarding flow and album/sticker pages
- Maintain consistency with MUI v6 theme configured in `src/styles/theme.ts`
