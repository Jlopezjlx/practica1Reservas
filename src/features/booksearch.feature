@All @BookSearch
Feature: Demo QA Scenarios

  Scenario Outline: Search for book valid
    Given User opens home page
    When User navigates to login page
    And User login using credentials: '<username>' and '<password>'
    Then User verifies that the login is successful, username is '<username>'
    And User type book key word: '<keyword>'
    And User validates book is present: '<bookName>'

    Examples:
      | username | password | keyword | bookName         |
      | ss       | Sss4350# | Git     | Git Pocket Guide |

  Scenario Outline: Search for book invalid
    Given User opens home page
    When User navigates to login page
    And User login using credentials: '<username>' and '<password>'
    Then User verifies that the login is successful, username is '<username>'
    And User type book key word: '<keyword>'
    And User validates book is not present: '<bookName>'

    Examples:
      | username | password | keyword | bookName         |
      | ss       | Sss4350# | Git3     | Git Pocket Guide |

