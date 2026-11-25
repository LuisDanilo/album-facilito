# Album Facilito Web - CLAUDE.md

## Overview

Frontend application for **Album Facilito** - user interface for viewing Cody's albums, checking stickers, and tracking collection progress.

## Location

`apps/album-facilito/web/`

## Technology Stack

**To be determined** - Common options:
- React (with Vite, Next.js, Remix)
- Vue (with Vite, Nuxt)
- Svelte (with SvelteKit)
- Solid.js
- Astro

## Project Structure (Suggested)

```
web/
├── src/
│   ├── components/     # Reusable UI components
│   ├── pages/          # Page components/routes
│   ├── hooks/          # Custom React hooks (or equivalent)
│   ├── services/       # API client, data fetching
│   ├── stores/         # State management (Zustand, Redux, Pinia, etc.)
│   ├── types/          # TypeScript types
│   ├── utils/          # Helper functions
│   ├── styles/         # Global styles, theme
│   └── main.tsx        # Entry point
├── public/             # Static assets
├── tests/              # Test files
├── package.json
├── tsconfig.json       # If TypeScript
├── vite.config.ts      # Or next.config.js, etc.
└── .env.example        # Environment variables template
```

## Key Features (Planned)

### Pages
- **Home/Landing**: Overview of albums, quick stats
- **Album List**: Browse all available albums
- **Album Detail**: View album with all stickers, progress bar
- **Sticker Detail**: Individual sticker view with details
- **My Collection**: User's personal collection tracker
- **Profile/Settings**: User account management

### Components
- `AlbumCard`: Display album thumbnail with progress
- `StickerGrid`: Grid of stickers with status indicators
- `StickerCard`: Individual sticker with have/need/duplicate toggle
- `ProgressBar`: Visual progress for album completion
- `Navbar`: Navigation with user menu
- `AuthForms`: Login/Register forms

## API Integration

Connects to backend at `services/album-facilito/api`

### API Client (Suggested)
```typescript
// services/api.ts
const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:3000/api'

export async function fetchAlbums() { ... }
export async function fetchAlbum(id: string) { ... }
export async function fetchStickers(albumId: string) { ... }
export async function updateStickerStatus(stickerId: string, status: StickerStatus) { ... }
export async function getUserCollection() { ... }
```

## State Management

**To be determined** - Options:
- React: Zustand, Redux Toolkit, Jotai, React Context
- Vue: Pinia, Vuex
- Svelte: Svelte stores, runes

## Styling

**To be determined** - Options:
- Tailwind CSS
- CSS Modules
- Styled Components / Emotion
- Vanilla CSS with CSS Variables
- UnoCSS

## Development Commands

*To be filled in once technology is chosen*

```bash
# Install dependencies
npm install          # or pnpm install, yarn install

# Run development server
npm run dev          # or pnpm dev, yarn dev

# Run tests
npm test             # or vitest, playwright, cypress

# Build for production
npm run build        # or pnpm build, yarn build

# Preview production build
npm run preview

# Lint
npm run lint         # or eslint, biome check

# Type check
npm run typecheck    # or tsc --noEmit
```

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `VITE_API_URL` | Backend API base URL | Yes |
| `VITE_APP_NAME` | Application name | No |

## TypeScript Types (Planned)

```typescript
// types/album.ts
interface Album {
  id: string
  name: string
  description: string
  totalStickers: number
  imageUrl?: string
  createdAt: string
  updatedAt: string
}

interface Sticker {
  id: string
  albumId: string
  number: number
  name: string
  imageUrl?: string
  rarity: 'common' | 'rare' | 'legendary'
}

type StickerStatus = 'have' | 'need' | 'duplicate'

interface UserSticker {
  id: string
  userId: string
  stickerId: string
  status: StickerStatus
  quantity: number
  updatedAt: string
}
```

## Testing Strategy

- Unit tests for components (React Testing Library, Vitest)
- Integration tests for API calls
- E2E tests for critical flows (Playwright, Cypress)
- Visual regression tests (optional)

## Conventions

- Use TypeScript for type safety
- Follow component-driven development
- Use functional components with hooks (React) or Composition API (Vue)
- Implement proper error boundaries
- Use environment variables for configuration
- Write tests for new features
- Follow accessibility best practices (WCAG)
- Optimize images and assets
- Use semantic HTML