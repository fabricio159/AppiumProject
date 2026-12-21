import { $ } from '@wdio/globals';

export default class BaseScreen {
  constructor(private readonly screenId: string) {}

  /** The screen's container, for assertions like toBeDisplayed() */
  get root() {
    return $(`~${this.screenId}`);
  }

  async waitForIsShown(isShown = true) {
    await this.root.waitForDisplayed({ reverse: !isShown });
  }

  async getTextListByLocator(locator: string) {
    return $$(locator).map((current) => current.getText());
  }
}
