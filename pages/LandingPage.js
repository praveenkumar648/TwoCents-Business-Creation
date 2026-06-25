export class LandingPage {
  constructor(page) {
    this.page = page;
    this.nucleusIcon = page.locator('//img[@alt="Nucleus"]');
  }

  async openNucleus() {
    await this.nucleusIcon.click();
  }
}