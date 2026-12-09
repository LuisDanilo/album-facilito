# Tasks: Micro animations for sticker interactions and big screen view

## Phase 1: StickerCard animations

### Task 1.1: Add hover animation to StickerCard
- [x] Modify `apps/web/src/components/StickerCard.tsx`
- [x] Add `sx` prop to the `Card` component for hover scale animation
- [x] Add CSS transition for scale on hover enter/leave
- [x] Duration: 200ms, ease-out
- [x] Add subtle shadow increase on hover

### Task 1.2: Add status button click animation to StickerCard
- [x] Modify `apps/web/src/components/StickerCard.tsx`
- [x] Add state variable `isClicking` using `useState`
- [x] Modify `handleStatusClick` to set `isClicking = true` then reset
- [x] Add `sx` prop to `IconButton` with scale/rotate animation when `isClicking`
- [x] Animation: 150ms, scale from 1 to 0.95 and back, rotate 180° during transition
- [x] Ensure accessibility is maintained (aria-label, keyboard support)

## Phase 2: AlbumCard animations

### Task 2.1: Add hover animation to AlbumCard
- [x] Modify `apps/web/src/components/AlbumCard.tsx`
- [x] Add `sx` prop to the `Card` component for hover shadow animation
- [x] Add CSS transition for shadow on hover enter/leave
- [x] Duration: 200ms, ease-out

## Phase 3: Big screen sticker view

### Task 3.1: Add big screen click handler in AlbumDetailClient
- [x] Modify `apps/web/src/app/albums/[id]/AlbumDetailClient.tsx`
- [x] Add `useState` hook for `bigScreenStickerId` and `isBigScreenOpen`
- [x] Add click handler on each sticker that triggers the big screen animation
- [x] Pass necessary props to `StickerGrid` or handle click inline

### Task 3.2: Implement big screen overlay component
- [x] Create new component or modify existing page to show big screen view
- [x] When `bigScreenStickerId` is set, render overlay covering full screen
- [x] Animate the selected sticker expanding to center position
- [x] Dim the background/sticker grid behind the overlay
- [x] Show sticker details (number, name, rarity) in the overlay
- [x] Close on: escape key click outside overlay

### Task 3.3: Add reduced motion support
- [x] Check `prefers-reduced-motion` media query
- [x] Apply instant (no transition) animations when reduced motion is preferred
- [x] This may require using a utility hook or CSS media query

## Phase 4: Testing and polish

### Task 4.1: Verify animations work correctly
- [x] Test hover animations on StickerCard and AlbumCard
- [x] Test status button click animation
- [x] Test big screen sticker view on click
- [x] Test reduced motion preference

### Task 4.2: Accessibility review
- [x] Ensure all animations respect user preferences
- [x] Verify keyboard navigation still works
- [x] Check aria-labels and screen reader support

### Task 4.3: Final review
- [x] Review all changes for consistency with MUI and codebase conventions
- [x] Ensure no performance regressions
- [x] Document any new props or state management