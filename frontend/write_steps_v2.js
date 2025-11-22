const fs = require('fs');
const path = require('path');

console.log('Current directory:', __dirname);

const cypressDir = path.join(__dirname, 'cypress');
if (!fs.existsSync(cypressDir)) {
    console.log('Creating cypress dir');
    fs.mkdirSync(cypressDir);
}

const supportDir = path.join(cypressDir, 'support');
if (!fs.existsSync(supportDir)) {
    console.log('Creating support dir');
    fs.mkdirSync(supportDir);
}

const stepsDir = path.join(supportDir, 'step_definitions');
if (!fs.existsSync(stepsDir)) {
    console.log('Creating step_definitions dir');
    fs.mkdirSync(stepsDir);
}

console.log('Target directory:', stepsDir);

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

try {
    fs.writeFileSync(path.join(stepsDir, 'homepage_steps.ts'), content);
    console.log('File written successfully');
} catch (err) {
    console.error('Error writing file:', err);
}
