Feature: Update User

  Background:
    * call read('Login.feature')
  Scenario: Update User in MyInfo Page
    * def infoPage = call read('classpath:pages/myinfo.js')
    * def user = read('classpath:data/user.json')

    * infoPage.navigateToMyInfoPage()
    * infoPage.uploadUser(user.personalDetails)
    * infoPage.clickBtnSave()
    * infoPage.verifyIconLoading()
    * infoPage.verifyNotificationSuccess()
    * infoPage.verifyUserUpdateSuccessful(user.personalDetails)
    * screenshot()


