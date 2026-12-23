import { expect } from '@wdio/globals';
import navigation from '../screens/navigation.js';
import loginScreen from '../screens/login.screen.js';
import catalogScreen from '../screens/catalog.screen.js';
import { resetApp } from '../helpers/app.js';
import { invalidLogins, users } from '../data/users.js';

describe('Login', () => {
  beforeEach(async () => {
    await resetApp();
    await navigation.openLogin();
  });

  it('logs in with valid credentials @smoke', async () => {
    await loginScreen.login(users.standard.username, users.standard.password);
    await expect(catalogScreen.root).toBeDisplayed();
  });

  for (const { username, password, expectedError } of invalidLogins) {
    it(`shows "${expectedError}"`, async () => {
      await loginScreen.login(username, password);
      await expect(loginScreen.message(expectedError)).toBeDisplayed();
    });
  }
});
