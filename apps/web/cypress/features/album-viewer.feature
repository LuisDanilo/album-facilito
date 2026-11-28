Feature: View Cody's Sticker Album
  As a sticker collector
  I want to view Cody's album
  So I can see which stickers I have and need

  Scenario: Album page loads successfully
    Given I am on the album home page
    When the page loads
    Then I should see the album title "Cody's Sticker Album"
    And I should see a progress bar
    And the progress bar should show 0% completion

  Scenario: User can toggle sticker status from "need" to "have"
    Given I am on the album home page
    When I click on a sticker with status "need"
    Then the sticker status should change to "have"
    And the progress bar should update

  Scenario: User can view sticker details
    Given I am on the album home page
    When I click on a sticker to view details
    Then I should see the sticker name and number
    And I should see the sticker rarity indicator