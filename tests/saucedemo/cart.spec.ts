import { expect, test } from "@playwright/test";
import { loginAsStandardUser } from "./helpers";

test("1.3 Add a product to the cart and remove it", async ({ page }) => {
  await loginAsStandardUser(page);

  await expect(page).toHaveURL(/\/inventory\.html$/);
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  await expect(page.getByRole("button", { name: "Cart, 1 items" })).toBeVisible();

  await page.getByRole("button", { name: "Cart, 1 items" }).click();
  await expect(page).toHaveURL(/\/cart\.html$/);
  await expect(page.getByText("Your Cart", { exact: true })).toBeVisible();
  await expect(page.getByText("Sauce Labs Backpack", { exact: true })).toBeVisible();
  await expect(page.getByRole("button", { name: "Remove" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Checkout" })).toBeVisible();

  await page.getByRole("button", { name: "Remove" }).click();
  await expect(page.getByText("Sauce Labs Backpack", { exact: true })).toBeHidden();
  await expect(page.getByRole("button", { name: "Cart, empty" })).toBeVisible();
});
