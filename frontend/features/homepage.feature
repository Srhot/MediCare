Feature: Scale Platform Homepage Navigation
  As a user of the Scale Platform
  I want to navigate the homepage and access different sections
  So that I can use the platform effectively

  Background:
    Given I am on the homepage

  Scenario: Homepage loads successfully
    Then I should see the main navigation
    And the page title should contain "Scale Development Platform"

  Scenario: Navigate to Users page
    When I click on the "Users" navigation link
    Then I should be on the "/users" page
    And I should see the users list

  Scenario: Navigate to Scales page
    When I click on the "Scales" navigation link
    Then I should be on the "/scales" page
    And I should see the scales overview

  Scenario: Navigate to Surveys page
    When I click on the "Surveys" navigation link
    Then I should be on the "/surveys" page
    And I should see the surveys section

  Scenario: Navigate to Statistics page
    When I click on the "Statistics" navigation link
    Then I should be on the "/statistics" page
    And I should see the statistics dashboard
