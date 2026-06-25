/*import { test, expect } from '@playwright/test';

test('Twocents', async ({ page }) => {
  await page.goto('https://staging-fe.mytwocents.io/');
  await page.waitForLoadState('domcontentloaded');

  await expect(page.locator('//h1[text()="Give feedback to any business - privately."]')).toBeVisible();

  await page.locator('//a[text()="Login"]').click();
  await page.locator('//button[@role="combobox"]').click();
  await page.getByRole('listbox').getByText('+91').click();
  await page.locator('//input[@id="mobileNumber"]').fill('9916661319');
  await page.locator('//button[@type="submit"]').click();
  await page.locator('input[name="pin"]').fill('876985');
  await page.locator('//button[text()="Continue"]').click();
  await page.locator('//span[text()="Twocents Plus"]').click();
  await page.locator('//span[text()="Switch to Customer Experience"]').click();

  // Close popup if present
  const gotItBtn = page.getByRole('button', { name: 'Got it!' });
  try {
    await gotItBtn.waitFor({ state: 'visible', timeout: 5000 });
    await gotItBtn.click();
    await expect(gotItBtn).toBeHidden();
  } catch {
    console.log('Popup did not appear');
  }

  await page.locator('//img[@alt="Nucleus"]').click();

  const BusinessCount = await page.locator('//button[contains(@aria-label,"businesses")]').textContent();
  console.log(BusinessCount);

  await page.getByRole('link', { name: 'Add business' }).click();
  await expect(page).toHaveURL('https://staging-fe.mytwocents.io/admin/dashboard/customers/form/add');

  await page.locator('[placeholder="Enter your corporation name"]').fill("GeekyAnts Test");
  const businessname="Quality - GeekyAnts 1022"
  await page.locator('[placeholder="Enter your business name"]').fill(businessname);

  // Business Category - click to open then select by text
  await page.getByText('Select business category').click();
  await page.getByRole('option', { name: 'academic department' }).click();

  // Tags
  await page.locator('//input[@role="combobox"]').fill("Test");
  await page.keyboard.press('Enter');

  // Address fields
  await page.locator('[placeholder="Enter your street address"]').fill("NS palya 2nd stage");
  await page.locator('[placeholder="Enter your city"]').fill("Bangalore");

  // Business State - click to open then select by text
  await page.getByText('Select Business State').click();
  await page.getByRole('option', { name: 'California' }).click();

  await page.locator('[placeholder="Enter your ZIP Code"]').fill("90001");

  // Business Country - click to open then select by text
  await page.getByText('Select Business Country').click();
  await page.getByRole('option', { name: 'United States' }).click();

  // Patron Incentive Promotion - Enable it
  /*const enabledRadio = page.locator('//input[@value="enabled"]');
  await enabledRadio.scrollIntoViewIfNeeded();
  await enabledRadio.click();
  await expect(enabledRadio).toBeChecked();*/
/*
  await page.getByRole('button', { name: 'Add business' }).click();
  console.log("Created the Business Successfully");

  await page.waitForURL('https://staging-fe.mytwocents.io/admin/dashboard/customers');
  await page.reload();
  await expect(page).toHaveURL('https://staging-fe.mytwocents.io/admin/dashboard/customers');
  const BusinessCount2 = await page.locator('//button[contains(@aria-label,"businesses")]').textContent();
  console.log(BusinessCount2);

  await page.getByRole('textbox',{name: "Search"}).fill(businessname);
  const businesstable = await page.locator('//table[@class="w-full min-w-[768px] table-auto border-separate border-spacing-x-0 border-spacing-y-2 text-sm"]');
  await expect(businesstable).toContainText(businessname);

  console.log("Checked and verified the business")

});*/