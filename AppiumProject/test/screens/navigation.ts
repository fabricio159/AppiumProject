import { $, driver } from '@wdio/globals';
import { scrollToId } from '../helpers/app.js';

class Navigation {
  /** Android: drawer button. iOS: Menu tab in the bottom bar */
  async openMenu() {
    await $(driver.isAndroid ? '~open menu' : '~tab bar option menu').click();
  }

  /** Android: cart icon in the header. iOS: Cart tab in the bottom bar */
  async openCart() {
    await $(driver.isAndroid ? '~cart badge' : '~tab bar option cart').click();
  }

  async openLogin() {
    await this.openMenu();
    await (await scrollToId('menu item log in')).click();
  }
}

export default new Navigation();
