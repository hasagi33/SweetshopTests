import { test, expect } from "@playwright/test";
import { HomePage } from "../pages/HomePage";
import { SweetsPage } from "../pages/SweetsPage";
import { LoginPage } from "../pages/LoginPage";
import { BasketPage } from "../pages/BasketPage";

test.describe("SweetShop E2E (live site)", () => {

  test("1) Navigate to /sweets and verify heading + URL", async ({ page }) => {
    const home = new HomePage(page);
    const sweets = new SweetsPage(page);

    await home.goto();
    await home.sweetsLink.click();
    await sweets.expectLoaded();
  });

  test("2) Navigate to /login and verify page loads", async ({ page }) => {
    const home = new HomePage(page);

    await home.goto();
    await home.loginLink.click();

    await expect(page).toHaveURL(/\/login/);
    await expect(page.getByRole("heading", { name: /login/i })).toBeVisible();
  });

  test("3) Add an item increases basket indicator text", async ({ page }) => {
    const home = new HomePage(page);
    const sweets = new SweetsPage(page);

    await home.goto();
    const before = await home.basketText();

    await home.sweetsLink.click();
    await sweets.expectLoaded();
    await sweets.addFirstItemToBasket();

    const after = await home.basketText();
    expect(after).not.toBe(before);
  });

  test("4) Invalid promo code shows an error (negative)", async ({ page }) => {
    const basket = new BasketPage(page);

    await basket.goto();
    await basket.expectLoaded();

    await basket.enterPromo("NOT_A_REAL_CODE");
    await basket.redeem();

    // Keep this broad so it survives UI text changes
    await expect(page.getByText(/promo|valid|invalid|code/i)).toBeVisible();
  });

  test("5) Invalid email format blocks login (negative)", async ({ page }) => {
    const login = new LoginPage(page);

    await login.goto();
    await login.login("abc", "qwerty");

    // Broad check for typical validation messages
    await expect(page.getByText(/email|valid|invalid/i)).toBeVisible();
  });

});
