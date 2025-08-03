function adminPage()
{
    var commonActions = karate.call('classpath:pages/common.js');
    var adminActions = {}
    var randomUsername = 'Gii' + Date.now();

    const locators = {
        menuAdmin : "//span[text()='Admin']",
        txtUsername : "//div[label[text()='Username']]/parent::div//input",
        btnSearch : "button[type='submit']",
        lblUsername : "//div[@role='cell'][2]",
        btnAdd : "//button[text()= ' Add ']",
        icUserRole : "//label[text()='User Role']/../..//i",
        optionUserRole : (username) => `//label[text()='User Role']/../..//span[text()='${username}']`,
        icStatus : "//label[text()='Status']/../..//i",
        optionStatus : (status) => `//label[text()='Status']/../..//span[text()='${status}']`,
        txtUser : "//label[text()='Username']/../..//input",
        txtEmployeeName : "//label[text()='Employee Name']/../..//input",
        optionEmployeeName : (employeeName) => `//div[@role='listbox']//span[contains(text(),'${employeeName}')]`,
        txtPassword : "//label[text()='Password']/../..//input",
        txtConfirmPassword : "//label[text()='Confirm Password']/../..//input",
        btnSave : "//button[@type='submit']",
        lblUsernameResult : "//div[@class='oxd-table-card']//div[text()='"+ randomUsername + "']",
        lblEmployeeNameResult : "//div[@class='oxd-table-card']//div[text()='"+ randomUsername + "']/../..//div[contains(text(),'Ranga')]",
        lblUserRoleResult : "//div[@class='oxd-table-card']//div[text()='"+ randomUsername + "']/../..//div[text()='Admin']",
        lblStatusResult : "//div[@class='oxd-table-card']//div[text()='"+ randomUsername + "']/../..//div[text()='Enabled']",
        iconLoading: "div.oxd-loading-spinner"
    }

    adminActions.navigateToPage = function()
    {
        waitForEnabled(locators.menuAdmin).click()
    }

    adminActions.clickBtnAdd = function()
    {
        waitForEnabled(locators.btnAdd).click()
    }

    adminActions.addAccount = function(account)
    {
         waitForEnabled(locators.icUserRole).mouse().click()
         waitForEnabled(locators.optionUserRole(account.userRole)).mouse().click()
         waitForEnabled(locators.icStatus).mouse().click()
         mouse(locators.optionStatus(account.status)).click()
         waitForEnabled(locators.txtEmployeeName).input(account.employeeName)
         waitForEnabled(locators.optionEmployeeName(account.employeeName)).mouse().click()
         waitForEnabled(locators.txtUser).input(randomUsername);
         waitForEnabled(locators.txtPassword).input(account.password)
         waitForEnabled(locators.txtConfirmPassword).input(account.confirmPassword)
         waitForEnabled(locators.btnSave).click()
         waitForEnabled(locators.iconLoading)
         delay(5000)
         screenshot()
    }

    adminActions.verifyAddAccountSuccessfully = function(account)
    {
        commonActions.verifyText(locators.lblUsernameResult, randomUsername)
        commonActions.verifyTextContains(locators.lblEmployeeNameResult, account.employeeName)
        commonActions.verifyText(locators.lblUserRoleResult, account.userRole)
        commonActions.verifyText(locators.lblStatusResult, account.status)
    }

    adminActions.openNewTab = function()
    {
        script("window.open('https://opensource-demo.orangehrmlive.com/web/index.php/admin/viewSystemUsers'),'_blank'")
    }

    adminActions.switchSaveSystemUserPage = function()
    {
        switchPage('saveSystemUser')
    }

    adminActions.switchViewSystemUserPage = function()
    {
        switchPage('viewSystemUsers')
    }

    adminActions.reloadPage = function()
    {
        reload()
    }

    adminActions.searchUser = function(username)
    {
        waitForEnabled(locators.txtUsername).input(username)
        waitForEnabled(locators.btnSearch).click()
        waitUntil("document.readyState === 'complete'")
    }

    adminActions.verifyUserFound = function(username)
    {
         commonActions.verifyText(locators.lblUsername, username)
    }

    return adminActions
}