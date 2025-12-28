import { Page, Locator, expect } from "@playwright/test";

export class LoginPage {
  readonly page: Page;
  readonly email: Locator;
  readonly password: Locator;
  readonly loginBtn: Locator;

  constructor(page: Page) {
    this.page = page;
    this.email = page.getByLabel(/email address/i);
    this.password = page.getByLabel(/password/i);
    this.loginBtn = page.getByRole("button", { name: /^login$/i });
  }

  async goto() {
    await this.page.goto("/login");
    await expect(this.page).toHaveURL(/\/login/);
  }

  async login(email: string, password: string) {
    await this.email.fill(email);
    await this.password.fill(password);
    await this.loginBtn.click();
  }
}
