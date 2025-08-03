function recruitmentPage()
{
    var recruitmentActions  = {}

    const locators = {
        menuRecruitment : "//span[text()='Recruitment']",
        txtCandidateName : "//label[text()='Candidate Name']/../..//input",
        optionCandidateName: (name) => `//div[@role='listbox']//span[contains(text(),'${name}')]`,
        btnSearch : "//button[text()=' Search ']",
        icDownload: (name) => `//div[contains(text(),'${name}')]/../..//i[contains(@class,'bi-download')]`
    }

    recruitmentActions.navigateToPage = function()
    {
        waitForEnabled(locators.menuRecruitment).click()
    }

    recruitmentActions.searchCandidate = function(candidateName)
    {
        waitForEnabled(locators.txtCandidateName).input(candidateName)
        waitForEnabled(locators.optionCandidateName(candidateName)).mouse().click()
        click(locators.btnSearch)
    }

    recruitmentActions.downloadFile = function(candidateName)
    {
         waitFor(locators.icDownload(candidateName)).click()
         delay(5000)
    }

    const isFileExisted = function(path, fileName) {
        var File = Java.type('java.io.File');
        var file = new File(path + '\\' + fileName);

        if (file.exists()) {
          var FileInputStream = Java.type('java.io.FileInputStream');
          var fis = new FileInputStream(file);
          var stats = fis.available();  // Returns the number of bytes available
          fis.close();

          if (stats > 0) {
            return true;  // File is downloaded and not empty
          } else {
            throw new Error('File ' + fileName + ' is empty.');
          }
        } else {
          throw new Error('File ' + fileName + ' does not exist in the download directory.');
        }
      }

      const deleteFileIfExists = function(path, fileName) {
          var File = Java.type('java.io.File');
          var file = new File(path + '\\' + fileName);

          if (file.exists()) {
              var deleted = file.delete();
              if (deleted) {
                  print('File ' + fileName + ' deleted successfully.');
              } else {
                  throw new Error('Failed to delete file ' + fileName);
              }
          } else {
              print('File ' + fileName + ' does not exist. Nothing to delete.');
          }
      }

    recruitmentActions.deleteFile = function(path, file)
    {
        deleteFileIfExists(path, file)
    }

    recruitmentActions.verifyFileDownloadSuccessfully = function(path, file)
    {
        isFileExisted(path, file)
    }

    return recruitmentActions
}