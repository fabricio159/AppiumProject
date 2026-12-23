# Appium framework rules

Mobile tests for the Sauce Labs My Demo App (React Native, v1.3.0) on Android and iOS.
Stack: WebdriverIO, Appium, TypeScript, Mocha, Allure. Pattern: Page Object Model.

The code is in the nested `AppiumProject/` folder. Paths below are relative to it, and commands run from it.

## Rule 1: do not change the core without permission

Change core code only when I explicitly ask for it.

**Free to edit when I ask for test cases (TCs):**

- Spec files in `test/specs/`, new or existing
- New entries in `test/data/` (do not change existing values, other tests use them)

**Core, ask first:** everything else, including new files. In particular:

- `test/screens/`: a new screen class, method or locator also counts as a core change
- `test/helpers/`
- `config/`, `package.json`, `tsconfig.json`, ESLint and Prettier settings
- `.github/workflows/`, which is at the git root, not in the nested folder: GitHub only reads it there

If I ask only for TCs and one of them needs a core change:

1. Stop before editing any core file.
2. Tell me which file you want to change and what the change is.
3. Explain why the TC cannot be written with what already exists, and which existing tests the change could affect.
4. Ask for my permission and wait for my answer. Meanwhile, you can finish the TCs that do not need the change.

My permission covers only the change you described. If you need another one, ask again.
If you are not sure whether I asked for a core change, I did not: ask.
Do not work around this rule by putting locators, waits or helper functions in a spec.
If you find a bug in the core, report it to me and do not fix it.

## Structure

- `test/specs/`: scenarios and assertions, one file per feature (`<feature>.spec.ts`)
- `test/screens/`: page objects, one per screen (`<name>.screen.ts`), plus `navigation.ts` for menus and tabs
- `test/helpers/`: app reset, keyboard, scrolling, selectors, parsers, custom assertions
- `test/data/`: users, address and card
- `config/`: `wdio.shared.conf.ts` for common settings, one file per platform for capabilities

If existing code breaks a rule in this file, follow the rule, not the existing code.

## Writing test cases

- Every test must run alone and in any order. Call `resetApp()` in `beforeEach`, and never depend on another test.
- Put setup shared by the whole `describe` in `beforeEach`.
- Specs read as user steps: call screen methods, then assert. No `$`, `$$` or selectors in specs.
- Assertions go in specs, not in screen classes.
- Use `await expect(element)...` for elements (`toBeDisplayed`, `toHaveText`), because it retries until the timeout.
- Title: a short sentence with the expected behaviour, such as `requires a username`.
- Tag only the most important test of each spec, with `@smoke` at the end of the title.
- Take users, addresses and cards from `test/data/`, not from values typed in the spec.
- Tests must work on Android and iOS. No platform checks in specs.

## Writing screens and helpers (only with permission)

- A screen class extends `BaseScreen`, passes its container's accessibility ID to `super()`, and exports one instance: `export default new LoginScreen()`. `CheckoutScreen` does not extend it because it covers four screens.
- Expose elements that specs assert on as getters, and user actions as `async` methods.
- Locate by accessibility ID (`~id`) first. Use `byText()` only for text that has no ID. No XPath.
- Never guess a locator. Check it in the running app or Appium Inspector, or ask me.
- Keep platform differences in `navigation.ts` or `test/helpers/`.
- Use `scrollToId()` for elements that can be off screen, and `hideKeyboard()` after filling a form.
- Wait for a condition (`waitForIsShown()`, `waitForDisplayed()`). Never use `browser.pause()` or fixed sleeps.

## Code style

- TypeScript strict mode: type function parameters and do not use `any`.
- Relative imports end in `.js`, even for `.ts` files (`'../helpers/app.js'`).
- Prettier: single quotes, 100 columns, trailing commas.

## Commands

```bash
npm run typecheck
npm run lint
npx prettier --write <file>    # only the files you changed
npm run test:android           # needs a running emulator and apps/android/my-demo-app.apk
npm run test:android:smoke
npx wdio run config/wdio.android.conf.ts --spec test/specs/login.spec.ts
npm run test:ios               # macOS only
```

- Do not use `npm run format`: it rewrites every file, including the core.
- After a change, run typecheck and lint, then the spec you changed if an emulator is running.
- Tell me what you ran and the result. If you could not run the tests, say so.
- If a test fails, find the cause. Do not weaken the assertion, skip the test or raise a timeout to make it pass.
- Report errors that were already there separately, and do not fix them unless I ask.
