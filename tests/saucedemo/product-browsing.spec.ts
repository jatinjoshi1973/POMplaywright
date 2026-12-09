import { expect, test } from "@playwright/test";
import { loginAsStandardUser } from "./helpers";

test("1.2 Browse products and sort by ascending price", async ({ page }) => {
  await loginAsStandardUser(page);

  await expect(page).toHaveURL(/\/inventory\.html$/);
  const productNames = page.locator(".inventory_item_name");
  await expect(productNames).toHaveCount(6);

  const sortProducts = page.getByRole("combobox", { name: "Sort products" });
  await sortProducts.selectOption("lohi");

  await expect(sortProducts).toHaveValue("lohi");
  await expect(productNames).toHaveText([
    "Sauce Labs Onesie",
    "Sauce Labs Bike Light",
    "Sauce Labs Bolt T-Shirt",
    "Test.allTheThings() T-Shirt (Red)",
    "Sauce Labs Backpack",
    "Sauce Labs Fleece Jacket",
  ]);
});
