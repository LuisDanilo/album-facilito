Feature: View Cody's album on home page
  As a sticker collector
  I want to view Cody's album on the home page
  So I can see which stickers I have and need

Scenario: Album page loads successfully
  Given I am on the album home page
  When the page loads
  Then I should see the album title
  And I should see a progress bar
  And the progress bar should show 0% completion

Scenario: User can click on an album to view stickers
  Given I am on the album home page
  When I click on an album card
  Then I should be redirected to the album detail page
  And I should see the album name displayed
  And I should see a grid of stickers