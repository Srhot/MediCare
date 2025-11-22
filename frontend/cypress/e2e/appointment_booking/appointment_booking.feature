Feature: Appointment Booking
  As a patient
  I want to book an appointment with a doctor
  So that I can receive medical care

  Scenario: Successfully booking an appointment
    Given I am logged in as a patient
    And there is a doctor named "Dr. House" with specialization "Diagnostician"
    When I navigate to the appointments page
    And I select "Dr. House" from the doctor list
    And I select a date "2025-12-01" and time "10:00"
    And I enter "Severe leg pain" as the reason
    And I submit the appointment form
    Then I should see a success message "Appointment booked successfully!"
    And the appointment should be saved in the database with status "pending"
