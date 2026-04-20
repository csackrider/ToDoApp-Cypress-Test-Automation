export class HomePage {
  visit() {
    cy.visit("/");
  }

  shouldShowListHeader() {
    cy.get("h2").should("have.text", "List of ToDos");
  }

  goToAddTodo() {
    cy.get("#add").click();
    cy.get("h2").should("have.text", "Add ToDo");
  }

  todoTitleCell(todoId) {
    return cy.get(`#todotitle_${todoId}`);
  }

  clickDeleteById(todoId) {
    cy.get(`#delete_${todoId}`).click();
  }

  clickEditById(todoId) {
    cy.get(`#edit_${todoId}`).click();
  }

  clickViewById(todoId) {
    cy.get(`#view_${todoId}`).click();
  }
}
