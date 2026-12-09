import { expect, test } from "@playwright/test";
import { DemoWebShopLoginPage } from "../pages/DemoWebShopLoginPage";

test.describe("Demo Web Shop login", () => {
  test("shows an error for invalid credentials", async ({ page }) => {
    const loginPage = new DemoWebShopLoginPage(page);

    await loginPage.open();
    await loginPage.login("j@t.co", "12345");

    await expect(loginPage.loginErrorMessage).toBeVisible();
    await expect(loginPage.noAccountMessage).toBeVisible();
  });

  test("successfully logs in with registered credentials", async ({ page }) => {
    const email = "jatinhari@yahoo.com";
    const password = "123456";

    if (!email || !password) {
      test.skip(
        true,
        "Set DEMOWEBSHOP_EMAIL and DEMOWEBSHOP_PASSWORD to run this test.",
      );
      return;
    }

    const loginPage = new DemoWebShopLoginPage(page);

    await loginPage.open();
    await loginPage.login(email, password);

    await expect(loginPage.logoutLink).toBeVisible();
    await expect(loginPage.loginLink).toBeHidden();
  });
});
