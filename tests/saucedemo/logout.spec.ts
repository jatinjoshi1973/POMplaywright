import { expect, test } from "@playwright/test";
import { loginAsStandardUser } from "./helpers";

test("1.5 Log out and return to the login page", async ({ page }) => {
  await loginAsStandardUser(page);

  await expect(page).toHaveURL(/\/inventory\.html$/);
  await page.getByRole("button", { name: "Open Menu" }).click();
  await page.getByRole("button", { name: "Logout" }).click();

  await expect(page).toHaveURL("https://www.saucedemo.com/");
  await expect(page.getByRole("textbox", { name: "Username" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Login" })).toBeVisible();
});
