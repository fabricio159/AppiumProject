import path from 'node:path';
import { config as shared } from './wdio.shared.conf.js';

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
      'appium:app': process.env.IOS_APP_PATH ?? path.resolve('apps/ios/my-demo-app.zip'),
      'appium:wdaLaunchTimeout': 480000,
      'appium:simulatorStartupTimeout': 300000,
      'appium:newCommandTimeout': 240,
    },
  ],
};
