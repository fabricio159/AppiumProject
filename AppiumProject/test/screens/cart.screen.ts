import { $, $$ } from '@wdio/globals';
import BaseScreen from './base.screen.js';
import { byText } from '../helpers/selectors.js';

class CartScreen extends BaseScreen {
  constructor() {
    super('cart screen');
  }

  get itemNames() {
    return $$('~product label');
  }

  get totalNumber() {
    return $('~total number');
  }

  get totalPrice() {
    return $('~total price');
  }

  get emptyCartHeader() {
    return $(byText('No Items'));
  }

  async removeFirstItem() {
    await $$('~remove item')[0].click();
  }

  async proceedToCheckout() {
    await $('~Proceed To Checkout button').click();
  }
}

export default new CartScreen();
