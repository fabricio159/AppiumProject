import { $, $$ } from '@wdio/globals';
import BaseScreen from './base.screen.js';
import { ProductTile } from '../components/product-tile.js';
import { parsePrice } from '../helpers/parsers.js';


type SortColumn = 'name' | 'price';
type SortDirection = 'Asc' | 'Desc';

class CatalogScreen extends BaseScreen {
  constructor() {
    super('products screen');
  }

  private locators = {
    itemName: '~store item text',
    itemPrice: '~store item price',
  }

  /** The product box at this position in the list */
  tile(index: number) {
    return new ProductTile($$('~store item')[index]);
  }

  /** Products are sorted by name: 0 = Backpack ($29.99), 1 = Bike Light ($9.99) */
  async openProduct(index = 0) {
    await this.waitForIsShown();
    await this.tile(index).open();
  }

  async sortBy(column: SortColumn, direction: SortDirection = 'Asc') {
    await this.waitForIsShown();
    await $('~sort button').click();
    const option = `${column}${direction}`;
    await $(`~${option}`).click();
    await $$(this.locators.itemPrice)[0].waitForDisplayed();
  }

  async getNames() {
    return await this.getTextListByLocator(this.locators.itemName);
  }

  async getPrices() {
    const raw =await this.getTextListByLocator(this.locators.itemPrice);
    return raw.map(parsePrice);
  }
}

export default new CatalogScreen();
