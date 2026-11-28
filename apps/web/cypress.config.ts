import { defineConfig } from "cypress";

export default defineConfig({
  e2e: {
    specPattern: "cypress/**/*.feature",
    baseUrl: "http://localhost:3000",
    async setupNodeEvents(on, config) {
      // Setup cucumber preprocessor
      const { cucumber } = require("@badeball/cypress-cucumber-preprocessor");
      await cucumber(on, {
        // The location of your .feature files
        featureDir: "cypress/features",
      });

      // Optional: return on afterSetupCypress
      return {};
    },
  },
});
