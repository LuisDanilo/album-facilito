# Album Facilito - CLAUDE.md

## Project Overview

**Album Facilito** is an application to collect and manage albums of "Cody" (a pet), specifically for checking and tracking stickers in the album.

## Architecture

This is a Turborepo monorepo with pnpm workspaces containing two main components:

```
album-facilito/
├── apps/
│   └── web/                    # Frontend application (@album-facilito/web)
├── services/
│   └── api/                    # Backend API (@album-facilito/api)
├── turbo.json                  # Turborepo configuration
├── pnpm-workspace.yaml         # pnpm workspace configuration
├── package.json                # Root package.json with shared scripts
├── tsconfig.json               # Root TypeScript configuration
└── CLAUDE.md                   # This file
```

## Monorepo Setup

- **Build System**: Turborepo (latest)
- **Package Manager**: pnpm (v9.15.0)
- **Workspaces**: 
  - `apps/*` - Frontend applications
  - `services/*` - Backend services

## Root Commands

From the root directory, you can run:

```bash
# Install all dependencies
pnpm install

# Build all packages
pnpm run build

# Run development servers for all packages
pnpm run dev

# Lint all packages
pnpm run lint

# Type check all packages
pnpm run check-types

# Format code with Prettier
pnpm run format

# Run tests for all packages
pnpm run test
```

## Components

### Frontend (`apps/web`) - `@album-facilito/web`
- **Technology**: To be determined (React/Vue/Svelte/Next.js/etc.)
- **Purpose**: User interface for viewing albums, checking stickers, tracking progress
- **CLAUDE.md**: See `apps/web/CLAUDE.md`

### Backend (`services/api`) - `@album-facilito/api`
- **Technology**: To be determined (Node.js/Go/Python/etc.)
- **Purpose**: REST/GraphQL API for album data, sticker management, user authentication
- **CLAUDE.md**: See `services/api/CLAUDE.md`

## Development

Each component has its own CLAUDE.md with specific setup, commands, and conventions. Refer to the component-specific files for detailed information.

When installing or developing software use context7 MCP.

## Key Concepts

- **Album**: A collection of stickers for Cody
- **Sticker**: Individual collectible item in an album
- **Collection**: User's progress tracking which stickers they have/need

## Shared Configuration

### TypeScript
Each workspace should have its own `tsconfig.json` that extends the root configuration if needed.

### ESLint/Prettier
Code formatting and linting should be configured per workspace with shared conventions.

### Environment Variables
Each workspace has its own `.env.example` and `.env.local` files for environment-specific configuration.

## Adding New Workspaces

To add a new workspace:

1. Create directory under `apps/` or `services/`
2. Add `package.json` with name following convention `@album-facilito/<name>`
3. Run `pnpm install` from root to register the workspace
4. Add workspace-specific scripts and configuration