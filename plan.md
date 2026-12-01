# Onboarding Flow Plan

## Technical Details & Spec Reference

This plan implements the onboarding flow as specified in spec.md, enabling new users to add their first sticker after account creation.

### Architecture Overview

The onboarding flow spans both the NestJS backend API and the NextJS frontend web application:

**Backend Changes:**
- Modify/sticker service to handle onboarding sticker addition
- Ensure authentication middleware works with onboarding flow
- Add or modify API endpoint for user collection updates

**Frontend Changes:**
- Onboarding component/page in NextJS App Router
- MUI-based form components
- Zustand store for onboarding state management
- API client integration with backend

### Phases

#### Phase 1: Backend Setup (Foundation)
- Modify Prisma service if needed for onboarding sticker creation
- Update albums/stickers service methods
- Add or modify API endpoints for user collection management during onboarding
- Ensure JWT authentication works seamlessly

#### Phase 2: Frontend Onboarding Component
- Create onboarding page/component in NextJS
- Design MUI form with sticker number, name, and rarity fields
- Implement API client functions for onboarding
- Add Zustand store for tracking onboarding state

#### Phase 3: User Flow Integration
- Connect onboarding trigger after user registration/login
- Implement navigation flow (onboarding -> home)
- Add skip/cancel functionality
- Ensure onboarding only appears for new users

#### Phase 4: Testing & Verification
- Write unit tests for onboarding flow
- Test API endpoints with various inputs
- Verify end-to-end flow works correctly
- Check edge cases and error handling

### Key Files to Modify/Create

**Backend:**
- `services/api/src/albums/albums.service.ts` - Modify or add methods
- `services/api/src/users/` - Create users module if needed, or modify auth flow
- `services/api/prisma/schema.prisma` - May need updates for onboarding
- API routes and controllers

**Frontend:**
- `apps/web/src/pages/onboarding.tsx` - Onboarding page
- `apps/web/src/components/onboarding/` - Onboarding form components
- `apps/web/src/stores/onboarding-store.ts` - Zustand store
- `apps/web/src/services/api.ts` - API client updates

### Technical Constraints

- Must use existing authentication (JWT-based)
- Must work with existing Prisma models (User, Sticker, UserCollection)
- Must follow NestJS and NextJS conventions
- Must use MUI v6 for styling consistency
- Must be TypeScript throughout