import { expect } from '@wdio/globals';
import navigation from '../screens/navigation.js';
import catalogScreen from '../screens/catalog.screen.js';
import productScreen from '../screens/product.screen.js';
import cartScreen from '../screens/cart.screen.js';
import { resetApp } from '../helpers/app.js';
import { expectSorted } from '../helpers/assertions.js';

describe('Cart', () => {
  beforeEach(async () => {
    await resetApp();
  });

  it('adds a product with the correct total @smoke', async () => {
    await catalogScreen.openProduct(0); // Sauce Labs Backpack, $29.99
    await productScreen.addToCart();
    await navigation.openCart();

    await expect(cartScreen.root).toBeDisplayed();
    await expect(cartScreen.itemNames[0]).toHaveText('Sauce Labs Backpack');
    await expect(cartScreen.totalNumber).toHaveText('1 item');
    await expect(cartScreen.totalPrice).toHaveText('$29.99');
  });

  it('calculates the total for several units', async () => {
    await catalogScreen.openProduct(0);
    await productScreen.addToCart(2);
    await navigation.openCart();

    await expect(cartScreen.totalNumber).toHaveText('2 items');
    await expect(cartScreen.totalPrice).toHaveText('$59.98');
  });

  it('empties the cart when the item is removed', async () => {
    await catalogScreen.openProduct(0);
    await productScreen.addToCart();
    await navigation.openCart();
    await cartScreen.removeFirstItem();

    await expect(cartScreen.emptyCartHeader).toBeDisplayed();
  });
  it('sorts the Products page by name and in ASC order', async () => {
    await catalogScreen.sortBy("price", "Asc");
    await expectSorted(await catalogScreen.getPrices(), "Asc");
  });
  it('sort with Price Asc and check Sauce Labs Onesie 7.99 is first', async () => {
    await catalogScreen.sortBy("price", "Asc");
    const prices = await catalogScreen.getPrices();
    await expect(prices[0]).toBe(7.99);
  });
  it('Price Desc Sauce Labs Fleece Jacket ($49.99) first', async () => {
    await catalogScreen.sortBy("price", "Desc");
    const prices = await catalogScreen.getPrices();
    await expect(prices[0]).toBe(49.99);
  });
  it('Name Desc Test.allTheThings() T-Shirt first', async () => {
    await catalogScreen.sortBy("name", "Desc");
    const names = await catalogScreen.getNames();
    await expect(names[0]).toBe('Test.allTheThings() T-Shirt');
  });
});
