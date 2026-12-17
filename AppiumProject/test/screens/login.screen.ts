import { $ } from '@wdio/globals';
import BaseScreen from './base.screen.js';
import { byText } from '../helpers/selectors.js';
import { hideKeyboard } from '../helpers/app.js';

class LoginScreen extends BaseScreen {
  constructor() {
    super('login screen');
  }

  get username() {
    return $('~Username input field');
  }

  get password() {
    return $('~Password input field');
  }

  get loginButton() {
    return $('~Login button');
  }

  async login(username: string, password: string) {
    await this.waitForIsShown();
    if (username) await this.username.setValue(username);
    if (password) await this.password.setValue(password);
    await hideKeyboard();
    await this.loginButton.click();
  }

  message(text: string) {
    return $(byText(text));
  }
}

export default new LoginScreen();
