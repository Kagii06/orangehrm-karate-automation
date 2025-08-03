Feature: Login

  Scenario: Login Page
    * configure driver = driverConfig
    * def baseUrl = karate.get('baseUrl')
    * def loginPage = call read('classpath:pages/login.js')
    * def credential = read('classpath:data/credential.json')
    * driver baseUrl
    * loginPage.loginToPage(credential.account.username, credential.account.password)