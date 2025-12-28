import { Page, Locator } from "@playwright/test";

export class HomePage {
  readonly page: Page;
  readonly sweetsLink: Locator;
  readonly loginLink: Locator;
  readonly basketLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.sweetsLink = page.getByRole("link", { name: /sweets/i });
    this.loginLink = page.getByRole("link", { name: /login/i });
    this.basketLink = page.getByRole("link", { name: /basket/i });
  }

  async goto() {
    await this.page.goto("/");
  }

  // Often the navbar shows something like "Basket (0)" — grab its text
  async basketText(): Promise<string> {
    return (await this.basketLink.innerText()).trim();
  }
}
