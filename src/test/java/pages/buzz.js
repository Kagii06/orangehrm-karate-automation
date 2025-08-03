function buzzPage()
{
    var commonActions = karate.call('classpath:pages/common.js');
    var buzzActions  = {}

    const locators = {
        menuBuzz : "//span[text()='Buzz']",
        btnSharePhoto : "//button[text()=' Share Photos']",
        lblPopup : "//div[@class='orangehrm-modal-header']/p",
        taPopup : "//div[@role='document']//textarea",
        inputPhoto : "//p[normalize-space()='Add Photos']",
        inputFile: "input[type=file]",
        btnShare:"//button[text()=' Share ']",
        icLoading : "div.oxd-loading-spinner",
        lblContentPost : "//p[contains(@class,'post-body-text')]"
    }

    buzzActions.navigateToMenu = function()
    {
        waitForEnabled(locators.menuBuzz).click()
    }

    buzzActions.clickBtnSharePhoto = function()
    {
        waitForEnabled(locators.btnSharePhoto).click()
    }

    buzzActions.verifyPopupDisplay = function()
    {
        waitUntil(locators.lblPopup, "_.innerHTML == 'Share Photos'")
    }

    buzzActions.verifyContentDefault = function(defaultText)
    {
      var classAttribute = attribute(locators.taPopup, 'placeholder');
        if (!classAttribute == defaultText) {
            throw new Error("Text default is not match");
        }
    }

    buzzActions.uploadPhoto = function(post)
    {
        waitForEnabled(locators.taPopup).input(post.content)
        waitForEnabled(locators.inputPhoto)
        var image = karate.properties['user.dir'] + post.image
        karate.log("image path: ", image)
        driver.inputFile(locators.inputFile, image)
        waitForEnabled(locators.btnShare).click()
        waitForEnabled(locators.icLoading);
        delay(5000)
    }

    buzzActions.verifyPostUploadSuccessfully = function(content)
    {
       commonActions.verifyText(locators.lblContentPost, content)
    }

    return buzzActions
}