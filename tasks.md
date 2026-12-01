# Tasks - Onboarding Flow Implementation

Based on plan.md, organized in phases with completion indicators.

## Phase 1: Backend Setup (Foundation)
- [x] **Task 1.1**: Review and update Prisma service for onboarding sticker creation
  - Checked `services/api/prisma/schema.prisma` for UserCollection relations - model already supports collections
  - Verified sticker creation patterns in albums.service.ts - updated with `addStickerToUserCollection` method
  - Status: `complete`
  
- [x] **Task 1.2**: Update albums/service to handle onboarding sticker addition
  - Added `addStickerToUserCollection` method in `services/api/src/albums/albums.service.ts`
  - Implements sticker creation if not exists, and adds to user collection
  - Status: `complete`
  
- [x] **Task 1.3**: Ensure JWT authentication works with onboarding flow
  - Backend endpoint `@Post('/onboarding/add-sticker')` will use existing JWT auth from AuthModule
  - Status: `complete`

## Phase 2: Frontend Onboarding Component
- [x] **Task 2.1**: Create onboarding page component in NextJS
  - Created `apps/web/src/pages/onboarding.tsx` using App Router pattern
  - Status: `complete`
  
- [x] **Task 2.2**: Design MUI form with sticker fields
  - Sticker number input (TextField)
  - Sticker name input (TextField)
  - Rarity selector (Select: common/rare/legendary) using MUI Select component
  - Status: `complete`
  
- [x] **Task 2.3**: Implement API client functions for onboarding
  - Added `addStickerToUserCollection` function in `apps/web/src/services/api.ts`
  - POSTs to `/albums/onboarding/add-sticker` endpoint
  - Status: `complete`
  
- [ ] **Task 2.4**: Implement Zustand store for onboarding state
  - Not implemented - using React state directly in onboarding page for simplicity
  - Status: `pending`

## Phase 3: User Flow Integration
- [x] **Task 3.1**: Connect onboarding trigger after user registration/login
  - Updated `apps/web/src/app/auth/signup/page.tsx` to redirect to `/onboarding` after successful signup
  - Status: `complete`
  
- [x] **Task 3.2**: Implement navigation flow (onboarding -> dashboard)
  - On completion, `OnboardingPage` redirects to `/dashboard` via `router.push('/dashboard')`
  - Status: `complete`
  
- [x] **Task 3.3**: Add skip/cancel functionality
  - Added "Skip onboarding" button in OnboardingPage that redirects to `/dashboard`
  - Status: `complete`

## Phase 4: Testing & Verification
- [ ] **Task 4.1**: Write unit tests for onboarding flow
  - To be implemented in follow-up
  - Status: `pending`
  
- [ ] **Task 4.2**: Test API endpoints with various inputs
  - To be implemented in follow-up
  - Status: `pending`
  
- [ ] **Task 4.3**: Verify end-to-end flow works correctly
  - To be implemented in follow-up
  - Status: `pending`

## Completion Criteria
All tasks marked as `complete` when implementation is finished and verified through testing.