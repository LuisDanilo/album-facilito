# Proposal: Micro animations for sticker interactions and big screen view

## What

Add micro animations to the Album Facilito web application for:

1. **Hover card interactions** - Add subtle animations when users hover over sticker cards and album cards, providing visual feedback and enhancing the user experience.

2. **Like button interactions** - Add animation to the status toggle button (⇄) on StickerCard when users change a sticker's status (have/need/duplicate). This includes a smooth transition/rotation effect when the status changes.

3. **Big screen sticker view** - When a sticker is clicked from the album detail page, animate the transition to a larger full-screen view, showing the sticker details prominently. This replaces or supplements the current navigation to the album detail page.

## Why

- **Enhanced user experience**: Micro animations provide visual feedback, making interactions feel more responsive and polished.
- **Better guidance**: Animations help users understand what just happened (e.g., status change, sticker selection).
- **Modern UI feel**: Adds a polished, professional touch to the sticker collection interface.
- **Consistency**: Creates a cohesive visual language across the application.

## Scope

- Frontend only (NextJS + MUI)
- Animations on: StickerCard, AlbumCard, and status toggle button
- Click interaction: Sticker click → big screen animation
- No backend changes required
- No API changes required

## Success metrics

- Hover states on cards have smooth scale or fade-in animations
- Status button has a satisfying click/transition animation when toggling sticker status
- Sticker click triggers a smooth transition to an enlarged view
- Animations are performant (no frame drops on typical devices)
- Accessibility is maintained (reduced motion respect, keyboard support)