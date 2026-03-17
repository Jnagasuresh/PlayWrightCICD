import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';

test.describe('Edge Cases and Additional Scenarios', () => {
  let inventoryPage: InventoryPage;
  let cartPage: CartPage;

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    inventoryPage = new InventoryPage(page);
    cartPage = new CartPage(page);
    
    await loginPage.goto();
    await loginPage.login(process.env.SAUCE_USERNAME_STANDARD!, process.env.SAUCE_PASSWORD!);
  });

  test('Empty cart verification at checkout step 1', async ({ page }) => {
    // Navigate to cart directly, expect to have 0 items, proceed checkout
    await inventoryPage.goToCart();
    await expect(cartPage.cartItems).toHaveCount(0);
    await cartPage.proceedToCheckout();
    await expect(page).toHaveURL(/.*checkout-step-one.html/);
  });

  test('Cart contents persist after page refresh', async ({ page }) => {
    await inventoryPage.addToCartByItemName('Sauce Labs Backpack');
    await inventoryPage.addToCartByItemName('Sauce Labs Bike Light');
    await expect(inventoryPage.cartBadge).toHaveText('2');
    
    // Refresh page
    await page.reload();
    
    // Check if contents are persisted
    await expect(inventoryPage.cartBadge).toHaveText('2');
    await inventoryPage.goToCart();
    const items = await cartPage.getCartItemNames();
    expect(items).toContain('Sauce Labs Backpack');
    expect(items).toContain('Sauce Labs Bike Light');
  });

  test('Continue Shopping navigation from Cart Page', async ({ page }) => {
    await inventoryPage.addToCartByItemName('Sauce Labs Fleece Jacket');
    await inventoryPage.goToCart();
    await cartPage.continueShopping();
    await expect(page).toHaveURL(/.*inventory.html/);
    await expect(inventoryPage.cartBadge).toHaveText('1'); // Verification that cart maintained state
  });
});
