# Album Facilito API - CLAUDE.md

## Overview

Backend API service for **Album Facilito** - manages albums, stickers, and user collections for Cody's sticker albums.

## Location

`services/album-facilito/api/`

## Technology Stack

**To be determined** - Common options:
- Node.js (Express, Fastify, NestJS)
- Go (Gin, Echo, Chi)
- Python (FastAPI, Flask)
- Bun/Hono

## Project Structure (Suggested)

```
album-facilito-api/
├── src/
│   ├── routes/         # API route handlers
│   ├── models/         # Data models/schemas
│   ├── services/       # Business logic
│   ├── middleware/     # Auth, validation, error handling
│   ├── utils/          # Helper functions
│   └── index.ts        # Entry point
├── tests/              # Test files
├── package.json        # Or go.mod, pyproject.toml, etc.
├── tsconfig.json       # If TypeScript
└── .env.example        # Environment variables template
```

## API Endpoints (Planned)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/albums` | List all albums |
| GET | `/api/albums/:id` | Get album details with stickers |
| POST | `/api/albums` | Create new album |
| GET | `/api/albums/:id/stickers` | List stickers for an album |
| POST | `/api/albums/:id/stickers` | Add sticker to album |
| GET | `/api/users/:id/collection` | Get user's sticker collection |
| POST | `/api/users/:id/collection` | Update user's sticker status |
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login user |

## Data Models (Planned)

### Album
- `id`: UUID
- `name`: string
- `description`: string
- `totalStickers`: number
- `imageUrl`: string (optional)
- `createdAt`: timestamp
- `updatedAt`: timestamp

### Sticker
- `id`: UUID
- `albumId`: UUID (foreign key)
- `number`: number (sticker number in album)
- `name`: string
- `imageUrl`: string (optional)
- `rarity`: enum (common, rare, legendary)

### UserCollection
- `id`: UUID
- `userId`: UUID
- `stickerId`: UUID
- `status`: enum (have, need, duplicate)
- `quantity`: number
- `updatedAt`: timestamp

### User
- `id`: UUID
- `email`: string (unique)
- `passwordHash`: string
- `name`: string
- `createdAt`: timestamp

## Development Commands

*To be filled in once technology is chosen*

```bash
# Install dependencies
npm install          # or go mod tidy, pip install -r requirements.txt

# Run development server
npm run dev          # or go run main.go, uvicorn main:app --reload

# Run tests
npm test             # or go test ./..., pytest

# Build for production
npm run build        # or go build, etc.

# Lint
npm run lint         # or golangci-lint run, ruff check
```

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `PORT` | Server port (default: 3000) | No |
| `DATABASE_URL` | Database connection string | Yes |
| `JWT_SECRET` | Secret for JWT tokens | Yes |
| `NODE_ENV` | Environment (development/production) | No |

## Database

**To be determined** - Options:
- PostgreSQL (with Prisma, Drizzle, TypeORM, sqlc)
- MongoDB (with Mongoose)
- SQLite (for development)
- Redis (for caching/sessions)

## Testing Strategy

- Unit tests for services/business logic
- Integration tests for API endpoints
- E2E tests for critical user flows

## Conventions

- Use TypeScript (if Node.js) for type safety
- Follow RESTful API design
- Use proper HTTP status codes
- Validate all inputs
- Implement proper error handling with consistent error responses
- Use environment variables for configuration
- Write tests for new features