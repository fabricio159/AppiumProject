import { driver } from '@wdio/globals';

/** Accessibility ID: works on Android and iOS */
export const byId = (id: string) => `~${id}`;

/**
 * Visible text, for messages that have no ID.
 * On iOS the text's container has the same label, so this looks only for text elements.
 */
export const byText = (text: string) =>
  driver.isAndroid
    ? `android=new UiSelector().text("${text}")`
    : `-ios predicate string:type == "XCUIElementTypeStaticText" AND label == "${text}"`;
