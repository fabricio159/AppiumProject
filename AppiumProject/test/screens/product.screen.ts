import { $ } from '@wdio/globals';
import BaseScreen from './base.screen.js';
import { scrollToId } from '../helpers/app.js';

class ProductScreen extends BaseScreen {
  constructor() {
    super('product screen');
  }

  get price() {
    return $('~product price');
  }

  async addToCart(quantity = 1) {
    await this.waitForIsShown();
    for (let i = 1; i < quantity; i++) {
      await (await scrollToId('counter plus button')).click();
    }
    await (await scrollToId('Add To Cart button')).click();
  }
}

export default new ProductScreen();
