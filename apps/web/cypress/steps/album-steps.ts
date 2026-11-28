import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";

Given("I am on the album home page", () => {
  cy.visit("/");
});

When("the page loads", () => {
  cy.contains("h1").should("be.visible");
});

Then("I should see the album title", (title: string) => {
  cy.contains("h1", title).should("be.visible");
});

And("I should see a progress bar", () => {
  cy.get('[data-testid="progress-bar"]').should("be.visible");
});

And("the progress bar should show 0% completion", () => {
  cy.get('[data-testid="progress-bar"]').should("have.text", "0%");
});

When("I click on an album card", () => {
  cy.get('[data-testid="album-card"]').first().click();
});

Then("I should be redirected to the album detail page", () => {
  cy.url().should("include", "/albums/");
});

And("I should see the album name displayed", () => {
  cy.contains("h1").should("be.visible");
});

And("I should see a grid of stickers", () => {
  cy.get('[data-testid="sticker-grid"]').should("be.visible");
});
