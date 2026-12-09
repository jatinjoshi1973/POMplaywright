import { expect, test } from "@playwright/test";
import { loginAsStandardUser } from "./helpers";

test("1.4 Complete a purchase through checkout", async ({ page }) => {
  await loginAsStandardUser(page);

  await expect(page).toHaveURL(/\/inventory\.html$/);
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  await page.getByRole("button", { name: "Cart, 1 items" }).click();
  await page.getByRole("button", { name: "Checkout" }).click();

  await expect(page).toHaveURL(/\/checkout-step-one\.html$/);
  await expect(
    page.getByRole("textbox", { name: "First Name" }),
  ).toBeVisible();
  await expect(page.getByRole("textbox", { name: "Last Name" })).toBeVisible();
  await expect(
    page.getByRole("textbox", { name: "Zip/Postal Code" }),
  ).toBeVisible();

  await page.getByRole("textbox", { name: "First Name" }).fill("Test");
  await page.getByRole("textbox", { name: "Last Name" }).fill("Customer");
  await page.getByRole("textbox", { name: "Zip/Postal Code" }).fill("12345");
  await page.getByRole("button", { name: "Continue" }).click();

  await expect(page).toHaveURL(/\/checkout-step-two\.html$/);
  await expect(page.getByText("Item total: $29.99")).toBeVisible();
  await expect(page.getByText("Tax: $2.40")).toBeVisible();
  await expect(page.getByText("Total: $32.39")).toBeVisible();
  await page.getByRole("button", { name: "Finish" }).click();

  await expect(page).toHaveURL(/\/checkout-complete\.html$/);
  await expect(
    page.getByRole("heading", { name: "Thank you for your order!" }),
  ).toBeVisible();
  await expect(
    page.getByText(
      "Your order has been dispatched, and will arrive just as fast as the pony can get there!",
    ),
  ).toBeVisible();
  await expect(page.getByRole("button", { name: "Cart, empty" })).toBeVisible();
});
