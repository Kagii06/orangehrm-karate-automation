Feature: Update User

  Background:
    * call read('Login.feature')
    * def user = call read('classpath:data/user.json')

  Scenario: Update User in MyInfo Page
    * waitForEnabled("//span[text()='My Info']").click()
    * waitForEnabled("input[name=firstName]").input( Key.CONTROL + 'A' + Key.BACK_SPACE)
    * waitForEnabled("input[name=firstName]").input('Anh')
    * input("input[name=middleName]", Key.CONTROL + 'A' + Key.BACK_SPACE)
    * input('input[name=middleName]', 'Kieu')
    * input("input[name=lastName]", Key.CONTROL + 'A' + Key.BACK_SPACE)
    * input('input[name=lastName]', 'Nguyen')
    * input("//div[label[text()='Employee Id']]/parent::div//input",  Key.CONTROL + 'A' + Key.BACK_SPACE)
    * input("//div[label[text()='Employee Id']]/parent::div//input", '0123')
    * input("//div[label[text()='Other Id']]/parent::div//input", Key.CONTROL + 'A' + Key.BACK_SPACE)
    * input("//div[label[text()='Other Id']]/parent::div//input", '13')
    * input("//div[label[contains(text(),'License Number')]]/parent::div//input", Key.CONTROL + 'A' + Key.BACK_SPACE)
    * input("//div[label[contains(text(),'License Number')]]/parent::div//input", '0001')
    * waitForEnabled("//div[label[text()='License Expiry Date']]/parent::div//input").input(Key.CONTROL + 'A' + Key.BACK_SPACE)
    * input("//div[label[text()='License Expiry Date']]/parent::div//input", '2024-01-01')
    * mouse("//div[label[text()='Nationality']]/parent::div//i").click()
#    * select("//div[label[text()='Nationality']]/parent::div//div[@role='option']", 'Vietnamese')
    * mouse("//div[label[text()='Nationality']]/parent::div//div[@role='option']//span[text()='Algerian']").click()

    * mouse("//div[label[text()='Marital Status']]/parent::div//i").click()
    * mouse("//div[label[text()='Marital Status']]/parent::div//span[text()='Other']").click()
    * waitForEnabled("//div[label[text()='Date of Birth']]/parent::div//input").input(Key.CONTROL + 'A' + Key.BACK_SPACE)
    * input("//div[label[text()='Date of Birth']]/parent::div//input", '2000-01-01')
    * click("//div[label[text()='Female']]/parent::div//span")
    * click("//p[text()=' * Required']/../button")

    * match enabled('div.oxd-loading-spinner') == true
    * waitUntil("//div[contains(@class,'oxd-toast-container')]//p", "_.innerHTML == 'Success'")
    * match value("input[name=firstName]") == "Anh"
    * match value("input[name=middleName]") == "Kieu"
    * match value("input[name=lastName]") == "Nguyen"
    * match value("//div[label[text()='Employee Id']]/parent::div//input") == "0123"
    * match value("//div[label[text()='Other Id']]/parent::div//input") == "13"
    * match value("//div[label[contains(text(),'License Number')]]/parent::div//input") == "0001"
    * match value("//div[label[text()='License Expiry Date']]/parent::div//input") == "2024-01-01"
    * match text("//div[label[text()='Nationality']]/parent::div//div[@tabindex=0]") == "Algerian"
    * match value("//div[label[text()='Date of Birth']]/parent::div//input") == "2000-01-01"
    * def classAttribute = attribute("//div[label[text()='Female']]/parent::div//span", 'class')
    * match classAttribute contains 'oxd-radio-input--active'
    * screenshot()

