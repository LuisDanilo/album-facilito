# Proposal

## Why

Add social sharing functionality to allow users to share Cody's album and individual stickers on social networks (Facebook, X/ Twitter, WhatsApp) and copy the link to clipboard. This enhances the user experience by making it easy to share progress and favorite stickers, increasing engagement with the album collection.

## What Changes

- **New Share Button component** on Album Detail and Sticker Detail pages
- **Share Modal** with options for Facebook, X, and WhatsApp sharing
- **Copy to Clipboard** functionality for the album/sticker link
- **Integration** with existing MUI component library
- **API integration** to generate shareable links for albums and stickers

## Capabilities

### New Capabilities

- `social-share`: Capability for sharing albums and stickers on social networks via modals and clipboard

### Modified Capabilities

- None (no existing capabilities require requirement changes)

## Impact

- **Frontend**: `apps/web/` - New ShareButton component, Share modal, clipboard integration
- **API**: `services/api/` - New endpoints to generate shareable URLs for albums and stickers (may need to add)
- **Dependencies**: MUI icons for Facebook, X, WhatsApp; clipboard library or native API
- **Pages affected**: Album Detail page, Sticker Detail page
- **No breaking changes** - additive feature only

## Design Notes

- Share modal should use MUI Dialog or Modal component
- Each social network button should open the respective sharing URL in a new tab or the modal
- Copy to clipboard should use either the Clipboard API or a fallback library
- Buttons should be accessible with proper aria-label and keyboard support
- Follow Material Design 3 guidelines for sharing interactions