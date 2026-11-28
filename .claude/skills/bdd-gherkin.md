# BDD Gherkin Testing Skill (Project-Scoped)

This skill provides guidance on setting up BDD (Behavior-Driven Development) testing using Gherkin for both the NextJS frontend and NestJS backend of the Album Facilito project.

## Overview

BDD testing with Gherkin allows us to write tests in plain language that describe the behavior of the application from the user's perspective. These tests can be executed using Cucumber for backend API testing and Cypress with Cucumber preprocessor for frontend UI testing.

## Frontend (NextJS with Cypress + Cucumber)

### Installation

The `@badeball/cypress-cucumber-preprocessor` has been added to the web app's `package.json`. Install it with:

```bash
pnpm install
```

### Configuration

Create a `cypress.config.ts` file at the root of `apps/web/`:

```typescript
import { defineConfig } from "cypress";

export default defineConfig({
  e2e: {
    specPattern: "cypress/**/*.feature",
    baseUrl: "http://localhost:3000",
    async setupNodeEvents(on, config) {
      // Setup cucumber preprocessor
      const { cucumber } = require("@badeball/cypress-cucumber-preprocessor");
      await cucumber(on, {
        featureDir: "cypress/features",
      });
      return {};
    },
  },
});
```

### Feature Files

Create feature files in `apps/web/cypress/features/`. Example: `apps/web/cypress/features/album-viewer.feature`

```gherkin
Feature: View Cody's album
  As a sticker collector
  I want to view Cody's album
  So I can see which stickers I have and need

  Scenario: Album page loads successfully
    Given I am on the album home page
    When the page loads
    Then I should see the album title "Cody's Sticker Album"
    And I should see a progress bar
    And the progress bar should show 0% completion
```

### Step Definitions

Create step definition files in `apps/web/cypress/steps/`. Example: `apps/web/cypress/steps/album-steps.ts`

```typescript
import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";

Given("I am on the album home page", () => {
  cy.visit("/albums");
});

When("the page loads", () => {
  cy.contains("h1", "Cody's Sticker Album").should("be.visible");
});

Then(
  'I should see the album title "Cody\'s Sticker Album"',
  (title: string) => {
    cy.contains("h1", title).should("be.visible");
  },
);
```

### Package.json Scripts

Add BDD test scripts to `apps/web/package.json`:

```json
"scripts": {
  "dev": "next dev",
  "build": "next build",
  "start": "next start",
  "lint": "next lint",
  "test": "vitest run",
  "test:dev": "vitest run --watch",
  "typecheck": "tsc --noEmit",
  "cypress:open": "cypress open",
  "cypress:run": "cypress run",
  "cypress:browser": "cypress run --spec 'cypress/features/**/*.feature'"
}
```

## Backend (NestJS with Cucumber)

### Installation

The `cucumber` package has been added to the API's `package.json`. Install it with:

```bash
pnpm install
```

### Configuration

Create a `cucumber.json` file at the root of `services/api/`:

```json
{
  "require": "./test/step-definitions/**/*.ts",
  "format": ["pretty"],
  "tags": "@api"
}
```

### Feature Files

Create feature files in `services/api/features/`. Example: `services/api/features/album-management.feature`

```gherkin
Feature: Album Management API
  In order to manage Cody's sticker albums
  As a user of the API
  I want to be able to create, view, and update albums

  Scenario: Create a new album
    Given I have authenticated as a user
    When I send a POST request to "/api/albums" with:
      | name        | description | totalStickers |
      | "Album 1"   | "First album" | 10            |
    Then the response status should be 201
    And the response should contain album details
    And the album should have an ID
```

### Step Definitions

Create step definition files in `services/api/test/step-definitions/`. Example: `services/api/test/step-definitions/album-steps.ts`

