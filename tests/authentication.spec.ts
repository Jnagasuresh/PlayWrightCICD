import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';

test.describe('Authentication Tests', () => {
  let loginPage: LoginPage;
  let inventoryPage: InventoryPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    inventoryPage = new InventoryPage(page);
    await loginPage.goto();
  });

  test('Successful login with standard user', async ({ page }) => {
    await loginPage.login(process.env.SAUCE_USERNAME_STANDARD, process.env.SAUCE_PASSWORD);
    await expect(page).toHaveURL(/.*inventory.html/);
    await expect(inventoryPage.cartIcon).toBeVisible();
  });

  test('Locked out user sees appropriate error message', async () => {
    await loginPage.login(process.env.SAUCE_USERNAME_LOCKED_OUT, process.env.SAUCE_PASSWORD);
    await loginPage.assertErrorMessage('Epic sadface: Sorry, this user has been locked out.');
  });

  test('Login attempt with invalid username', async () => {
    await loginPage.login('invalid_user', process.env.SAUCE_PASSWORD);
    await loginPage.assertErrorMessage('Epic sadface: Username and password do not match any user in this service');
  });

  test('Login attempt with invalid password', async () => {
    await loginPage.login(process.env.SAUCE_USERNAME_STANDARD, 'wrong_password');
    await loginPage.assertErrorMessage('Epic sadface: Username and password do not match any user in this service');
  });

  test('Successful logout', async ({ page }) => {
    await loginPage.login(process.env.SAUCE_USERNAME_STANDARD, process.env.SAUCE_PASSWORD);
    await inventoryPage.logout();
    await expect(page).toHaveURL(/.*saucedemo.com\/?/);
    await expect(loginPage.loginButton).toBeVisible();
  });
});
