import path from 'node:path';
import { config as shared } from './wdio.shared.conf.js';

export const config: WebdriverIO.Config = {
  ...shared,
  capabilities: [
    {
      platformName: 'Android',
      'appium:automationName': 'UiAutomator2',
      'appium:deviceName': process.env.ANDROID_DEVICE_NAME ?? 'Android Emulator',
      'appium:app': process.env.ANDROID_APP_PATH ?? path.resolve('apps/android/my-demo-app.apk'),
      'appium:autoGrantPermissions': true,
      'appium:disableWindowAnimation': false,
      'appium:newCommandTimeout': 240,
    },
  ],
};
