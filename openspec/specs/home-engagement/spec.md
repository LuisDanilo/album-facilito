# home-engagement Specification

## Purpose

Lets the home page surface popular stickers and community-liked albums so visitors discover engaging content immediately, driving more sticker collection activity.

## Requirements

### Requirement: Top stickers listing
The system SHALL expose a top stickers listing ranked by how many users have collected each sticker, ordered most-collected first, limited to a requested maximum count (default 10).

#### Scenario: Home page requests top stickers
- **WHEN** a client requests the top stickers listing with a valid limit
- **THEN** the system responds 200 with stickers ordered by collection count descending, each including id, number, name, rarity, collection count, and rank

#### Scenario: Invalid limit is rejected
- **WHEN** a client requests the top stickers listing with a limit that is not a positive integer
- **THEN** the system responds 400 without returning any stickers

#### Scenario: Timeframe filter is applied
- **WHEN** a client requests the top stickers listing with timeframe "week"
- **THEN** the system ranks stickers using only collections recorded in the last 7 days

### Requirement: Liked albums listing
The system SHALL expose a liked albums listing ranked by like count, ordered most-liked first, limited to a requested maximum count (default 5), and SHALL require an authenticated user.

#### Scenario: Authenticated user requests liked albums
- **WHEN** an authenticated user requests the liked albums listing
- **THEN** the system responds 200 with albums ordered by like count descending, each including id, name, description, cover image, total stickers, like count, and rank

#### Scenario: Unauthenticated request is rejected
- **WHEN** a client requests the liked albums listing without a valid auth token
- **THEN** the system responds 401 and returns no albums

### Requirement: Users can like albums
The system SHALL allow an authenticated user to like an album at most once and to remove an existing like.

#### Scenario: User likes an album
- **WHEN** an authenticated user likes an album they have not yet liked
- **THEN** the system records the like and the album's like count increases by one

#### Scenario: Duplicate like is idempotent
- **WHEN** an authenticated user likes an album they already liked
- **THEN** the system keeps a single like from that user and the like count does not increase

#### Scenario: User removes a like
- **WHEN** an authenticated user removes their like from an album they liked
- **THEN** the system deletes the like and the album's like count decreases by one

### Requirement: Home page shows engagement sections
The home page SHALL display a "Top Stickers" section and a "Liked Albums" section between the existing album listing content, each with a title, descriptive subtitle, and a "view all" link.

#### Scenario: Visitor opens the home page
- **WHEN** any visitor loads the home page
- **THEN** the page shows the Top Stickers section above the Liked Albums section, each rendered as a titled card grid

#### Scenario: Top stickers section loading state
- **WHEN** the top stickers data has not loaded yet
- **THEN** the section shows skeleton placeholders instead of empty content

#### Scenario: Top stickers section error state
- **WHEN** the top stickers request fails
- **THEN** the section shows an error message with a retry action

#### Scenario: Liked albums requires login
- **WHEN** a visitor who is not logged in views the Liked Albums section
- **THEN** the section shows a login prompt instead of album data

#### Scenario: Liked albums empty state
- **WHEN** a logged-in user has not liked any albums and none have likes
- **THEN** the section shows an empty-state message instead of album cards
