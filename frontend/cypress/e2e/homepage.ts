import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor';

// Background steps
Given('I am on the homepage', () => {
  cy.visit('/');
});

// Homepage loads successfully
Then('I should see the main heading', () => {
  cy.get('h1').should('be.visible');
});

Then('I should see the navigation menu', () => {
  cy.get('nav').should('exist');
});

Then('the page should be accessible', () => {
  // Check for WCAG compliance basics
  cy.get('html').should('have.attr', 'lang');
  cy.get('main').should('exist');
});

// Navigation steps
When('I click on the {string} link', (linkText: string) => {
  cy.contains(linkText).click();
});

Then('I should be redirected to the users page', () => {
  cy.url().should('include', '/users');
});

Then('I should see the users table', () => {
  cy.contains('Users').should('be.visible');
});

Then('I should be redirected to the scales page', () => {
  cy.url().should('include', '/scales');
});

Then('I should see the scales list', () => {
  cy.contains('Scales').should('be.visible');
});

Then('I should be redirected to the surveys page', () => {
  cy.url().should('include', '/surveys');
});

Then('I should see the surveys overview', () => {
  cy.contains('Surveys').should('be.visible');
});

Then('I should be redirected to the statistics page', () => {
  cy.url().should('include', '/statistics');
});

Then('I should see statistical data', () => {
  cy.contains('Statistics').should('be.visible');
});

// Responsive testing
When('I resize the viewport to mobile size', () => {
  cy.viewport('iphone-x');
});

Then('the navigation should adapt to mobile layout', () => {
  cy.get('nav').should('exist');
});

Then('all menu items should still be accessible', () => {
  cy.get('nav').within(() => {
    cy.contains('Users').should('exist');
    cy.contains('Scales').should('exist');
    cy.contains('Surveys').should('exist');
  });
});
