function loginPage()
{
    var loginActions  = {}

    const locators = {
        txtUsername : "input[name=username]",
        txtPassword : "input[name=password]",
        btnLogin : "//button[@type='submit']"
    }

    loginActions.loginToPage = function(username, password)
    {
        waitForEnabled(locators.txtUsername).input(username)
        waitForEnabled(locators.txtPassword).input(password)
        click(locators.btnLogin)
    }

    return loginActions
}