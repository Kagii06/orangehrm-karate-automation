Feature: Search Username

  Background:
    * call read('Login.feature')

  Scenario: Search Username in Admin Page
    * def adminPage = call read('classpath:pages/admin.js')
    * adminPage.navigateToPage()
    * adminPage.searchUser("Admin")
    * adminPage.verifyUserFound("Admin")

