# ToDo App - example test automation project

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

This is an example project that demonstrates usage of [Cypress](https://www.cypress.io/) test automation. The app uses a json server to create, read, update and delete todos. The Cypress test suite is built around testing the basic functionality of the app.

The test framework uses Cypress end-to-end tests in `cypress/e2e/todo.cy.js`.

## Available Scripts
You will need to start the json server which is configured to run on port 3004.  
Then the app can be started which uses the json server.

In the project directory, you can run:

# Install
### `npm ci`

# Start the app
### `npm run start`

# Run the tests (auto-start servers)
### `npm run test`

`npm run test` will start json-server and the React app automatically, then execute Cypress.

Tip: if you already have the app running in another terminal, use `npm run cypress:run:dev`.

