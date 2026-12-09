# Spec: Micro animations for sticker interactions and big screen view

## Capability: micro-animations

## ADDED Requirements

### Requirement: StickerCard hover animation
The StickerCard SHALL scale up to 1.02x with a subtle shadow increase when hovered.

#### Scenario: Hover enter
WHEN user hovers over a StickerCard
THEN the card SHALL animate to scale(1.02) with increased box-shadow over 200ms ease-out

#### Scenario: Hover leave
WHEN user stops hovering over a StickerCard
THEN the card SHALL animate back to scale(1) with original box-shadow over 200ms ease-out

#### Scenario: Reduced motion
WHEN user has prefers-reduced-motion enabled
THEN the card SHALL change state instantly without animation

### Requirement: AlbumCard hover animation
The AlbumCard SHALL lift with increased box-shadow when hovered.

#### Scenario: Hover enter
WHEN user hovers over an AlbumCard
THEN the card SHALL animate to translateY(-4px) with increased box-shadow over 200ms ease-out

#### Scenario: Hover leave
WHEN user stops hovering over an AlbumCard
THEN the card SHALL animate back to original position and box-shadow over 200ms ease-out

#### Scenario: Reduced motion
WHEN user has prefers-reduced-motion enabled
THEN the card SHALL change state instantly without animation

### Requirement: Status button click animation
The status toggle button (⇄) on StickerCard SHALL provide click feedback with scale and rotation animation.

#### Scenario: Status change click
WHEN user clicks the status toggle button
THEN the button SHALL animate scale(0.95) rotate(180deg) over 150ms ease-in-out

#### Scenario: Reduced motion click
WHEN user has prefers-reduced-motion enabled and clicks the status toggle button
THEN the button SHALL change state instantly without animation

### Requirement: Big screen sticker view
The sticker SHALL expand to a full-screen overlay when clicked from the album detail grid.

#### Scenario: Open big screen
WHEN user clicks on a sticker in the album detail grid
THEN the sticker SHALL animate from its grid position to center of screen over 300ms ease-out
AND the background SHALL dim with a semi-transparent overlay

#### Scenario: Close big screen
WHEN user presses escape key or clicks outside the overlay
THEN the overlay SHALL animate out over 300ms ease-out

#### Scenario: Reduced motion big screen
WHEN user has prefers-reduced-motion enabled and opens big screen view
THEN the overlay SHALL appear instantly without animation

## REMOVED Requirements

None

## MODIFIED Requirements

None

## RENAMED Requirements

None

### Acceptance Criteria

| ID | Criteria | Priority |
|----|----------|----------|
| AC1 | StickerCard scales on hover with smooth animation | P0 |
| AC2 | AlbumCard lifts on hover with smooth shadow animation | P0 |
| AC3 | Status button provides satisfying click feedback with scale+rotate | P0 |
| AC4 | Clicking sticker opens big screen view with position animation | P0 |
| AC5 | All animations respect prefers-reduced-motion | P1 |
| AC6 | Keyboard navigation (escape) closes big screen view | P1 |
| AC7 | No performance regression on typical devices | P1 |

### Implementation Constraints

- Use MUI's `sx` prop for inline styling
- Use CSS transitions for performance (not JavaScript animation libraries)
- No new dependencies
- Follow existing codebase patterns (functional components, hooks)
- Maintain accessibility (ARIA labels, keyboard support)