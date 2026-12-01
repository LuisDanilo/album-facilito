# Onboarding Flow Specification

## Intention

Create an onboarding flow for new users who just created an account, allowing them to add their first sticker to their album in the same session. This helps the company's acquisition strategy by reducing friction and encouraging immediate engagement with the sticker collection feature.

## Problem Statement

Currently, after user registration, there is no guided onboarding experience. New users must navigate on their own to understand how to add stickers to their album, which creates friction and potentially reduces retention.

## Solution

Implement a seamless onboarding flow that appears after user sign-up, allowing the user to add their first sticker without leaving the session. The flow should:

1. Detect newly registered users (onboarding state)
2. Present a simple form to add a first sticker
3. Persist the sticker to the user's collection via the API
4. Redirect the user to the home/dashboard with the sticker added

## Key Features

- **Onboarding Trigger**: Displayed after successful user registration
- **Sticker Form**: Fields for sticker number, name, and rarity selection
- **API Integration**: Calls `POST /api/albums/onboarding/add-sticker` to add sticker to collection
- **Session Persistence**: Sticker data stored in the same session
- **User Experience**: Progress indicator, validation, success state

## User Flow

1. User registers with email/password (existing auth flow)
2. After signup, onboarding modal/dialog appears automatically
3. User fills in:
   - Sticker number (e.g., "1 of 100")
   - Sticker name (e.g., "First sticker")
   - Rarity (common/rare/legendary selector)
4. User clicks "Add to album"
5. API call adds sticker to user collection
6. Onboarding completes, user redirected to home/dashboard
7. User can skip onboarding if desired

## Technical Requirements

### Backend (NestJS API)

- Add endpoint `POST /albums/onboarding/add-sticker` 
- Ensure proper authentication (JWT) is maintained
- Validate sticker data (number must be unique per album, name required, rarity enum)
- Return success/failure state

### Frontend (NextJS 16 + MUI)

- Create onboarding page/component that appears after auth
- Use MUI components for form layout (TextField, Select, Button)
- Implement API client functions for onboarding
- Handle navigation flow (onboarding -> home)
- Provide skip/cancel option
- Navigate to home on completion

### Database

- UserCollection model already exists in Prisma schema
- New sticker may need to be created or existing sticker referenced
- Ensure proper relations between User, Sticker, and UserCollection

## Acceptance Criteria

- [ ] Newly registered users see onboarding flow after signup
- [ ] Form validates all fields before submission
- [ ] Sticker successfully added to user collection via API
- [ ] User is redirected to home/dashboard after completion
- [ ] User can skip onboarding without losing progress
- [ ] Onboarding does not appear for existing users
- [ ] Rarity selection works correctly (common/rare/legendary)