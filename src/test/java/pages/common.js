function commonPage()
{
    var commonActions  = {}
        // Actions
     commonActions.clearAndInput = function(locator, value)
      {
        try {
            waitForEnabled(locator).input(Key.CONTROL + "A" + Key.BACK_SPACE)
            input(locator, value)
        } catch (error) {
            console.error(`Error when enter value into ${locator}:`, e);
        }
       }

        commonActions.verifyText = function(locator, expectedText)
        {
             waitFor(locator)
             var actualText = text(locator).trim()
             karate.log('Actual text:', actualText);
             karate.log('Expected text:', expectedText);
             // Perform an exact match (strict comparison)
             if (actualText !== expectedText) {
                throw new Error('Text does not match. Expected: ' + expectedText + ', but got: ' + actualText);
             }
        }

         commonActions.verifyTextContains = function(locator, expectedText)
        {
             waitFor(locator)
             var actualText = text(locator).trim()
             karate.log('Actual text:', actualText);
             karate.log('Expected text:', expectedText);
             // Perform an exact match (strict comparison)
             if (!actualText.includes(expectedText)) {
                throw new Error('Text does not match. Expected: ' + expectedText + ', but got: ' + actualText);
             }
        }

        commonActions.verifyValue = function(locator, expectedValue)
        {
             waitFor(locator)
             var actualValue = value(locator).trim()
             karate.log('Actual value:', actualValue);
             karate.log('Expected value:', expectedValue);
             // Perform an exact match (strict comparison)
             if (actualValue !== expectedValue) {
                throw new Error('Value does not match. Expected: ' + expectedValue + ', but got: ' + actualValue);
             }
        }

    return commonActions
}