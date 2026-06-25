export class LoginPage {
  constructor(page) {
    this.page = page;
    this.loginLink = page.locator('//a[text()="Login"]');
    this.countryCodeDropdown = page.locator('//button[@role="combobox"]');
    this.mobileInput = page.locator('//input[@id="mobileNumber"]');
    this.submitBtn = page.locator('//button[@type="submit"]');
    this.pinInput = page.locator('input[name="pin"]');
    this.continueBtn = page.locator('//button[text()="Continue"]');
    this.plusOption = page.locator('//span[text()="Twocents Plus"]');
    this.switchToCXBtn = page.locator('//span[text()="Switch to Customer Experience"]');
    this.gotItBtn = page.getByRole('button', { name: 'Got it!' });
  }

  async login(mobileNumber, pin) {
    await this.loginLink.click();
    await this.countryCodeDropdown.click();
    await this.page.getByRole('listbox').getByText('+91').click();
    await this.mobileInput.fill(mobileNumber);
    await this.submitBtn.click();
    await this.pinInput.fill(pin);
    await this.continueBtn.click();
    await this.plusOption.click();
    await this.switchToCXBtn.click();
    await this.closePopupIfPresent();
  }

  async closePopupIfPresent() {
    try {
      await this.gotItBtn.waitFor({ state: 'visible', timeout: 5000 });
      await this.gotItBtn.click();
      await this.gotItBtn.waitFor({ state: 'hidden' });
    } catch {
      console.log('Popup did not appear');
    }
  }
}