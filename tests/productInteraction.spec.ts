import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';

test.describe('Product Interaction Tests', () => {
  let inventoryPage: InventoryPage;

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    inventoryPage = new InventoryPage(page);
    await loginPage.goto();
    await loginPage.login(process.env.SAUCE_USERNAME_STANDARD!, process.env.SAUCE_PASSWORD!);
  });

  test('Sort products by A-Z', async () => {
    await inventoryPage.sortItems('az');
    const itemNames = await inventoryPage.getAllItemNames();
    const sortedNames = [...itemNames].sort();
    expect(itemNames).toEqual(sortedNames);
  });

  test('Sort products by Z-A', async () => {
    await inventoryPage.sortItems('za');
    const itemNames = await inventoryPage.getAllItemNames();
    const sortedNames = [...itemNames].sort().reverse();
    expect(itemNames).toEqual(sortedNames);
  });

  test('Sort products by Price Low-High', async () => {
    await inventoryPage.sortItems('lohi');
    const itemPrices = await inventoryPage.getAllItemPrices();
    const sortedPrices = [...itemPrices].sort((a, b) => a - b);
    expect(itemPrices).toEqual(sortedPrices);
  });

  test('Sort products by Price High-Low', async () => {
    await inventoryPage.sortItems('hilo');
    const itemPrices = await inventoryPage.getAllItemPrices();
    const sortedPrices = [...itemPrices].sort((a, b) => b - a);
    expect(itemPrices).toEqual(sortedPrices);
  });

  test('Add a single item to the cart', async () => {
    await inventoryPage.addToCartByItemName('Sauce Labs Backpack');
    await expect(inventoryPage.cartBadge).toHaveText('1');
  });

  test('Remove an item from the cart from inventory page', async () => {
    await inventoryPage.addToCartByItemName('Sauce Labs Backpack');
    await expect(inventoryPage.cartBadge).toHaveText('1');
    await inventoryPage.removeFromCartByItemName('Sauce Labs Backpack');
    await expect(inventoryPage.cartBadge).toBeHidden();
  });

  test('Add multiple items to the cart', async () => {
    await inventoryPage.addToCartByItemName('Sauce Labs Backpack');
    await inventoryPage.addToCartByItemName('Sauce Labs Bike Light');
    await inventoryPage.addToCartByItemName('Sauce Labs Bolt T-Shirt');
    await expect(inventoryPage.cartBadge).toHaveText('3');
  });
});
