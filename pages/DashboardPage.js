export class DashboardPage {
  constructor(page) {
    this.page = page;
    this.businessCountBtn = page.locator('//button[contains(@aria-label,"businesses")]');
    this.addBusinessLink = page.getByRole('link', { name: 'Add business' });
    this.searchBox = page.getByRole('textbox', { name: 'Search' });
    this.businessTable = page.locator('table');
  }


  async getBusinessCount() {
    return await this.businessCountBtn.textContent();
  }

  async goToAddBusiness() {
    await this.addBusinessLink.click();
  }

  async searchBusiness(name) {
    await this.searchBox.fill(name);
  }

  async isBusinessListed(name) {
    return await this.businessTable.filter({ hasText: name }).count() > 0;
  }
}