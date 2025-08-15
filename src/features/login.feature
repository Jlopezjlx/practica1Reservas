@All @Login
Feature: Demo QA Scenarios

  Scenario Outline: Login using invalid creds
    Given User opens home page
    When User navigates to login page
    And User login using credentials: '<username>' and '<password>'
    Then User verifies that the login is unsuccessful
    Examples:
      | username | password |
      | ss    | Sss435s0# |

  Scenario Outline: Login using valid creds
    Given User opens home page
    When User navigates to login page
    And User login using credentials: '<username>' and '<password>'
    Then User verifies that the login is successful, username is '<username>'

    Examples:
      | username | password |
      | ss    | Sss4350# |
