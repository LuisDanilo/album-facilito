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

- **Technology**: **NextJS 16** (React) with TypeScript and MUI (Material-UI)
- **Purpose**: User interface for viewing albums, checking stickers, tracking progress
- **CLAUDE.md**: See `apps/web/CLAUDE.md`

### Backend (`services/api`) - `@album-facilito/api`

- **Technology**: **NestJS** (Node.js/TypeScript)
- **Purpose**: REST API for album data, sticker management, user authentication
- **CLI**: `@nestjs/cli` v12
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

### Skills
- **context7-mcp**: Use this skill when asking about libraries, frameworks, API references, or needing code examples. Includes setup questions, code generation involving libraries, or mentions of specific frameworks like React, Vue, Next.js, Prisma, Supabase, etc.

### Skills in Component Projects
- **apps/web/**: See `apps/web/CLAUDE.md` for Next.js and MUI-specific skills
- **services/api/**: See `services/api/CLAUDE.md` for NestJS-specific skills

### ESLint/Prettier

Code formatting and linting should be configured per workspace with shared conventions.

### Environment Variables

Each workspace has its own `.env.example` and `.env.local` files for environment-specific configuration.

### Skills in Component Projects
- **apps/web/**: See `apps/web/CLAUDE.md` for Next.js and MUI-specific skills
- **services/api/**: See `services/api/CLAUDE.md` for NestJS-specific skills

## API Development

### Running the API Locally

```bash
# Install dependencies for the API
pnpm install

# Run in development mode with hot reload
pnpm run dev

# Build the API
pnpm run build

# Start production server
pnpm run start

# Type check
pnpm run check-types

# Run linting
pnpm run lint

# Run all tests
pnpm run test
```

### API Setup Details

The API is built with **NestJS v12** (TypeScript) and uses the following setup:

**Dependencies:**

- `@nestjs/common`, `@nestjs/core`, `@nestjs/platform-express` - Core NestJS
- `@nestjs/config` - Configuration management
- `@nestjs/jwt`, `@nestjs/passport` - Authentication
- `@nestjs/mapped-types`, `@nestjs/swagger` - API features
- `class-validator`, `class-transformer` - Input validation
- `bcrypt`, `passport-jwt` - Password hashing and JWT auth
- `reflect-metadata`, `rxjs` - Supporting libraries

**Dev Dependencies:**

- `@nestjs/cli` v12 - NestJS CLI
- `@types/node`, `@types/express`, `@types/jsonwebtoken` - Type definitions
- `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser` - ESLint/TS integration
- `@vitest/coverage-v8`, `@vitest/ui` - Vitest testing with coverage
- `eslint`, `eslint-config-prettier`, `eslint-plugin-import` - Linting
- `prettier` - Code formatting
- `typescript` v5.5+ - Type compiler

**Project Structure:**

```
services/api/
├── src/
│   ├── app.module.ts       # Root module with ConfigModule
│   ├── app.controller.ts   # Root controller with health check
│   ├── app.service.ts      # Root service
│   ├── main.ts             # Entry point with CORS, validation pipe, Swagger
│   ├── auth/               # Authentication module
│   ├── albums/             # Albums module
│   ├── stickers/           # Stickers module
│   └── users/              # Users module
├── test/                   # E2E tests
├── .env.example            # Environment variables template
├── nest-cli.json           # NestJS CLI configuration
├── tsconfig.json           # TypeScript configuration
├── tsconfig.build.json     # Build-specific TypeScript config
├── .eslintrc.json          # ESLint configuration
├── eslint.config.cjs       # ESLint flat config
├── .prettierrc             # Prettier configuration
├── vitest.config.ts        # Vitest testing configuration
└── .gitignore              # Git ignore patterns
```

**Development Commands:**

```bash
# Install dependencies
pnpm install

# Run development server with hot reload
pnpm run start:dev

# Run debug mode
pnpm run start:debug

# Build for production
pnpm run build

# Start production server
pnpm run start

# Type check
pnpm run check-types

# Lint and auto-fix
pnpm run lint

# Check lint (fail on errors)
pnpm run lint:check

# Format code
pnpm run format

# Check formatting
pnpm run format:check

# Run unit tests
pnpm run test

# Run test in watch mode
pnpm run test:dev

# Run tests with coverage
pnpm run test:coverage
```

### API Documentation

The API includes Swagger/OpenAPI documentation at `/api` when running in development mode. Access it at `http://localhost:5000/api` after starting the development server.

The API endpoints include:

- Health check: `GET /`
- Authentication: `POST /api/auth/register`, `POST /api/auth/login`
- Albums: `GET /api/albums`, `GET /api/albums/:id`, `POST /api/albums`
- Album stickers: `GET /api/albums/:id/stickers`, `POST /api/albums/:id/stickers`
- User collection: `GET /api/users/me/collection`, `PATCH /api/users/me/collection/:stickerId`

## Adding New Workspaces

To add a new workspace:

1. Create directory under `apps/` or `services/`
2. Add `package.json` with name following convention `@album-facilito/<name>`
3. Run `pnpm install` from root to register the workspace
4. Add workspace-specific scripts and configuration

## Frontend Development (NextJS 16 with MUI)

### Running the Web Application Locally

```bash
# Install dependencies for the web app
pnpm install

# Run in development mode with hot reload
pnpm run dev

# Build the web app
pnpm run build

# Start production server
pnpm run start

# Type check
pnpm run check-types

# Run linting
pnpm run lint

# Run all tests
pnpm run test
```

### Frontend Setup Details

The web application is built with **NextJS 16** (TypeScript) and MUI (Material-UI) v6 and uses the following setup:

**Dependencies:**

- `next` - NextJS 16 framework
- `react` and `react-dom` - React 18
- `@mui/material` - MUI material components v6
- `@emotion/react` - Emotion styling for MUI
- `@emotion/styled` - Styled components for MUI
- `@mui/icons-material` - MUI icon set

**Dev Dependencies:**

- `@types/node` - Node.js type definitions
- `@types/react` - React type definitions
- `@types/react-dom` - React DOM type definitions
- `@typescript-eslint/eslint-plugin` - ESLint/TS integration
- `@typescript-eslint/parser` - ESLint/TS parser
- `eslint` - Linting
- `eslint-plugin-react` - React specific linting rules
- `eslint-plugin-react-hooks` - React hooks linting
- `vitest` - Vitest testing framework
- `@testing-library/react` - React testing utilities
- `@testing-library/jest-dom` - Jest DOM matchers
- `jsdom` - JavaScript DOM testing
- `prettier` - Code formatting
- `typescript` - Type compiler

**Project Structure:**

```
apps/web/
├── src/
│   ├── app/                    # NextJS App Router or pages/
│   ├── components/             # Reusable UI components
│   ├── pages/                  # Page components/routes
│   ├── hooks/                  # Custom React hooks
│   ├── services/               # API client, data fetching
│   ├── stores/                 # State management (Zustand)
│   ├── types/                  # TypeScript types
│   ├── utils/                  # Helper functions
│   ├── styles/                 # Global styles, MUI theme
│   ├── lib/                    # Utilities and constants
│   └── main.tsx                # Entry point
├── public/                     # Static assets
├── tests/                      # Test files
├── package.json
├── tsconfig.json               # TypeScript configuration
├── next.config.js              # NextJS configuration
├── eslint.config.cjs           # ESLint flat config
├── vitest.config.ts            # Vitest testing configuration
├── .env.example                # Environment variables template
└── .prettierrc                 # Prettier configuration
```

**Development Commands:**

```bash
# Install dependencies
pnpm install

# Run development server with hot reload
pnpm run dev

# Run debug mode
pnpm run start:debug

# Build for production
pnpm run build

# Start production server
pnpm run start

# Type check
pnpm run check-types

# Lint and auto-fix
pnpm run lint

# Check lint (fail on errors)
pnpm run lint:check

# Format code
pnpm run format

# Check formatting
pnpm run format:check

# Run unit tests
pnpm run test

# Run test in watch mode
pnpm run test:dev

# Run tests with coverage
pnpm run test:coverage
```

### API Integration

The web application connects to the backend API at `/api` endpoint. The API base URL is configured via `NEXT_PUBLIC_API_URL` environment variable (default: `http://localhost:5000/api`).

### Environment Variables

| Variable        | Description          | Required |
| --------------- | -------------------- | -------- |
| `VITE_API_URL`  | Backend API base URL | Yes      |
| `VITE_APP_NAME` | Application name     | No       |

### MUI Theme Customization

The application uses a custom MUI theme configured in `src/styles/theme.ts`. The theme includes:

- Primary and secondary color palettes
- Custom component styling (Card, Button, TextField)
- Responsive design breakpoints
- Accessibility-focused design

### Testing Strategy

- Unit tests for components (React Testing Library, Vitest)
- Integration tests for API calls
- Visual regression tests optional

### Conventions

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
