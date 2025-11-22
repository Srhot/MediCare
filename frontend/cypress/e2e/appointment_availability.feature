Feature: Doctor Availability and Patient Management
  Testing the professional appointment system and doctor features

  Scenario: Patient views doctor availability and booked slots
    Given I am logged in as a patient
    When I navigate to appointments page
    And I select a doctor
    And I select a future date
    Then I should see available time slots

  Scenario: Doctor views patient list
    Given I am logged in as a doctor
    When I visit the dashboard
    Then I should see "My Patients" section
    And I should see a list of patients
