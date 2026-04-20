export class EditTodoPage {
  shouldShowHeader() {
    cy.get("h2").should("have.text", "Edit ToDo");
  }

  titleInput() {
    return cy.get("#todotitle");
  }

  descriptionInput() {
    return cy.get("#todotext");
  }

  submitButton() {
    return cy.get("#submitEdit");
  }

  fillForm(title, description) {
    this.titleInput().clear().type(title);
    this.descriptionInput().clear().type(description);
  }

  clearForm() {
    this.titleInput().clear();
    this.descriptionInput().clear();
  }

  clickSubmit() {
    this.submitButton().click();
  }

  shouldTitleBeInvalid() {
    cy.get("#todotitle:invalid").should("exist");
  }

  shouldTitleBeValid() {
    cy.get("#todotitle:invalid").should("not.exist");
  }
}
