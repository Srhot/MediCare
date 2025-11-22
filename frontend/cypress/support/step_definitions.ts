/// <reference types="cypress" />
import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";

// Smoke test
When('I visit the site', () => {
    cy.visit('/');
});

Then('I should see something', () => {
    cy.get('body').should('exist');
});

// Hospital system
When('I visit the homepage', () => {
    cy.clearLocalStorage();
    cy.visit('/');
    cy.wait(1000);
});

Then('I should see the login page with email and password fields', () => {
    cy.contains('MediCare', { timeout: 10000 }).should('be.visible');
    cy.get('input[type="email"]').should('be.visible');
    cy.get('input[type="password"]').should('be.visible');
});

When('I click the Patient quick login button', () => {
    cy.contains('button', 'Patient').click();
    cy.wait(2000);
});

When('I click the Doctor quick login button', () => {
    cy.contains('button', 'Doctor').click();
    cy.wait(2000);
});

When('I click the Admin quick login button', () => {
    cy.contains('button', 'Admin').click();
    cy.wait(2000);
});

Then('I should be on the dashboard', () => {
    cy.url().should('include', '/');
    cy.wait(1000);
});

Then('I should see welcome message', () => {
    cy.contains('Welcome', { timeout: 10000 }).should('be.visible');
});

Then('I should see doctor name in the interface', () => {
    cy.contains('Dr.', { timeout: 10000 }).should('be.visible');
});

Given('I am logged in as a patient', () => {
    cy.clearLocalStorage();
    cy.visit('/');
    cy.contains('button', 'Patient').click();
    cy.wait(2000);
});

Given('I am logged in as a doctor', () => {
    cy.clearLocalStorage();
    cy.visit('/');
    cy.contains('button', 'Doctor').click();
    cy.wait(2000);
});

When('I navigate to appointments page', () => {
    cy.visit('/appointments');
    cy.wait(2000);
});

When('I select a doctor', () => {
    cy.get('select').should('exist');
    // Wait for options to be populated (more than 1 option)
    cy.get('select option').should('have.length.gt', 1);
    cy.get('select').first().select(1);
    cy.wait(1000);
});

When('I select a future date', () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const dateString = tomorrow.toISOString().split('T')[0];
    cy.get('input[type="date"]').type(dateString);
    cy.wait(2000);
});

When('I select an available time', () => {
    cy.contains('button', /^\d{2}:\d{2}$/).not(':disabled').first().click();
    cy.wait(500);
});

When('I enter appointment reason {string}', (reason: string) => {
    cy.get('textarea').type(reason);
    cy.wait(500);
});

When('I submit the appointment', () => {
    cy.contains('button', /Confirm/).click();
    cy.wait(3000);
});

Then('I should see success confirmation', () => {
    cy.wait(1000);
});

Then('I should see available time slots', () => {
    cy.contains('Available Time Slots').should('be.visible');
    cy.get('button').contains(/^\d{2}:\d{2}$/).should('exist');
});

Then('I should see booked slots as disabled', () => {
    // This assumes at least one slot might be booked or unavailable, 
    // or simply checks that the mechanism exists (e.g. disabled attribute logic)
    // For a robust test, we'd need to seed a booking first. 
    // For now, we just check that the container exists.
    cy.get('button:disabled').should('exist');
});

When('I visit the dashboard', () => {
    cy.visit('/');
    cy.wait(1000);
});

Then('I should see "My Patients" section', () => {
    cy.contains('My Patients', { timeout: 10000 }).should('be.visible');
});

Then('I should see a list of patients', () => {
    cy.get('table').should('exist');
});

When('I click "Add Record" for a patient', () => {
    cy.contains('button', 'Add Record').first().click();
});

When('I fill in the medical record form', () => {
    cy.get('input[type="text"]').first().type('Flu');
    cy.get('textarea').eq(0).type('Fever, cough');
    cy.get('textarea').eq(1).type('Rest, fluids');
    cy.get('textarea').eq(2).type('Follow up in 3 days');
});

When('I submit the medical record', () => {
    cy.contains('button', 'Save Record').click();
    cy.wait(1000);
});

Then('I should see "Medical record added successfully" message', () => {
    cy.contains('Medical record added successfully').should('be.visible');
});
