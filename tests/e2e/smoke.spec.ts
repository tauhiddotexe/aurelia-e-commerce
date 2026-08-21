import {test, expect} from '@playwright/test';

test.describe('Homepage', () => {
  test('loads and displays hero section', async ({page}) => {
    await page.goto('/');
    await expect(page.locator('h1')).toBeVisible();
    await expect(page.locator('h1')).toContainText('Heirloom');
  });

  test('navigation links are visible', async ({page}) => {
    await page.goto('/');
    await expect(page.locator('a[href="/collections"]')).toBeVisible();
    await expect(page.locator('a[href="/journal"]')).toBeVisible();
  });
});

test.describe('Collections', () => {
  test('collection page loads', async ({page}) => {
    await page.goto('/collections');
    await expect(page.locator('h1')).toBeVisible();
  });
});

test.describe('Cart', () => {
  test('cart page loads with empty state', async ({page}) => {
    await page.goto('/cart');
    await expect(page.locator('text=Your bag is empty')).toBeVisible();
  });
});

test.describe('Journal', () => {
  test('journal index loads', async ({page}) => {
    await page.goto('/journal');
    await expect(page.locator('h1')).toContainText('Journal');
  });
});

test.describe('Account', () => {
  test('login page loads', async ({page}) => {
    await page.goto('/account/login');
    await expect(page.locator('h1')).toContainText('Sign In');
  });
});
