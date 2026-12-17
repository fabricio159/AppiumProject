import { $ } from '@wdio/globals';
import { scrollToId, hideKeyboard } from '../helpers/app.js';
import { byText } from '../helpers/selectors.js';
import type { Address, Card } from '../data/checkout.js';

class CheckoutScreen {
  get addressScreen() {
    return $('~checkout address screen');
  }

  get paymentScreen() {
    return $('~checkout payment screen');
  }

  get reviewScreen() {
    return $('~checkout review order screen');
  }

  get completeScreen() {
    return $('~checkout complete screen');
  }

  private async type(id: string, value: string) {
    const field = await scrollToId(id);
    await field.setValue(value);
  }

  async fillAddress(address: Address) {
    await this.addressScreen.waitForDisplayed();
    await this.type('Full Name* input field', address.fullName);
    await this.type('Address Line 1* input field', address.addressLine1);
    await this.type('City* input field', address.city);
    await this.type('Zip Code* input field', address.zipCode);
    await this.type('Country* input field', address.country);
    await hideKeyboard();
  }

  async goToPayment() {
    await (await scrollToId('To Payment button')).click();
  }

  async fillPayment(card: Card) {
    await this.paymentScreen.waitForDisplayed();
    await this.type('Full Name* input field', card.fullName);
    await this.type('Card Number* input field', card.number);
    await this.type('Expiration Date* input field', card.expiration);
    await this.type('Security Code* input field', card.securityCode);
    await hideKeyboard();
  }

  async reviewOrder() {
    await (await scrollToId('Review Order button')).click();
  }

  async placeOrder() {
    await this.reviewScreen.waitForDisplayed();
    await (await scrollToId('Place Order button')).click();
  }

  message(text: string) {
    return $(byText(text));
  }
}

export default new CheckoutScreen();
