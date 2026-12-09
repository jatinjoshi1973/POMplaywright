import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('http://localhost/opencart/');
  await page.waitForTimeout(5000);

  // // Expect a title "to contain" a substring.
  // await expect(page).toHaveTitle(/Playwright/);
});

test('get started link', async ({ page }) => {
  await page.goto('http://localhost/opencart/jatinopencart/');
  await page.getByPlaceholder('Username').fill('jatin');
  await page.getByPlaceholder('Password').fill('jatin');
  await page.getByRole('button', { name: 'Login' }).click();
  await page.waitForTimeout(5000); 
  // // Click the get started link.
  // await page.getByRole('link', { name: 'Get started' }).click();

  // // Expects page to have a heading with the name of Installation.
  // await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
});
