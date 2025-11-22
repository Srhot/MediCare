Feature: Debug Doctor Dashboard
  Debugging the doctor dashboard view

  Scenario: Doctor logs in and views dashboard
    Given I am logged in as a doctor
    When I visit the dashboard
    Then I should see welcome message
