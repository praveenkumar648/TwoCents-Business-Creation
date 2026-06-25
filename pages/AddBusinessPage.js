export class AddBusinessPage {
  constructor(page) {
    this.page = page;
    this.corporationName = page.locator('[placeholder="Enter your corporation name"]');
    this.businessName = page.locator('[placeholder="Enter your business name"]');
    this.categoryDropdown = page.getByText('Select business category');
    this.tagsInput = page.locator('//input[@role="combobox"]');
    this.streetAddress = page.locator('[placeholder="Enter your street address"]');
    this.city = page.locator('[placeholder="Enter your city"]');
    this.stateDropdown = page.getByText('Select Business State');
    this.zipCode = page.locator('[placeholder="Enter your ZIP Code"]');
    this.countryDropdown = page.getByText('Select Business Country');
    this.addBusinessBtn = page.getByRole('button', { name: 'Add business' });
  }

  async fillBusinessForm(data) {
    await this.corporationName.fill(data.corporationName);
    await this.businessName.fill(data.businessName);

    await this.categoryDropdown.click();
    await this.page.getByRole('option', { name: data.category }).click();

    await this.tagsInput.fill(data.tag);
    await this.page.keyboard.press('Enter');

    await this.streetAddress.fill(data.street);
    await this.city.fill(data.city);

    await this.stateDropdown.click();
    await this.page.getByRole('option', { name: data.state }).click();

    await this.zipCode.fill(data.zip);

    await this.countryDropdown.click();
    await this.page.getByRole('option', { name: data.country }).click();
  }

  async submit() {
    await this.addBusinessBtn.click();
  }
}

