import { Page, Locator, expect } from "@playwright/test";

export class BasketPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly promoInput: Locator;
  readonly redeemBtn: Locator;
  readonly emptyBasketBtn: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.getByRole("heading", { name: /your basket/i });

    // Promo input sometimes has placeholder text; fallback to textbox.
    this.promoInput = page.getByRole("textbox").first();
    this.redeemBtn = page.getByRole("button", { name: /redeem/i });
    this.emptyBasketBtn = page.getByRole("button", { name: /empty basket/i });
  }

  async goto() {
    await this.page.goto("/basket");
  }

  async expectLoaded() {
    await expect(this.page).toHaveURL(/\/basket/);
    await expect(this.heading).toBeVisible();
  }

  async enterPromo(code: string) {
    await this.promoInput.fill(code);
  }

  async redeem() {
    await this.redeemBtn.click();
  }

  async emptyBasket() {
    await this.emptyBasketBtn.click();
  }
}
