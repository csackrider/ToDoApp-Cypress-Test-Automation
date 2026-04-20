const { defineConfig } = require("cypress");
const fs = require("node:fs");
const path = require("node:path");

module.exports = defineConfig({
  e2e: {
    baseUrl: "http://localhost:3000",
    setupNodeEvents(on) {
      on("task", {
        reseedDb() {
          try {
            const sourcePath = path.resolve(__dirname, "cypress/fixtures/seedData.json");
            const targetPath = path.resolve(__dirname, "server/db.json");
            const source = fs.readFileSync(sourcePath, "utf-8");
            const data = JSON.parse(source);
            fs.writeFileSync(targetPath, JSON.stringify(data, null, 2));
            return true;
          } catch (error) {
            throw new Error(`Error reseeding JSON data: ${error.message}`);
          }
        },
      });
    },
  },
});
