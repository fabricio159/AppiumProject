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
  if (driver.isIOS) {
    await hideIosKeyboard();
    return;
  }
  try {
    if (await driver.isKeyboardShown()) {
      await driver.hideKeyboard();
    }
  } catch {
    // keyboard already hidden
  }
}

/** On iPhone, driver.hideKeyboard() only presses a "done" key, and this app's keyboards don't have one */
async function hideIosKeyboard() {
  if (!(await driver.isKeyboardShown())) return;
  try {
    await driver.execute('mobile: hideKeyboard', { keys: ['return', 'Return'] });
  } catch {
    // The number keyboard has no return key. The app closes it when the form's empty left margin is tapped
    const { height } = await driver.getWindowSize();
    await driver.execute('mobile: tap', { x: 10, y: Math.round(height * 0.25) });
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
  // An open keyboard covers half of the form
  await hideKeyboard();
  const element = $(`~${id}`);
  const { width, height } = await driver.getWindowSize();
  const x = Math.round(width / 2);
  // scrollIntoView() swipes from the bottom edge of the screen, where iOS has the keyboard and
  // the "go home" gesture. These swipes stay in the middle, inside the form
  for (let swipes = 0; swipes < 10 && !(await element.isDisplayed()); swipes++) {
    await driver.swipe({
      from: { x, y: Math.round(height * 0.5) },
      to: { x, y: Math.round(height * 0.2) },
    });
  }
  await element.waitForDisplayed({ timeoutMsg: `Could not scroll to "${id}"` });
  return element;
}
