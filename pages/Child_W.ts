import { Locator, Page } from "@playwright/test";

export class Child {
  page: Page;
  product1: Locator;

  constructor(page: Page) {
    this.page = page;

    this.product1 = page.getByRole('link', {
      name: 'Bestseller Samsung Galaxy F07'
    });
  }

  public async Product() {

    const [newPage] = await Promise.all([
      this.page.waitForEvent('popup'),
      this.product1.click()
    ]); 

    await newPage.waitForLoadState();

    console.log(await newPage.title());
  }
}

export default Child;