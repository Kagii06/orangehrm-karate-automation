Feature: Upload Photo

  Background:
    * call read('Login.feature')

  Scenario: Upload Photo in Buzz Page

    * def buzzPage = call read('classpath:pages/buzz.js')
    * def post = read('classpath:data/post.json')
    * buzzPage.navigateToMenu()
    * buzzPage.clickBtnSharePhoto()
    * buzzPage.verifyPopupDisplay()
    * buzzPage.verifyContentDefault("What's on your mind?")
    * buzzPage.uploadPhoto(post.postDetail)
    * buzzPage.verifyPostUploadSuccessfully(post.postDetail.content)
    * screenshot()



