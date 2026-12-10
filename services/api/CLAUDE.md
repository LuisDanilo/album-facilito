# Album Facilito API - CLAUDE.md

## Overview

Backend API service for **Album Facilito** - REST API for managing albums, stickers, and user collections for Cody's sticker albums.

## Location

`services/api/`

## Technology Stack

- **Framework**: NestJS v12 (TypeScript)
- **Runtime**: Node.js >= 20.11
- **Server**: Express (default platform)
- **CLI**: `@nestjs/cli`
- **Skills**:
  - **nestjs-best-practices**: Use this skill when writing, reviewing, or refactoring NestJS code to ensure proper patterns for modules, dependency injection, security, and performance.

### Skills in Component Projects
- **apps/web/**: See `apps/web/CLAUDE.md` for Next.js and MUI-specific skills
- **services/api/**: See `services/api/CLAUDE.md` for NestJS-specific skills

- **context7-mcp**: Use this skill when asking about libraries, frameworks, API references, or needing code examples. Includes setup questions, code generation involving libraries, or mentions of specific frameworks like React, Vue, Next.js, Prisma, Supabase, etc.

## Project Structure

```
api/
├── src/
│   ├── app.module.ts       # Root module
│   ├── app.controller.ts   # Root controller
│   ├── app.service.ts      # Root service
│   ├── main.ts             # Entry point
│   ├── auth/               # Authentication module
│   ├── albums/             # Albums module
│   └── prisma/             # Prisma service and module
├── prisma/
│   └── schema.prisma       # Database schema
├── test/                   # E2E tests
├── .env.example            # Environment variables template
├── nest-cli.json           # NestJS CLI configuration
├── tsconfig.json           # TypeScript configuration
├── tsconfig.build.json     # Build-specific TypeScript config
├── .eslintrc.json          # ESLint configuration
├── .prettierrc             # Prettier configuration
├── vitest.config.ts        # Vitest testing configuration
└── .gitignore              # Git ignore patterns
```

## Development Commands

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

# Generate Prisma Client
pnpm run prisma:generate

# Push the Prisma schema to the local SQLite database
pnpm run prisma:push
```

## Testing Strategy

- **Unit Tests**: Located alongside source files as `*.spec.ts`
- **E2E Tests**: Located in `test/` directory as `*.e2e-spec.ts`
- **Test Framework**: Vitest
- **Coverage**: Vitest coverage with `text`, `json`, and `html` reporters

### Test Commands

```bash
# Run all tests once
pnpm run test

# Run tests in watch mode
pnpm run test:dev

# Run tests with coverage report
pnpm run test:coverage
```

## Skills Usage

- **nestjs-best-practices**: Use this skill when writing, reviewing, or refactoring NestJS code to ensure proper patterns for modules, dependency injection, security, and performance.
- **context7-mcp**: Use this skill when asking about library documentation, API references, or needing code examples for any framework/library.

## API Endpoints

| Method | Endpoint                              | Description                     |
| ------ | ------------------------------------- | ------------------------------- |
| GET    | `/`                                   | Health check                    |
| POST   | `/api/auth/register`                  | Register new user               |
| POST   | `/api/auth/login`                     | Login user                      |
| GET    | `/api/albums`                         | List all albums                 |
| GET    | `/api/albums/:id`                     | Get album details with stickers |
| POST   | `/api/albums`                         | Create new album                |
| GET    | `/api/albums/:id/stickers`            | List stickers for an album      |
| POST   | `/api/albums/:id/stickers`            | Add sticker to album            |
| GET    | `/api/users/me/collection`            | Get user's sticker collection   |
| PATCH  | `/api/users/me/collection/:stickerId` | Update stickers status          |

## Data Models (Planned)

### Album

- `id`: string (UUID)
- `name`: string
- `description`: string
- `totalStickers`: number
- `imageUrl`: string (optional)
- `createdAt`: Date
- `updatedAt`: Date

### Sticker

- `id`: string (UUID)
- `albumId`: string (foreign key)
- `number`: number (sticker number in album)
- `name`: string
- `imageUrl`: string (optional)
- `rarity`: 'common' | 'rare' | 'legendary'

### UserCollection

- `id`: string (UUID)
- `userId`: string (foreign key)
- `stickerId`: string (foreign key)
- `status`: 'have' | 'need' | 'duplicate'
- `quantity`: number
- `updatedAt`: Date

### User

- `id`: string (UUID)
- `email`: string (unique)
- `passwordHash`: string
- `name`: string
- `createdAt`: Date

## Environment Variables

| Variable             | Description                          | Required           |
| -------------------- | ------------------------------------ | ------------------ |
| `PORT`               | Server port                          | No (default: 5000) |
| `NODE_ENV`           | Environment (development/production) | No                 |
| `DATABASE_URL`       | Database connection string           | Yes                |
| `JWT_SECRET`         | Secret for JWT tokens                | Yes                |
| `JWT_EXPIRES_IN`     | Token expiration (e.g., "7d")        | No (default: "7d") |
| `BCRYPT_SALT_ROUNDS` | Bcrypt salt rounds                   | No (default: 10)   |

## Database

**Local development**: SQLite with Prisma ORM (`prisma/dev.db`, created with `pnpm run prisma:push`).
**Production (planned)**: PostgreSQL with Prisma ORM.

- Use Prisma Client for type-safe database queries
- Store database schema in `prisma/schema.prisma`
- Generate the client with `pnpm run prisma:generate` (also runs on install)
- Use Prisma Migrate for production schema changes

## API Design

- RESTful API design
- JSON request/response format
- Proper HTTP status codes (200, 201, 400, 401, 403, 404, 500)
- Validation with class-validator decorators
- Error responses with consistent format
- JWT-based authentication with Bearer token
- Swagger/OpenAPI documentation at `/api`

## Project Generation

Use NestJS CLI to generate new modules, controllers, and services:

```bash
# Generate a module
pnpm exec nest generate module <name>

# Generate a controller
pnpm exec nest generate controller <name>

# Generate a service
pnpm exec nest generate service <name>

# Generate a CRUD resource (recommended for models)
pnpm exec nest generate resource <name>
```

## Conventions

- Use TypeScript for type safety
- Follow RESTful API design
- Validate all inputs with class-validator
- Implement proper error handling with consistent error responses
- Use environment variables for configuration
- Write tests for new features (`.spec.ts` for unit tests, `.e2e-spec.ts` for integration)
- Use decorators for route metadata
- Separate modules by domain (auth, albums, stickers, users)
- Use DTOs for request/response validation
