function fn() {
  var env = karate.env || 'staging';
  karate.log('Running tests in environment:', env);

  var browser = karate.properties['browser'] || 'chrome';
  karate.log('Running tests in browser:', browser);

  var isHeadless = karate.properties['headless'] === 'true';
  karate.log('Running tests with headless:', isHeadless);

  var baseUrl = env === 'staging'
    ? 'https://opensource-demo.orangehrmlive.com/'
    : 'https://google.com.vn/';

  var downloadDir = karate.properties['user.dir'] + '\\src\\test\\resources\\downloads';
  var File = Java.type('java.io.File');
  new File(downloadDir).mkdirs(); // Create directory if it doesn't exist

  karate.log('Download path:', downloadDir);
  var chromeDriverPath = karate.properties['user.dir'] + '/src/test/resources/drivers/chromedriver.exe';

  var driverConfig = {};
  if (browser === 'chrome') {
        driverConfig = {
              type: 'chromedriver',
              executable: chromeDriverPath,
              webDriverSession: {
                capabilities: {
                  alwaysMatch: {
                    browserName: 'chrome',
                    'goog:chromeOptions': {
                      args: [
                        '--start-maximized',
                        '--disable-extensions',
                        '--disable-popup-blocking',
                        '--disable-notifications',
                      ],
                      prefs: {
                        'download.default_directory': downloadDir,
                        'download.prompt_for_download': false,
                        'download.directory_upgrade': true
                      }
                    }
                  }
                }
              }
            };
  }

  return {
    baseUrl: baseUrl,
    driverConfig: driverConfig,
    downloadDir: downloadDir
  };
}
