import { expect, test } from "@playwright/test";

test("1.1 Sign in with a standard demo account", async ({ page }) => {
  await page.goto("https://www.saucedemo.com/");

  await expect(page.getByRole("textbox", { name: "Username" })).toBeVisible();
  await expect(page.getByRole("textbox", { name: "Password" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Login" })).toBeVisible();

  await page.getByRole("textbox", { name: "Username" }).fill("standard_user");
  await page.getByRole("textbox", { name: "Password" }).fill("secret_sauce");
  await page.getByRole("button", { name: "Login" }).click();

  await expect(page).toHaveURL(/\/inventory\.html$/);
  await expect(page.getByText("Products", { exact: true })).toBeVisible();
});