```typescript
import { Given, When, Then } from "cucumber";
import { APIClient } from "../support/api-client";

let apiClient: APIClient;

Given("I have authenticated as a user", async () => {
  apiClient = new APIClient();
  await apiClient.login("test@example.com", "password123");
});

When(
  'I send a POST request to "{string}" with:',
  async function (endpoint: string, dataTable: any) {
    const data = dataTable.hashes()[0];
    await apiClient.post(endpoint, data);
  },
);

Then(
  "the response status should be {int}",
  async function (statusCode: number) {
    const status = await apiClient.getStatus();
    if (status !== statusCode) {
      throw new Error(`Expected status ${statusCode}, got ${status}`);
    }
  },
);

And("the response should contain album details", async () => {
  const body = await apiClient.getBody();
  if (!body.id || !body.name) {
    throw new Error("Response missing album details");
  }
});
```

### Supporting Files

Create `services/api/test/support/api-client.ts`:

```typescript
import axios from "axios";

export class APIClient {
  private token: string | null = null;
  private baseURL = process.env.API_BASE_URL || "http://localhost:3000";

  async login(email: string, password: string) {
    const response = await axios.post(`${this.baseURL}/api/auth/login`, {
      email,
      password,
    });
    this.token = response.data.accessToken;
  }

  async post(endpoint: string, data: any) {
    await axios.post(`${this.baseURL}${endpoint}`, data, {
      headers: { Authorization: `Bearer ${this.token}` },
    });
  }

  async getStatus(): Promise<number> {
    const response = await axios.get(`${this.baseURL}/`, {
      headers: { Authorization: `Bearer ${this.token}` },
    });
    return response.status;
  }

  async getBody(): Promise<any> {
    const response = await axios.get(`${this.baseURL}/`, {
      headers: { Authorization: `Bearer ${this.token}` },
    });
    return response.data;
  }
}
```

### Package.json Scripts

Add Cucumber test scripts to `services/api/package.json`:

```json
"scripts": {
  "build": "nest build",
  "format": "prettier --write \"src/**/*.ts\" \"test/**/*.ts\"",
  "format:check": "prettier --check \"src/**/*.ts\" \"test/**/*.ts\"",
  "start": "nest start",
  "start:dev": "nest start --watch",
  "start:debug": "nest start --debug",
  "lint": "eslint \"src/**/*.ts\" \"test/**/*.ts\" --fix",
  "lint:check": "eslint \"src/**/*.ts\" \"test/**/*.ts\"",
  "check-types": "tsc --noEmit",
  "test": "vitest run",
  "test:dev": "vitest",
  "test:coverage": "vitest run --coverage",
  "cucumber:run": "cucumber-js",
  "cucumber:browser": "cucumber-js --format progress"
}
```

## Running the Tests

### Frontend

```bash
# From the web app directory
cd apps/web
pnpm install
pnpm cypress:open  # Opens Cypress UI
pnpm cypress:run   # Runs headless
```

### Backend

```bash
# From the API directory
cd services/api
pnpm install
pnpm cucumber:run  # Runs Cucumber tests
```

## Best Practices

1. **Keep feature files readable**: Gherkin should be understandable by non-technical stakeholders
2. **Use data tables for complex data**: Pass multiple data points using Gherkin's DataTable feature
3. **Implement page objects**: Abstract page interactions in separate classes for maintainability
4. **Tag tests appropriately**: Use `@api`, `@e2e`, `@ui` tags to filter test execution
5. **Keep step definitions thin**: Steps should call reusable methods, not contain logic
6. **Use test IDs in components**: Add `data-testid` attributes to elements used in tests
7. **Run tests in CI**: Integrate both frontend and backend BDD tests into your CI pipeline

## Integration with Existing Test Setup

- **Frontend**: The existing Vitest setup remains for unit tests. Cypress Cucumber tests are separate E2E tests.
- **Backend**: The existing Vitest unit tests remain. Cucumber tests are separate integration/BDD tests that can run in parallel.
