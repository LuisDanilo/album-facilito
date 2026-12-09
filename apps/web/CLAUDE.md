# Album Facilito Web - CLAUDE.md

## Overview

Frontend application for **Album Facilito** - user interface for viewing Cody's albums, checking stickers, and tracking collection progress. Built with **NextJS 16**, **TypeScript**, and **MUI (Material-UI)**.

## Location

`apps/web/`

## Technology Stack

- **Framework**: NextJS 16 (React)
- **Language**: TypeScript
- **Styling**: MUI (Material-UI) v6 with Emotion
- **Testing**: Vitest with jsdom
- **Linting**: ESLint with React plugins
- **Formatting**: Prettier
- **Skills**:
  - **next-best-practices**: Use this skill when writing, reviewing, or refactoring React/Next.js code to ensure optimal performance patterns. Triggers on tasks involving React components, Next.js pages, data fetching, bundle optimization, or performance improvements.
  - **context7-mcp**: Use this skill when asking about libraries, frameworks, API references, or needing code examples.

## Project Structure

```
web/
├── src/
│   ├── app/                    # NextJS 13+ App Router (or pages/ for Pages Router)
│   ├── components/             # Reusable UI components
│   ├── pages/                  # Page components/routes
│   ├── hooks/                  # Custom React hooks
│   ├── services/               # API client, data fetching
│   ├── stores/                 # State management (Zustand or React Context)
│   ├── types/                  # TypeScript types
│   ├── utils/                  # Helper functions
│   ├── styles/                 # Global styles, MUI theme
│   ├── lib/                    # Utilities and constants
│   └── main.tsx                # Entry point
├── public/                     # Static assets
├── tests/                      # Test files
├── package.json
├── tsconfig.json               # If TypeScript
├── next.config.js              # NextJS configuration
├── eslint.config.cjs           # ESLint configuration
├── vitest.config.ts            # Vitest testing configuration
├── .env.example                # Environment variables template
└── prettier.config.mjs         # Prettier configuration
```

## Key Features

### Pages

- **Home/Landing**: Overview of albums, quick stats
- **Album List**: Browse all available albums
- **Album Detail**: View album with all stickers, progress bar
- **Sticker Detail**: Individual sticker view with details
- **My Collection**: User's personal collection tracker
- **Profile/Settings**: User account management

### Components (MUI-based)

- `AlbumCard`: Display album thumbnail with MUI Card and progress
- `StickerGrid`: Grid of stickers with MUI Grid and status indicators
- `StickerCard`: Individual sticker with MUI Card, have/need/duplicate toggle
- `ProgressBar`: MUI LinearBar for album completion
- `Navbar`: Navigation with MUI AppBar and Drawer
- `AuthForms`: Login/Register forms with MUI TextField and Buttons

### Types (Planned)

```typescript
// types/album.ts
interface Album {
  id: string;
  name: string;
  description: string;
  totalStickers: number;
  imageUrl?: string;
  createdAt: string;
  updatedAt: string;
}

interface Sticker {
  id: string;
  albumId: string;
  number: number;
  name: string;
  imageUrl?: string;
  rarity: "common" | "rare" | "legendary";
}

type StickerStatus = "have" | "need" | "duplicate";

interface UserSticker {
  id: string;
  userId: string;
  stickerId: string;
  status: StickerStatus;
  quantity: number;
  updatedAt: string;
}
```

## API Integration

Connects to backend at `services/api`

### API Client (Suggested)

```typescript
// src/services/api.ts
const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api'

export async function fetchAlbums() { ... }
export async function fetchAlbum(id: string) { ... }
export async function fetchStickers(albumId: string) { ... }
export async function updateStickerStatus(stickerId: string, status: StickerStatus) { ... }
export async function getUserCollection() { ... }
```

## State Management

**Zustand** - Simple, fast state management for React

```typescript
// src/stores/useStore.ts
import create from 'zustand'

export useStore = create(set => ({
  stickers: [] as UserSticker[],
  setStickers: (stickers: UserSticker[]) => set({ stickers }),
  addSticker: (sticker: UserSticker) => set(state => ({
    stickers: [...state.stickers, sticker]
  })),
  removeSticker: (stickerId: string) => set(state => ({
    stickers: state.stickers.filter(s => s.stickerId !== stickerId)
  })),
}))
```

## Styling - MUI Theme

Custom MUI theme configuration:

```typescript
// src/styles/theme.ts
import { createTheme } from '@mui/material/styles'

export const theme = createTheme({
  palette: {
    primary: {
      main: '#1976d2',
    },
    secondary: {
      main: '#dc004c',
    },
    background: {
      default: '#f5f5f5',
      paper: '#ffffff',
    },
  },
  components: {
    MuiCard: {
      styleOverrides: {
        root: { borderRadius: 8, boxShadow: '0 2px 4px rgba(0,0,0,0.1)' },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: { borderRadius: 4 },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: { '& .MuiOutlinedInput-root': { borderRadius: 4 } },
      },
    },
  },
}
```

## Development Commands

```bash
# Install dependencies
pnpm install

# Run development server
pnpm run dev

# Run tests
pnpm run test

# Build for production
pnpm run build

# Preview production build
pnpm run start

# Lint
pnpm run lint

# Type check
pnpm run typecheck

# Format code
pnpm run format
```

## Environment Variables

| Variable        | Description          | Required |
| --------------- | -------------------- | -------- |
| `VITE_API_URL`  | Backend API base URL | Yes      |
| `VITE_APP_NAME` | Application name     | No       |

## TypeScript Types (Planned)

```typescript
// types/album.ts
interface Album {
  id: string;
  name: string;
  description: string;
  totalStickers: number;
  imageUrl?: string;
  createdAt: string;
  updatedAt: string;
}

interface Sticker {
  id: string;
  albumId: string;
  number: number;
  name: string;
  imageUrl?: string;
  rarity: "common" | "rare" | "legendary";
}

type StickerStatus = "have" | "need" | "duplicate";

interface UserSticker {
  id: string;
  userId: string;
  stickerId: string;
  status: StickerStatus;
  quantity: number;
  updatedAt: string;
}
```

## Testing Strategy

- Unit tests for components (React Testing Library, Vitest)
- Integration tests for API calls
- E2E tests for critical flows (Playwright)
- Visual regression tests (optional)

## Skills Usage

- **next-best-practices**: Use this skill when writing, reviewing, or refactoring React/Next.js code for performance patterns, RSC boundaries, data fetching, error handling, route handlers, metadata, image/font optimization, and bundling.
- **context7-mcp**: Use this skill when asking about library documentation, API references, or needing code examples for any framework/library.

## Conventions

- Use TypeScript for type safety
- Follow component-driven development
- Use functional components with hooks
- Implement proper error boundaries
- Use environment variables for configuration
- Write tests for new features
- Follow accessibility best practices (WCAG)
- Optimize images and assets
- Use semantic HTML
- MUI components follow Material Design 3 guidelines

## MUI Component Guidelines

- Use `sx` prop for inline styling when possible
- Follow MUI theming for consistent design
- Use `variant` and `size` props for button styling
- Implement responsive design with `sm`, `md`, `lg` breakpoints
- Use `Grid` component for layout instead of custom CSS
