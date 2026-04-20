export class AddTodoPage {
  waitForCreateTodo() {
    cy.intercept("POST", "http://localhost:3004/todos").as("createTodo");
  }

  shouldShowHeader() {
    cy.get("h2").should("have.text", "Add ToDo");
  }

  titleInput() {
    return cy.get("#todotitle");
  }

  descriptionInput() {
    return cy.get("#todotext");
  }

  submitButton() {
    return cy.get("#submit");
  }

  clickSubmit() {
    this.submitButton().click();
  }

  fillForm(title, description) {
    this.titleInput().clear().type(title);
    this.descriptionInput().clear().type(description);
  }

  createTodo(title, description) {
    this.waitForCreateTodo();
    this.fillForm(title, description);
    this.clickSubmit();

    return cy.wait("@createTodo").then((interception) => {
      const todoId = interception.response.body.id;
      expect(todoId, "todo id").to.exist;
      return String(todoId);
    });
  }

  shouldTitleBeInvalid() {
    cy.get("#todotitle:invalid").should("exist");
  }

  shouldTitleBeValid() {
    cy.get("#todotitle:invalid").should("not.exist");
  }
}
