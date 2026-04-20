import { HomePage } from "../pages/HomePage";
import { AddTodoPage } from "../pages/AddTodoPage";
import { EditTodoPage } from "../pages/EditTodoPage";
import { ViewTodoPage } from "../pages/ViewTodoPage";

const homePage = new HomePage();
const addTodoPage = new AddTodoPage();
const editTodoPage = new EditTodoPage();
const viewTodoPage = new ViewTodoPage();

describe("ToDo app", () => {
  beforeEach(() => {
    cy.task("reseedDb");
    homePage.visit();
  });

  it("verify adding a todo", () => {
    homePage.goToAddTodo();
    addTodoPage.createTodo("AutomatedTest", "Some text here").then((todoId) => {
      homePage.shouldShowListHeader();
      homePage.todoTitleCell(todoId).should("have.text", "AutomatedTest");
    });
  });

  it("verify add todo required fields", () => {
    homePage.goToAddTodo();
    addTodoPage.clickSubmit();
    addTodoPage.shouldTitleBeInvalid();
    addTodoPage.titleInput().type("test");
    addTodoPage.shouldTitleBeValid();
  });

  it("verify deleting a todo", () => {
    homePage.goToAddTodo();
    addTodoPage.createTodo("TodoToDelete", "Some text here").then((todoId) => {
      homePage.todoTitleCell(todoId).should("be.visible");
      homePage.clickDeleteById(todoId);
      homePage.todoTitleCell(todoId).should("not.exist");
    });
  });

  it("verify editing a todo", () => {
    homePage.goToAddTodo();
    addTodoPage.createTodo("TodoToEdit", "Some text here").then((todoId) => {
      homePage.clickEditById(todoId);
      editTodoPage.shouldShowHeader();
      editTodoPage.fillForm("TodoToEdit", "updated text for a test");
      editTodoPage.clickSubmit();
      homePage.clickViewById(todoId);
      viewTodoPage.shouldShowDescription("updated text for a test");
    });
  });

  it("verify edit todo required fields", () => {
    homePage.goToAddTodo();
    addTodoPage.createTodo("EditTodoRequiredFields", "Some text here").then((todoId) => {
      homePage.clickEditById(todoId);
      editTodoPage.shouldShowHeader();
      editTodoPage.clearForm();
      editTodoPage.clickSubmit();
      editTodoPage.shouldTitleBeInvalid();
      editTodoPage.titleInput().type("test");
      editTodoPage.shouldTitleBeValid();
    });
  });
});
