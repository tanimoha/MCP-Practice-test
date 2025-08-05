

import { test, expect } from '@playwright/test';

test.describe('Register and Login Flow', () => {
  const baseUrl = 'http://127.0.0.1:5500/index.html#';
  // Use test.describe.serial to ensure tests run in order and share state
  test.describe.serial('Register and Login Flow', () => {

  const uniqueId = Math.random().toString(36).slice(2, 10);
  const username = `testuser_${uniqueId}`;
  const password = `password_${uniqueId}`;

    test('Register a new user and login', async ({ page }) => {
      await page.goto(baseUrl);
      // Check if the Register heading is visible
      await expect(page.getByRole('heading', { name: /register/i })).toBeVisible();
      await page.getByRole('textbox', { name: /username/i }).fill(username);
      await page.getByRole('textbox', { name: /password/i }).fill(password);
      await page.getByRole('button', { name: /register/i }).click();
  
      // This step assumes there is a logout button or link after registration
      await page.goto(baseUrl);

      // If your app redirects to dashboard after registration, navigate to login page
      await page.getByRole('link', { name: /login/i }).click();
      await expect(page.getByRole('heading', { name: /login/i })).toBeVisible();


      // Check if the Login heading is visible
      await expect(page.getByRole('heading', { name: /login/i })).toBeVisible();
      await page.getByRole('textbox', { name: 'Username' }).fill(username);
      await page.getByRole('textbox', { name: 'Password' }).fill(password);
      await page.getByRole('button', { name: 'Login' }).click();
      // After login, navigate to dashboard page
      await page.goto('http://127.0.0.1:5500/dashboard.html');

      // Dashboard tests
      // 1. Dashboard headings and logout button
      await expect(page.getByRole('heading', { name: 'DASHBOARD SHOP' })).toBeVisible();
      await expect(page.getByRole('heading', { name: /welcome to your dashboard/i })).toBeVisible();
      await expect(page.getByRole('button', { name: 'Logout' })).toBeVisible();

      // 2. Product listing
      const products = [
        'Wireless Headphones',
        'Smart Watch',
        'Bluetooth Speaker',
        'Portable Charger',
        'Fitness Tracker',
        'LED Desk Lamp',
        'USB Hub',
        'Laptop Stand',
        'Noise Cancelling Mic',
      ];
      for (const product of products) {
        await expect(page.getByRole('heading', { name: product })).toBeVisible();
        await expect(page.getByRole('button', { name: 'Add to Cart' }).filter({ hasText: product }).first()).toBeVisible();
      }

      // 3. Cart section
      await expect(page.getByRole('heading', { name: /your cart/i })).toBeVisible();
      await expect(page.getByText('Your cart is empty.')).toBeVisible();
      await expect(page.getByRole('button', { name: 'Checkout' })).toBeDisabled();

      // 4. Add a product to cart and check cart updates
      await page.getByRole('button', { name: 'Add to Cart' }).first().click();
      // After adding, cart should not be empty and checkout should be enabled
      await expect(page.getByRole('button', { name: 'Checkout' })).toBeEnabled();

      // 5. Logout functionality
      await page.getByRole('button', { name: 'Logout' }).click();
      // After logout, should be redirected to login or home page
      await expect(page.getByRole('heading', { name: /login|register/i })).toBeVisible();
    });
  });
});