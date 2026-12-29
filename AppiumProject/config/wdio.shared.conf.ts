export const config: WebdriverIO.Config = {
  runner: 'local',
  specs: ['../test/specs/**/*.spec.ts'], // relative to this config file
  // Run one with --suite <name>. Paths are relative to this config file too
  suites: {
    login: ['../test/specs/login.spec.ts'],
    cart: ['../test/specs/cart.spec.ts'],
    checkout: ['../test/specs/checkout.spec.ts'],
  },
  maxInstances: 1,
  capabilities: [],
  logLevel: 'warn',
  waitforTimeout: 15000,
  connectionRetryTimeout: 180000,
  connectionRetryCount: 2,
  // Starts and stops the Appium server for you during the run. Its log goes to logs/wdio-appium.log
  services: [['appium', { logPath: './logs', args: { address: '127.0.0.1', port: 4723 } }]],
  framework: 'mocha',
  mochaOpts: { ui: 'bdd', timeout: 180000 },
  reporters: [
    'spec',
    ['allure', { outputDir: 'allure-results', disableWebdriverStepsReporting: true }],
  ],
  // Attach a screenshot to the report when a hook such as beforeEach fails
  afterHook: async function (_test, _context, { passed }) {
    if (!passed) {
      await browser.takeScreenshot();
    }
  },
};
