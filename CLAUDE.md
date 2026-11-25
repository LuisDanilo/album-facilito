# Album Facilito - CLAUDE.md

## Project Overview

**Album Facilito** is an application to collect and manage albums of "Cody" (a pet), specifically for checking and tracking stickers in the album.

## Architecture

This is a monorepo with two main components:

```
album-facilito/
├── apps/
│   └── album-facilito/
│       └── web/          # Frontend application
├── services/
│   └── album-facilito-api/          # Backend API
└── CLAUDE.md             # This file
```

## Components

### Frontend (`apps/album-facilito/web`)
- **Technology**: To be determined (React/Vue/Svelte/Next.js/etc.)
- **Purpose**: User interface for viewing albums, checking stickers, tracking progress
- **CLAUDE.md**: See `apps/album-facilito/web/CLAUDE.md`

### Backend (`services/album-facilito-api`)
- **Technology**: To be determined (Node.js/Go/Python/etc.)
- **Purpose**: REST/GraphQL API for album data, sticker management, user authentication
- **CLAUDE.md**: See `services/album-facilito/api/CLAUDE.md`

## Development

Each component has its own CLAUDE.md with specific setup, commands, and conventions. Refer to the component-specific files for detailed information.

## Key Concepts

- **Album**: A collection of stickers for Cody
- **Sticker**: Individual collectible item in an album
- **Collection**: User's progress tracking which stickers they have/need