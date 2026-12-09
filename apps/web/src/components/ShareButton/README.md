# ShareButton Component

A reusable MUI-based component for sharing content on social networks and copying links to clipboard.

## Features

- **Social Sharing**: Share on Facebook, X (Twitter), and WhatsApp
- **Copy Link**: Copy shareable URL to clipboard with fallback for non-secure contexts
- **Accessible**: Full keyboard navigation, focus trap, ARIA labels, screen reader support
- **Responsive**: Works on mobile and desktop viewports
- **Customizable**: Three size variants (small, medium, large)

## Installation

The component is part of the `@album-facilito/web` package.

```tsx
import { ShareButton } from "@/components/ShareButton";
```

## Props

| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `shareUrl` | `string` | Yes | - | The URL to share |
| `shareTitle` | `string` | Yes | - | Title/description for the share |
| `size` | `"small" \| "medium" \| "large"` | No | `"medium"` | Size of the share button icon |

## Usage

### Album Detail Page

```tsx
import { ShareButton } from "@/components/ShareButton";

const shareUrl = `${window.location.origin}/albums/${album.id}`;
const shareTitle = album.name;

<ShareButton shareUrl={shareUrl} shareTitle={shareTitle} size="medium" />
```

### Sticker Detail Page

```tsx
import { ShareButton } from "@/components/ShareButton";

const shareUrl = `${window.location.origin}/albums/${album.id}/stickers/${sticker.id}`;
const shareTitle = `${sticker.name} - ${album.name}`;

<ShareButton shareUrl={shareUrl} shareTitle={shareTitle} size="medium" />
```

## How It Works

1. **Share Button**: Clicking the share icon opens a modal dialog
2. **Modal Dialog**: Contains options for:
   - Facebook sharing
   - X (Twitter) sharing
   - WhatsApp sharing
   - Copy link to clipboard
3. **Social Sharing**: Opens the respective platform's share URL in a new tab
4. **Copy Link**: Uses `navigator.clipboard.writeText()` with fallback to `document.execCommand("copy")` for older browsers or non-secure contexts (localhost HTTP)
5. **Feedback**: Shows a success toast notification when link is copied

## Share URL Construction

The component constructs platform-specific share URLs:

- **Facebook**: `https://www.facebook.com/sharer/sharer.php?u={url}&quote={title}`
- **X (Twitter)**: `https://x.com/intent/tweet?url={url}&text={title}`
- **WhatsApp**: `https://wa.me/?text={title} {url}`

## Accessibility

- **Keyboard Navigation**: Tab through all options, Escape to close
- **Focus Management**: Focus trapped within modal, returns to trigger on close
- **ARIA Labels**: Proper labels for all interactive elements
- **Screen Readers**: Dialog has `aria-labelledby` and `aria-describedby`
- **Focus Indicators**: Visible focus states for all interactive elements

## Browser Support

- Modern browsers with Clipboard API (HTTPS)
- Fallback for HTTP/localhost using `document.execCommand("copy")`
- Requires user interaction (click) for clipboard access

## Custom Icons

Custom SVG icons are used for:
- **X (Twitter)**: `XIcon.tsx`
- **WhatsApp**: `WhatsAppIcon.tsx`

Facebook uses MUI's built-in `FacebookIcon` from `@mui/icons-material`.

## Styling

The component uses MUI's `sx` prop for styling and follows the application's theme. Social network brand colors are applied to icons:
- Facebook: `#1877F2`
- X: `#000000`
- WhatsApp: `#25D366`

## Testing

Manual testing checklist:
- [ ] Facebook sharing opens correct URL in new tab
- [ ] X sharing opens correct URL in new tab
- [ ] WhatsApp sharing opens correct URL in new tab
- [ ] Copy Link copies correct URL to clipboard (HTTPS)
- [ ] Copy Link fallback works on HTTP/localhost
- [ ] Modal accessibility: Escape key closes, focus trap, screen reader labels
- [ ] Modal can be closed via backdrop click and close button
- [ ] Responsive design on mobile and desktop viewports