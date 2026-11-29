@block @block_ggbcalculator @javascript
Feature: Add the GeoGebra graphing calculator block
  In order to use a graphing calculator in my course
  As a teacher
  I need to add the GeoGebra graphing calculator block to a course

  Background:
    Given the following "users" exist:
      | username | firstname | lastname | email                |
      | teacher1 | Teacher   | 1        | teacher1@example.com |
    And the following "courses" exist:
      | fullname | shortname |
      | Course 1 | C1        |
    And the following "course enrolments" exist:
      | user     | course | role           |
      | teacher1 | C1     | editingteacher |

  Scenario: Teacher adds the block to a course
    Given I log in as "teacher1"
    And I am on "Course 1" course homepage with editing mode on
    When I add the "GeoGebra graphing calculator" block
    Then "GeoGebra graphing calculator" "block" should exist
    And ".block_ggbcalculator_calculator" "css_element" should exist in the "GeoGebra graphing calculator" "block"
    And ".drawer-right .block_ggbcalculator-customdrawer" "css_element" should exist
