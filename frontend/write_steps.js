const fs = require('fs');
const path = require('path');

const content = `import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";

Given('I am on the homepage', () => {
  cy.visit('/');
});

Then('I should see the main navigation', () => {
  cy.get('aside').should('be.visible');
});

Then('the page title should contain {string}', (title) => {
  cy.title().should('include', title);
});

When('I click on the {string} navigation link', (linkText) => {
  cy.contains('a', linkText).click();
});

Then('I should be on the {string} page', (path) => {
  cy.location('pathname').should('eq', path);
});

Then('I should see the users list', () => {
  cy.contains('h1', 'Users').should('be.visible');
});

Then('I should see the scales overview', () => {
  cy.contains('h1', 'Assessments').should('be.visible');
});

Then('I should see the statistics dashboard', () => {
  cy.contains('h1', 'Statistics').should('be.visible');
});
`;

const dir = path.join(__dirname, 'cypress', 'support', 'step_definitions');
if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
}

fs.writeFileSync(path.join(dir, 'homepage_steps.ts'), content);
console.log('File written successfully');
