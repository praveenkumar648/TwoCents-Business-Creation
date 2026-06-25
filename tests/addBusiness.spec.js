import { test, expect } from '@playwright/test';
import dotenv from 'dotenv';
import { LoginPage } from '../pages/LoginPage.js';
import { LandingPage } from '../pages/LandingPage.js';
import { DashboardPage } from '../pages/DashboardPage.js';
import { AddBusinessPage } from '../pages/AddBusinessPage.js';
import { generateBusinessData } from '../utils/testData.js';

dotenv.config();

test.describe('Add Business Flow', () => {
  let page;
  let loginPage, landingPage, dashboardPage, addBusinessPage;
  let businessData;

  test.beforeAll(async ({ browser }) => {
    page = await browser.newPage();
    loginPage = new LoginPage(page);
    landingPage = new LandingPage(page);
    dashboardPage = new DashboardPage(page);
    addBusinessPage = new AddBusinessPage(page);
    businessData = generateBusinessData();

    await page.goto('/');
    await page.waitForLoadState('domcontentloaded');
    await expect(page).toHaveURL('https://staging-fe.mytwocents.io/');

    await loginPage.login(process.env.MOBILE_NUMBER, process.env.OTP_PIN);
  });

  test.afterAll(async () => {
    await page.close();
  });

  test('Add a new business', async () => {
    await landingPage.openNucleus();
    await page.waitForLoadState('domcontentloaded');
    const countBefore = await dashboardPage.getBusinessCount();
    console.log('Before Business Count:', countBefore);

    await dashboardPage.goToAddBusiness();
    await expect(page).toHaveURL(/.*customers\/form\/add/);
    await page.locator('//input[@name="businessName"]').waitFor({state: 'visible'});
    await addBusinessPage.fillBusinessForm(businessData);
    await addBusinessPage.submit();
    console.log(businessData);
    //await page.reload();

    /*await page.waitForURL(/.*customers$/);
    await page.reload();
    await expect(page).toHaveURL(/.*customers$/);*/

    await page.waitForTimeout(6000);
    const countAfter = await dashboardPage.getBusinessCount();
    console.log('After Business Count:', countAfter);
  });

  test('Verify business appears in search', async () => {
  await dashboardPage.searchBusiness(businessData.businessName);

  // Wait 5 seconds after search
  await page.waitForTimeout(5000);

  const found = await dashboardPage.isBusinessListed(
    businessData.businessName
  );

  console.log('Found:', found);
  expect(found).toBeTruthy();
});


});

