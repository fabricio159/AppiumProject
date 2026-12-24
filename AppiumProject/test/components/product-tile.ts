import type { ChainablePromiseElement } from 'webdriverio';
import { parsePrice } from '../helpers/parsers.js';

/** One product box in the catalog. Every search happens inside its own root element */
export class ProductTile {
  constructor(private readonly root: ChainablePromiseElement) {}

  async getName() {
    return this.root.$('~store item text').getText();
  }

  async getPrice() {
    return parsePrice(await this.root.$('~store item price').getText());
  }

  async open() {
    await this.root.click();
  }
}
