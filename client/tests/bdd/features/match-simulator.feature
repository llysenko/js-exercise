Feature: Match simulation

  Scenario: User starts the match simulation
    Given the user is on the match simulator page
    When the user clicks the "Start" button
    Then the simulation should begin

  Scenario: User finishes the match simulation before 90 secs
    Given the match simulation is running less than 90 secs
    When the user finishes the simulation by clicking the "Finish" button before 90 secs have elapsed
    Then the simulation should stop
    And the "Restart" button should be visible

  Scenario: User restarts the simulation after it finishes
    Given the match simulation has finished
    When the user clicks the "Restart" button
    Then the match scores should be reset
    And the simulation should begin

  Scenario: The simulation finishes automatically after 90 seconds
    Given the user starts the match simulation
    When 90 seconds have elapsed
    Then the simulation should stop automatically
    And the "Restart" button should be visible

  Scenario: A team scores 1 goal every 10 seconds during simulation
    Given the match simulation is running
    Then a team score should increment at every 10-second interval
    And the total goals should increase accordingly

  Scenario: First and last goals are scored at the correct times
    Given the user starts the match simulation
    Then the first goal should be scored at the 10th second
    And the last goal should be scored at the 90th second



