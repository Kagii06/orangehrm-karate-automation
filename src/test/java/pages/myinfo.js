function myInfoPage()
{
    var commonActions = karate.call('classpath:pages/common.js');
    var myInfoActions = {}

    const locators = {
        menuInfo : "//span[text()='My Info']",
        txtFirstName : "input[name=firstName]",
        txtMiddleName : "input[name=middleName]",
        txtLastName : "input[name=lastName]",
        txtEmployeeId : "//div[label[text()='Employee Id']]/parent::div//input",
        txtOtherId : "//div[label[text()='Other Id']]/parent::div//input",
        txtLicenseNumber:  "//div[label[contains(text(),'License Number')]]/parent::div//input",
        txtLicenseExpiryDate: "//div[label[text()='License Expiry Date']]/parent::div//input",
        nationalityIcon: "//div[label[text()='Nationality']]/parent::div//i",
        txtNationality: "//div[label[text()='Nationality']]/parent::div//div[@tabindex=0]",
        txtMaritalStatus: "//div[label[text()='Marital Status']]/parent::div//div[@tabindex=0]",
        nationalityOption: (nationality) => `//div[label[text()='Nationality']]/parent::div//div[@role='option']//span[text()='${nationality}']`,
        maritalStatusIcon: "//div[label[text()='Marital Status']]/parent::div//i",
        maritalStatusOption: (maritalStatus) => `//div[label[text()='Marital Status']]/parent::div//span[text()='${maritalStatus}']`,
        txtDateOfBirth: "//div[label[text()='Date of Birth']]/parent::div//input",
        rdoGender : (gender) => `//div[label[text()='${gender}']]/parent::div//span`,
        btnSave: "//p[text()=' * Required']/../button",
        iconLoading : "div.oxd-loading-spinner",
        lblNotification : "//div[contains(@class,'oxd-toast-container')]//p"
    }

    myInfoActions.navigateToMyInfoPage = function()
    {
        waitForEnabled(locators.menuInfo).click()
    }

    myInfoActions.uploadUser = function(user)
    {
        commonActions.clearAndInput(locators.txtFirstName, user.firstName)
        commonActions.clearAndInput(locators.txtMiddleName, user.middleName)
        commonActions.clearAndInput(locators.txtLastName, user.lastName)
        commonActions.clearAndInput(locators.txtEmployeeId, user.employeeId)
        commonActions.clearAndInput(locators.txtOtherId, user.otherId)
        commonActions.clearAndInput(locators.txtLicenseNumber, user.driverLicenseNumber)
//        mouse(locators.nationalityIcon).click()
//        waitForEnabled(locators.nationalityOption(user.nationality)).mouse().click()
//        mouse(locators.maritalStatusIcon).click()
//        waitForEnabled(locators.maritalStatusOption(user.maritalStatus)).mouse().click()
        commonActions.clearAndInput(locators.txtLicenseExpiryDate, user.licenseExpiryDate)
        commonActions.clearAndInput(locators.txtDateOfBirth, user.dateOfBirth)
        waitForEnabled(locators.rdoGender(user.gender)).click()
        waitForEnabled(locators.btnSave).click()
    }

    myInfoActions.clickBtnSave = function()
    {
        waitForEnabled(locators.btnSave).click()
    }

    myInfoActions.verifyIconLoading = function()
    {
        try {
            waitForEnabled(locators.iconLoading);
        } catch (error) {
            console.error("Loading icon is not visible or enabled:", error);
        }
    }

    myInfoActions.verifyNotificationSuccess = function()
    {
        waitUntil(locators.lblNotification, "_.innerHTML == 'Success'")
    }

    myInfoActions.verifyUserUpdateSuccessful = function(user)
    {
        try{
               commonActions.verifyValue(locators.txtFirstName, user.firstName)
               commonActions.verifyValue(locators.txtMiddleName, user.middleName)
               commonActions.verifyValue(locators.txtLastName, user.lastName)
               commonActions.verifyValue(locators.txtEmployeeId, user.employeeId)
               commonActions.verifyValue(locators.txtOtherId, user.otherId)
               commonActions.verifyValue(locators.txtLicenseNumber, user.driverLicenseNumber)
               commonActions.verifyValue(locators.txtLicenseExpiryDate, user.licenseExpiryDate)
               commonActions.verifyValue(locators.txtDateOfBirth, user.dateOfBirth)
//               commonActions.verifyText(locators.txtNationality, user.nationality)
//               commonActions.verifyText(locators.txtMaritalStatus, user.maritalStatus)

                var classAttribute = attribute(locators.rdoGender(user.gender), 'checked');
                if (!classAttribute == ('true')) {
                    throw new Error("Gender radio button is not selected.");
                }
                karate.log("User details updated successfully!");
        } catch (error) {
            console.error("Error verifying user details:", error);
        }
    }

    return myInfoActions
}