Feature: Hospital Management System E2E Tests
  Complete end-to-end testing for hospital management features

  Background:
    Given the backend server is running
    And the database is seeded with test data

  Scenario: Doctor Login and View Patients
    When I visit the homepage
    Then I should see the login form
    When I click the "Doctor" quick login button
    Then I should be redirected to the dashboard
    And I should see "Dr. Michael Chen" in the header
    When I navigate to "/users"
    Then I should see "My Patients"
    And I should see a list of patients

  Scenario: Patient Login and Book Appointment
    When I visit the homepage
    And I click the "Patient" quick login button
    Then I should be redirected to the dashboard
    And I should see "Welcome back" message
    When I navigate to "/appointments"
    Then I should see the appointment form
    When I select a doctor from the dropdown
    And I select a date from the calendar
    And I select an available time slot
    And I enter "Regular checkup" as the reason
    And I submit the appointment form
    Then I should see "Appointment booked successfully"

  Scenario: Admin Login and Create User
    When I visit the homepage
    And I click the "Admin" quick login button
    Then I should be redirected to the dashboard
    When I click the create user button
    And I enter user details:
      | Name  | Test Patient      |
      | Email | test@example.com  |
      | Role  | patient           |
    And I submit the create user form
    Then I should see "User created successfully"

  Scenario: Manual Login with Credentials
    When I visit the homepage
    And I enter "patient@example.com" in the email field
    And I enter "Password123!" in the password field
    And I click the "Sign In" button
    Then I should be redirected to the dashboard

  Scenario: Invalid Login Attempt
    When I visit the homepage
    And I enter "invalid@example.com" in the email field
    And I enter "wrongpassword" in the password field
    And I click the "Sign In" button
    Then I should see an error message

  Scenario: Logout Flow
    Given I am logged in as a patient
    When I click the logout button
    Then I should be redirected to the login page
    And local storage should be cleared
