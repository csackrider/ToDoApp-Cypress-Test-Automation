export class ViewTodoPage {
  descriptionBody() {
    return cy.get("#todoDescription");
  }

  shouldShowDescription(text) {
    this.descriptionBody().should("have.text", text);
  }
}
