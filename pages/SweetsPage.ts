import { Page, Locator, expect } from "@playwright/test";

export class SweetsPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly addToBasketButtons: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.getByRole("heading", { name: /browse sweets/i });
    this.addToBasketButtons = page.getByRole("button", { name: /add to basket/i });
  }

  async goto() {
    await this.page.goto("/sweets");
  }

  async expectLoaded() {
    await expect(this.page).toHaveURL(/\/sweets/);
    await expect(this.heading).toBeVisible();
  }

  async addFirstItemToBasket() {
    await this.addToBasketButtons.first().click();
  }
}
