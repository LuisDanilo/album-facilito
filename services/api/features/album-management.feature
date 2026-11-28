Feature: Album Management API
  In order to manage Cody's sticker albums
  As a user of the API
  I want to be able to create, view, and update albums

  Scenario: Create a new album
    Given I have authenticated as a user
    When I send a POST request to "/api/albums" with:
      | name        | description | totalStickers |
      | "Album 1"   | "First album" | 10            |
    Then the response status should be 201
    And the response should contain album details
    And the album should have an ID

  Scenario: Get all albums
    Given I have authenticated as a user
    When I send a GET request to "/api/albums"
    Then the response status should be 200
    And the response should be an array
    And the array should contain the album I created

  Scenario: Get album by ID
    Given I have authenticated as a user
    And an album exists with ID "<albumId>"
    When I send a GET request to "/api/albums/<albumId>"
    Then the response status should be 200
    And the response should contain the album details