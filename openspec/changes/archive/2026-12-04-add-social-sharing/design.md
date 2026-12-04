# Design

## Context

The Album Facilito application is a Turborepo monorepo with:
- **Frontend**: NextJS 16 with TypeScript and MUI v6 (`apps/web/`)
- **Backend**: NestJS v12 (`services/api/`)

Current features include album viewing, sticker tracking, and user collections. The share functionality needs to be added to both Album Detail and Sticker Detail pages.

Key constraints:
- MUI v6 components and theming
- NextJS 16 App Router (or Pages Router)
- TypeScript strict mode
- Material Design 3 guidelines
- Accessibility (WCAG) compliance required

## Goals / Non-Goals

**Goals:**
- Add share button to Album Detail and Sticker Detail pages
- Create accessible modal with social sharing options (Facebook, X, WhatsApp) and copy link
- Use native Clipboard API with fallback
- Generate shareable URLs that work without authentication
- Follow existing MUI patterns and theming

**Non-Goals:**
- Deep linking with preview images (meta tags) - may be added later
- Analytics tracking of shares
- Custom share message editing in modal
- Sharing to email or other platforms beyond the three specified
- Backend API changes for share URL generation (URLs can be constructed client-side)

## Decisions

### 1. Share Button Placement and Component
**Decision**: Create a reusable `ShareButton` component that accepts `shareUrl` and `shareTitle` props.

**Rationale**: 
- Reusable across Album Detail and Sticker Detail pages
- Encapsulates modal logic
- Follows existing component-driven development patterns

**Alternatives Considered**:
- Inline button in each page - rejected due to duplication
- Global context provider - overkill for this scope

### 2. Modal Implementation
**Decision**: Use MUI `Dialog` component with `Modal` for the share modal.

**Rationale**:
- Native MUI component, follows theming
- Built-in accessibility features (focus trap, ARIA)
- Supports responsive design
- `Dialog` provides proper semantics for modal dialogs

**Alternatives Considered**:
- Custom modal with `react-modal` - rejected, adds dependency
- MUI `Popover` - rejected, not semantically correct for this use case

### 3. Social Sharing URLs
**Decision**: Construct sharing URLs client-side using standard web share URLs.

**Facebook**: `https://www.facebook.com/sharer/sharer.php?u={encodedUrl}&quote={encodedTitle}`
**X**: `https://x.com/intent/tweet?url={encodedUrl}&text={encodedTitle}`
**WhatsApp**: `https://wa.me/?text={encodedTitle}%20{encodedUrl}`

**Rationale**:
- No backend API changes needed
- Standard, well-supported sharing patterns
- Works without authentication
- Can include pre-filled message with album/sticker title

**Alternatives Considered**:
- Backend endpoint for generating URLs - rejected, unnecessary complexity
- Web Share API - rejected, limited browser support

### 4. Clipboard Integration
**Decision**: Use native `navigator.clipboard.writeText()` with fallback to `document.execCommand('copy')` for older browsers.

**Rationale**:
- Modern standard API
- No additional dependencies
- Fallback ensures broad compatibility

**Alternatives Considered**:
- `clipboard-copy` npm package - rejected, adds dependency
- `copy-to-clipboard` npm package - rejected, adds dependency

### 5. Shareable URL Structure
**Decision**: Client-side URL construction using `window.location.origin` + route paths.

**Album**: `/albums/{albumId}` (or full URL with origin)
**Sticker**: `/albums/{albumId}/stickers/{stickerId}`

**Rationale**:
- URLs are predictable and don't require API calls
- Works for public sharing without authentication
- Compatible with NextJS routing

**Alternatives Considered**:
- Shortened URLs - rejected, requires backend service
- UUID-based public links - rejected, overcomplication

### 6. Icon Selection
**Decision**: Use MUI icons for social platforms.

**Rationale**:
- Already have `@mui/icons-material` dependency
- Consistent with design system
- Facebook: `FacebookIcon`, X: custom SVG or `TwitterIcon` (if available), WhatsApp: custom SVG

**Alternatives Considered**:
- FontAwesome - rejected, adds dependency
- Custom SVGs - acceptable for X and WhatsApp if MUI doesn't have them

### 7. State Management
**Decision**: Use React `useState` for modal open/close state within `ShareButton` component.

**Rationale**:
- Simple, self-contained component state
- No need for global state (Zustand)
- Follows functional component patterns

## Risks / Trade-offs

| Risk | Mitigation |
|------|------------|
| MUI doesn't have X/WhatsApp icons | Use custom SVG icons from brand assets or create simple SVG components |
| Clipboard API requires HTTPS/secure context | Fallback to `execCommand` works on HTTP localhost for development |
| Social platforms change sharing URLs | Monitor for changes; URLs have been stable for years |
| Modal accessibility issues | Use MUI Dialog which handles focus trap, ARIA roles, Escape key |
| Mobile WhatsApp opening behavior | Test on mobile; `wa.me` links work on mobile and desktop |

## Migration Plan

1. Create `ShareButton` component in `apps/web/src/components/ShareButton/`
2. Add component to Album Detail page
3. Add component to Sticker Detail page
4. Test all sharing options on desktop and mobile
5. Verify accessibility with screen reader

## Open Questions

- Should share URLs include UTM parameters for tracking? (Non-goal for now)
- Should we add Open Graph meta tags for better social previews? (Future enhancement)
- Should the modal show a preview of what will be shared? (Can be added later)