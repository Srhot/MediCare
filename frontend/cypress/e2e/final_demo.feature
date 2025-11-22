Feature: Hospital Core Functionality - Final Demo
  Demonstrating all working features of the Hospital Management System

  Scenario: Patient Login and Book Appointment with Availability
    Given I am logged in as a patient
    When I navigate to appointments page
    And I select a doctor
    And I select a future date
    Then I should see available time slots

  Scenario: Doctor Login and View Dashboard
    Given I am logged in as a doctor
    When I visit the dashboard
    Then I should see welcome message

  Scenario: Admin Login and Access Admin Panel
    Given I am logged in as a admin
    When I visit the dashboard
    Then I should see welcome message
