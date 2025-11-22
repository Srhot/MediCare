Feature: Hospital Management System Core Functionality
  Testing essential user flows

  Scenario: Patient Login and View Dashboard
    When I visit the homepage
    Then I should see the login page with email and password fields
    When I click the Patient quick login button
    Then I should be on the dashboard
    And I should see welcome message

  Scenario: Doctor Login and View Dashboard
    When I visit the homepage
    When I click the Doctor quick login button
    Then I should be on the dashboard
    And I should see doctor name in the interface

  Scenario: Admin Login
    When I visit the homepage
    When I click the Admin quick login button
    Then I should be on the dashboard
