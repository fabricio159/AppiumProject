import { driver } from '@wdio/globals';

/** Accessibility ID: works on Android and iOS */
export const byId = (id: string) => `~${id}`;

/** Visible text, for messages that have no ID */
export const byText = (text: string) =>
  driver.isAndroid
    ? `android=new UiSelector().text("${text}")`
    : `-ios predicate string:label == "${text}"`;
