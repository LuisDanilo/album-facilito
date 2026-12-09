# Conventional Commit Message

## Format Used

`type(scope): description`

## Types Used for This Project

- **feat**: New features (testing libraries, BDD setup)
- **fix**: Bug fixes
- **docs**: Documentation changes
- **chore**: Build tasks, package configuration

## Commit Messages for This Session

### 1. Add BDD testing dependencies

```
feat(testing): add Cucumber and Cypress Cucumber preprocessor for BDD testing
  - Add @badeball/cypress-cucumber-preprocessor to web app
  - Add cucumber package to API service
  - Create feature files and step definitions for both projects
```

### 2. Create BDD testing skill

```
docs: add bdd-gherkin skill for NextJS and NestJS BDD testing
  - Create comprehensive skill documentation at /home/luisd/.claude/skills/bdd-gherkin.md
  - Include setup guides, feature file examples, and step definitions
  - Cover best practices and integration with existing test setups
```

### 3. Update project configurations

```
chore: update package.json files with BDD test scripts
  - Add cypress:open, cypress:run, cypress:browser scripts to web app
  - Add cucumber:run, cucumber:browser scripts to API service
  - Update devDependencies with required testing packages
```
