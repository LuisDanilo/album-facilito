Feature: Album Management API
  In order to manage Cody's sticker albums
  As a user of the API
  I want to be able to create, view, and update albums

  Scenario: View all albums
    Given I have authenticated as a user
    When I send a GET request to "/api/albums"
    Then the response status should be 200
    And the response should contain album details
    And the response should be an array

  Scenario: View album details with stickers
    Given I have authenticated as a user
    When I send a GET request to "/api/albums/{albumId}"
    Then the response status should be 200
    And the response should contain album details
    And the response should contain an album ID
    And the response should contain stickers

  Scenario: Create a new album
    Given I have authenticated as a user
    When I send a POST request to "/api/albums" with:
      | name        | description | totalStickers |
      | "Album Cody" | "Album oficial" | 200         |
    Then the response status should be 201
    And the response should contain album details
    And the album should have an ID