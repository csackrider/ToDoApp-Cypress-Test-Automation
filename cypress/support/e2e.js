// Ignore known dev-server parse noise in Cypress runner.
Cypress.on("uncaught:exception", (error) => {
  if (error.message.includes("Unexpected token '<'")) {
    return false;
  }

  return true;
});
