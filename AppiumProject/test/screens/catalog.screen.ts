import { $$ } from '@wdio/globals';
import BaseScreen from './base.screen.js';

class CatalogScreen extends BaseScreen {
  constructor() {
    super('products screen');
  }

  /** Products are sorted by name: 0 = Backpack ($29.99), 1 = Bike Light ($9.99) */
  async openProduct(index = 0) {
    await this.waitForIsShown();
    await $$('~store item')[index].click();
  }
}

export default new CatalogScreen();
