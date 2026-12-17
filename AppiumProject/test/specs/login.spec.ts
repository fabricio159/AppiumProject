import { expect } from '@wdio/globals';
import navigation from '../screens/navigation.js';
import loginScreen from '../screens/login.screen.js';
import catalogScreen from '../screens/catalog.screen.js';
import { resetApp } from '../helpers/app.js';
import { users } from '../data/users.js';

describe('Login', () => {
  beforeEach(async () => {
    await resetApp();
    await navigation.openLogin();
  });

  it('logs in with valid credentials @smoke', async () => {
    await loginScreen.login(users.standard.username, users.standard.password);
    await expect(catalogScreen.root).toBeDisplayed();
  });

  it('blocks a locked-out user', async () => {
    await loginScreen.login(users.lockedOut.username, users.lockedOut.password);
    await expect(loginScreen.message('Sorry, this user has been locked out.')).toBeDisplayed();
  });

  it('requires a username', async () => {
    await loginScreen.login('', users.standard.password);
    await expect(loginScreen.message('Username is required')).toBeDisplayed();
  });

  it('requires a password', async () => {
    await loginScreen.login(users.standard.username, '');
    await expect(loginScreen.message('Password is required')).toBeDisplayed();
  });

  it('rejects a wrong password', async () => {
    await loginScreen.login(users.wrongPassword.username, users.wrongPassword.password);
    await expect(
      loginScreen.message('Provided credentials do not match any user in this service.'),
    ).toBeDisplayed();
  });
});
