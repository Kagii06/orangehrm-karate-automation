Feature: Download File

  Background:
    * call read('Login.feature')

  Scenario: Download file candidate in Recruitment Page

    * def recruitmentPage = call read('classpath:pages/recruitment.js')
    * def candidate = read('classpath:data/candidate.json')
    * def downloadDir = karate.get('downloadDir')

    * recruitmentPage.navigateToPage()
    * recruitmentPage.searchCandidate(candidate.candidateDetail.name)
    * recruitmentPage.deleteFile(downloadDir, candidate.candidateDetail.fileCV)
    * recruitmentPage.downloadFile(candidate.candidateDetail.name)
    * recruitmentPage.verifyFileDownloadSuccessfully(downloadDir, candidate.candidateDetail.fileCV)
