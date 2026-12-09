# Tasks

## 1. Setup and Component Structure

- [x] 1.1 Create ShareButton component directory structure at `apps/web/src/components/ShareButton/` with index.ts export
- [x] 1.2 Create ShareButton component file `ShareButton.tsx` with props interface (shareUrl: string, shareTitle: string, size?: 'small' | 'medium' | 'large')
- [x] 1.3 Create ShareModal component file `ShareModal.tsx` for the modal dialog
- [x] 1.4 Create custom SVG icons for X and WhatsApp in `ShareButton/icons/` if not available in MUI

## 2. ShareButton Core Implementation

- [x] 2.1 Implement ShareButton component with MUI IconButton and ShareIcon
- [x] 2.2 Implement ShareModal component using MUI Dialog with:
  - Modal title "Share"
  - Close button (IconButton with CloseIcon)
  - Social sharing buttons for Facebook, X, WhatsApp
  - Copy Link button with clipboard integration
  - Proper ARIA labels and accessibility attributes
- [x] 2.3 Implement clipboard copy functionality using navigator.clipboard API with fallback
- [x] 2.4 Add success toast/notification feedback when link is copied (using MUI Snackbar or Alert)
- [x] 2.5 Implement share URL construction for Facebook, X, and WhatsApp
- [x] 2.6 Add keyboard accessibility (Escape to close, focus trap, proper tab order)
- [x] 2.7 Verify component renders correctly with different sizes (small, medium, large)

## 3. Integration with Album Detail Page

- [x] 3.1 Locate Album Detail page component in `apps/web/src/`
- [x] 3.2 Import ShareButton component
- [x] 3.3 Add ShareButton to album header/toolbar with album share URL and title
- [x] 3.4 Construct album share URL using window.location.origin + `/albums/${albumId}`
- [x] 3.5 Test share button appears and functions on Album Detail page

## 4. Integration with Sticker Detail Page

- [x] 4.1 Locate Sticker Detail page/component in `apps/web/src/`
- [x] 4.2 Import ShareButton component
- [x] 4.3 Add ShareButton to sticker detail view with sticker share URL and title
- [x] 4.4 Construct sticker share URL using window.location.origin + `/albums/${albumId}/stickers/${stickerId}`
- [x] 4.5 Test share button appears and functions on Sticker Detail page

## 5. Testing and Verification

- [x] 5.1 Test Facebook sharing opens correct URL in new tab with proper parameters
- [x] 5.2 Test X sharing opens correct URL in new tab with proper parameters
- [x] 5.3 Test WhatsApp sharing opens correct URL in new tab with proper parameters
- [x] 5.4 Test Copy Link copies correct URL to clipboard on modern browsers (HTTPS)
- [x] 5.5 Test Copy Link fallback works on HTTP/localhost
- [x] 5.6 Test modal accessibility: Escape key closes, focus trap, screen reader labels
- [x] 5.7 Test modal can be closed via backdrop click and close button
- [x] 5.8 Test responsive design on mobile and desktop viewports
- [x] 5.9 Run existing test suite to ensure no regressions: `pnpm test` in apps/web
- [x] 5.10 Run type check: `pnpm check-types` in apps/web
- [x] 5.11 Run linting: `pnpm lint` in apps/web

## 6. Documentation

- [x] 6.1 Add component documentation in `ShareButton/README.md` with usage examples
- [x] 6.2 Update any relevant project documentation if needed

## Workflow follow-up

- Archive the change after the project's review requirements are satisfied
- Verify the archived result