import path from 'node:path';
import { config as shared } from './wdio.shared.conf.js';

// Path to a WebDriverAgent that is already compiled. Without it, Appium builds one with Xcode
const wdaPath = process.env.IOS_WDA_PATH;

export const config: WebdriverIO.Config = {
  ...shared,
  // Starting WebDriverAgent on a CI Mac takes several minutes. This must be longer than
  // wdaLaunchTimeout, or WebdriverIO gives up while Appium is still starting it
  connectionRetryTimeout: 600000,
  capabilities: [
    {
      platformName: 'iOS',
      'appium:automationName': 'XCUITest',
      'appium:deviceName': process.env.IOS_DEVICE_NAME ?? 'iPhone 16',
      'appium:platformVersion': process.env.IOS_PLATFORM_VERSION,
      // When set, Appium uses this exact simulator and ignores deviceName
      'appium:udid': process.env.IOS_UDID,
      // CI boots the simulator without a window. Without this, Appium would restart it to show one
      'appium:isHeadless': Boolean(process.env.CI),
      'appium:app': process.env.IOS_APP_PATH ?? path.resolve('apps/ios/my-demo-app.zip'),
      ...(wdaPath && {
        'appium:usePreinstalledWDA': true,
        'appium:prebuiltWDAPath': wdaPath,
      }),
      'appium:wdaLaunchTimeout': 480000,
      'appium:simulatorStartupTimeout': 300000,
      'appium:newCommandTimeout': 240,
    },
  ],
  // Attach a screenshot to the report when a test fails. iOS runs only in CI, so without it
  // there is no way to see what was on the screen
  afterTest: async function (_test, _context, { passed }) {
    if (!passed) {
      await browser.takeScreenshot();
    }
  },
};
