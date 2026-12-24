# Mobile Test Automation: Appium + WebdriverIO

Automated tests for a React Native mobile app on **Android** and **iOS**, written in **TypeScript** with **Appium**, **WebdriverIO** and the **Page Object Model**, and run in **GitHub Actions**.

## What's tested

Application under test: [Sauce Labs My Demo App (React Native) v1.3.0](https://github.com/saucelabs/my-demo-app-rn/releases/tag/v1.3.0), an e-commerce demo app.

| Spec     | Scenarios                                                                        |
| -------- | -------------------------------------------------------------------------------- |
| Login    | Valid login; locked-out user; missing username; missing password; wrong password |
| Cart     | Add a product with the correct total; several units; remove an item              |
| Checkout | Full purchase (address, payment, review, complete); required address fields      |

The most important test in each spec is tagged `@smoke`.

## Tech stack

Appium 4 (UiAutomator2 for Android, XCUITest for iOS) · WebdriverIO 10 · TypeScript · Mocha · Allure · GitHub Actions · ESLint · Prettier

## Project structure

```
config/
  wdio.shared.conf.ts    # common settings: Mocha, timeouts, reporters, Appium service
  wdio.android.conf.ts   # Android capabilities (emulator + .apk)
  wdio.ios.conf.ts       # iOS capabilities (simulator + .zip)
test/
  screens/               # Page Objects, one per screen; navigation.ts handles platform differences
  specs/                 # login, cart and checkout tests
  helpers/               # locators, app reset, keyboard and scroll helpers
  data/                  # users, address and test card
apps/                    # app builds (downloaded, not committed)
.github/workflows/       # at the git root: android-tests.yml and ios-tests.yml
```

## Design decisions

- **One test suite for both platforms.** Elements are located by accessibility ID, which the app sets the same way on Android and iOS. Platform-specific code lives only in `navigation.ts`, because Android uses a drawer menu and iOS a bottom tab bar.
- **Independent tests.** `resetApp()` clears the app's stored cart and login before every test, so tests can run in any order.
- **Mobile helpers.** Scrolling to off-screen elements and hiding the keyboard are handled in one place, keeping screens and specs readable.
- **iOS in CI.** iOS simulators only run on macOS, so iOS tests run on a GitHub Actions macOS runner.

## Run locally (Android, Windows/macOS/Linux)

Prerequisites: Node.js 24 LTS, Java JDK 17, Android Studio with an emulator (API 33), and `ANDROID_HOME` set.

```bash
npm install
npx appium driver install uiautomator2
```

Download the `.apk` from the [v1.3.0 release](https://github.com/saucelabs/my-demo-app-rn/releases/tag/v1.3.0) and save it as `apps/android/my-demo-app.apk`. Start the emulator, then:

```bash
npm run test:android          # all tests
npm run test:android:smoke    # smoke tests only
npm run report                # open the Allure report
```

## CI

Android and iOS have separate GitHub Actions workflows. Both run on every pull request and every push to `main`, and can be started by hand from the **Actions** tab.

| Workflow            | Runs on                           | What it runs                                                           |
| ------------------- | --------------------------------- | ---------------------------------------------------------------------- |
| `android-tests.yml` | Ubuntu, Android emulator with KVM | One parallel job per suite: `test:android:login`, `:cart`, `:checkout` |
| `ios-tests.yml`     | macOS, iPhone simulator           | All tests in one job: `test:ios`                                       |

- **Emulator snapshot.** The Android workflow caches a booted emulator, so later runs skip most of the boot.
- **Artifacts.** Every run uploads the Allure results and the Appium log, even when tests fail.
- **New spec files.** Add them to a suite in `config/wdio.shared.conf.ts`, or the Android workflow won't run them. A new suite also needs an npm script and an entry in the workflow's `matrix`.
