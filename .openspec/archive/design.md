# Design: Micro animations for sticker interactions and big screen view

## Animation approach

All animations use CSS transition and transform properties for optimal performance. MUI's `sx` prop is used for inline styling where possible.

### 1. Hover card animations

**StickerCard hover:**
- On hover: slight scale increase (from 1 to 1.02) with subtle shadow
- On hover leave: animate back to original state
- Duration: 200ms ease-out

**AlbumCard hover:**
- On hover: lift effect with box-shadow increase
- On hover leave: animate shadow back
- Duration: 200ms ease-out

### 2. Like/status button animation

**Status toggle button (⇄) on StickerCard:**
- When status changes: quick scale-down and scale-up (0.95 → 1.05 → 1) to provide click feedback
- Rotate 180° during the transition to visually indicate the circular nature of status cycling
- Duration: 150ms total (75ms down, 75ms up)
- Uses CSS `transform: scale()` and `transform: rotate()`

Implementation approach:
- Add a state variable `isClicking` to track click state
- On status change handler set `isClicking = true`, then reset after animation
- Apply `sx={{ transition: 'transform 150ms ease', transform: isClicking ? 'scale(0.95) rotate(180deg)' : 'scale(1)' }}` to the IconButton

### 3. Big screen sticker view animation

When a sticker is clicked from the album detail grid:

**Transition approach:**
- Capture the clicked sticker's position and dimensions
- Animate the sticker image to expand and move to a central "big screen" position
- Dim the background and show the sticker details overlay

**Implementation options:**

**Option A: Full-screen overlay**
- On sticker click, open a modal/overlay that covers the full screen
- The selected sticker animates from its grid position to the center of the screen
- Other stickers fade to the background
- Show sticker number, name, and rarity info in the overlay

**Option B: Image zoom with context**
- On sticker click, the sticker image scales up while maintaining position awareness
- A semi-transparent overlay shows the album context
- User can close to return to grid view

**Chosen approach: Option A** - Full-screen overlay with position animation, as it provides the clearest "big screen" experience described in the request.

**Technical implementation:**
- Use React state `bigScreenStickerId` to track which sticker is in big view
- When set, render an overlay div with the sticker's image scaled and positioned
- Use CSS `@keyframes` for the expansion animation
- Close on escape key click outside the overlay

### 4. Reduced motion support

- respect `prefers-reduced-motion` media query
- For users with reduced motion preferences:
  - Hover animations become instant (no transition)
  - Status button has no click animation
  - Big screen transition is instantaneous fade-in instead of animation

### 5. MUI integration

- All animations use MUI's `sx` prop where possible for consistency with existing codebase
- Component-level styles added to existing theme if needed
- No new dependencies required (using native CSS transitions)

### 6. Animation timing summary

| Animation | Duration | Easing | Triggers |
|-----------|----------|--------|----------|
| StickerCard hover scale | 200ms | ease-out | On hover enter/leave |
| AlbumCard hover shadow | 200ms | ease-out | On hover enter/leave |
| Status button click feedback | 150ms | ease-in-out | On status toggle click |
| Big screen expand | 300ms | ease-out | On sticker click |
| Big screen collapse | 300ms | ease-out | On close/escape |

### 7. File changes planned

1. `apps/web/src/components/StickerCard.tsx` - Add hover animation and status button click animation
2. `apps/web/src/components/AlbumCard.tsx` - Add hover animation
3. `apps/web/src/app/albums/[id]/page.tsx` or `AlbumDetailClient.tsx` - Add big screen click handler and state
4. `apps/web/src/styles/globals.css` or `theme.ts` - Add any global animation styles if needed