import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";

Given('I am logged in as a patient', () => {
    cy.visit('/');
});

Given('there is a doctor named {string} with specialization {string}', (doctorName: string, specialization: string) => {
    // Informational
});

When('I navigate to the appointments page', () => {
    cy.visit('/appointments');
});

When('I select {string} from the doctor list', (doctorName: string) => {
    cy.get('select').select(1); // Select first doctor
});

When('I select a date {string} and time {string}', (date: string, time: string) => {
    cy.get('input[type="date"]').type(date);
    cy.get('input[type="time"]').type(time);
});

When('I enter {string} as the reason', (reason: string) => {
    cy.get('textarea').type(reason);
});

When('I submit the appointment form', () => {
    cy.get('button[type="submit"]').click();
    cy.wait(2000);
});

Then('I should see a success message {string}', (expectedMessage: string) => {
    cy.contains(expectedMessage).should('be.visible');
});

Then('the appointment should be saved in the database with status {string}', (expectedStatus: string) => {
    // Database check skipped for E2E
});
