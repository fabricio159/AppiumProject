export const config: WebdriverIO.Config = {
  runner: 'local',
  specs: ['../test/specs/**/*.spec.ts'], // relative to this config file
  maxInstances: 1,
  capabilities: [],
  logLevel: 'warn',
  waitforTimeout: 15000,
  connectionRetryTimeout: 180000,
  connectionRetryCount: 2,
  // Starts and stops the Appium server for you during the run
  services: [['appium', { args: { address: '127.0.0.1', port: 4723 } }]],
  framework: 'mocha',
  mochaOpts: { ui: 'bdd', timeout: 180000 },
  reporters: [
    'spec',
    ['allure', { outputDir: 'allure-results', disableWebdriverStepsReporting: true }],
  ],
  // Attach a screenshot to the report when a test fails
  afterTest: async function (_test, _context, { passed }) {
    if (!passed) {
      await browser.takeScreenshot();
    }
  },
};
