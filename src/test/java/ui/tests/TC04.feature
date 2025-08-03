Feature: Add User

  Background:
    * call read('Login.feature')

  Scenario: Add User in Admin Page
    * def adminPage = call read('classpath:pages/admin.js')
    * def account = read('classpath:data/account.json')

    * adminPage.navigateToPage()
    * adminPage.clickBtnAdd()
    * adminPage.openNewTab()
    * adminPage.switchSaveSystemUserPage()
    * adminPage.addAccount(account.accountDetail)
    * adminPage.switchViewSystemUserPage()
    * adminPage.reloadPage()
    * adminPage.verifyAddAccountSuccessfully(account.accountDetail)
#    match enabled(locators.lblStatusResult) == true
    * screenshot()



