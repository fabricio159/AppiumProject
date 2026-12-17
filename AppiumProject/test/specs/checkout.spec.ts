import { expect } from '@wdio/globals';
import navigation from '../screens/navigation.js';
import catalogScreen from '../screens/catalog.screen.js';
import productScreen from '../screens/product.screen.js';
import cartScreen from '../screens/cart.screen.js';
import loginScreen from '../screens/login.screen.js';
import checkoutScreen from '../screens/checkout.screen.js';
import { resetApp } from '../helpers/app.js';
import { users } from '../data/users.js';
import { address, card } from '../data/checkout.js';

describe('Checkout', () => {
  beforeEach(async () => {
    await resetApp();
    await catalogScreen.openProduct(0);
    await productScreen.addToCart();
    await navigation.openCart();
    await cartScreen.proceedToCheckout();
    // Not logged in yet, so the app asks for login first
    await loginScreen.login(users.standard.username, users.standard.password);
  });

  it('completes a purchase @smoke', async () => {
    await checkoutScreen.fillAddress(address);
    await checkoutScreen.goToPayment();
    await checkoutScreen.fillPayment(card);
    await checkoutScreen.reviewOrder();
    await checkoutScreen.placeOrder();

    await expect(checkoutScreen.completeScreen).toBeDisplayed();
  });

  it('requires the shipping address fields', async () => {
    await checkoutScreen.goToPayment(); // submit the empty form

    await expect(checkoutScreen.message('Please provide your country.')).toBeDisplayed();
    await expect(checkoutScreen.addressScreen).toBeDisplayed();
  });
});
