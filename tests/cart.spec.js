const { test, expect } = require('@playwright/test');

test('REQ-CART-01: authenticated user adds 1 available product to empty cart', async ({ page }) => {
  await page.goto('/');

  await expect(page.getByTestId('auth-status')).toContainText('Logged in');
  await expect(page.getByTestId('cart-count')).toHaveText('0');

  await page.getByLabel('Quantity').fill('1');
  await page.getByRole('button', { name: 'Add to Cart' }).click();

  await expect(page.getByTestId('cart-count')).toHaveText('1');
  await expect(page.getByRole('list', { name: 'Shopping Cart' })).toContainText('Wireless Mouse');
});

test('REQ-CART-01: rejects quantity above maximum limit of 5', async ({ page }) => {
  await page.goto('/');

  await page.getByLabel('Quantity').fill('6');
  await page.getByRole('button', { name: 'Add to Cart' }).click();

  await expect(page.getByRole('alert')).toBeVisible();
  await expect(page.getByTestId('cart-count')).toHaveText('0');
});
