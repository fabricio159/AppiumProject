import { $, driver } from '@wdio/globals';

export const APP_ID = 'com.saucelabs.mydemoapp.rn';

/** Clears the app's saved data (cart, login) and relaunches it, so every test starts clean */
export async function resetApp() {
  if (driver.isAndroid) {
    await driver.execute('mobile: clearApp', { appId: APP_ID });
    await driver.execute('mobile: activateApp', { appId: APP_ID });
  } else {
    await driver.execute('mobile: terminateApp', { bundleId: APP_ID });
    await driver.execute('mobile: clearApp', { bundleId: APP_ID });
    await driver.execute('mobile: activateApp', { bundleId: APP_ID });
  }
}

/** Hides the on-screen keyboard if it's covering a button */
export async function hideKeyboard() {
  try {
    if (await driver.isKeyboardShown()) {
      await driver.hideKeyboard();
    }
  } catch {
    // keyboard already hidden
  }
}

/** Scrolls until the element with this accessibility ID is on screen */
export async function scrollToId(id: string) {
  if (driver.isAndroid) {
    // Android only keeps visible elements in the tree, so UiScrollable searches while scrolling
    return $(
      `android=new UiScrollable(new UiSelector().scrollable(true))` +
        `.scrollIntoView(new UiSelector().description("${id}"))`,
    );
  }
  const element = $(`~${id}`);
  await element.scrollIntoView();
  return element;
}
