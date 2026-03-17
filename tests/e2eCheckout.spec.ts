import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutStepOnePage, CheckoutStepTwoPage, CheckoutCompletePage } from '../pages/CheckoutPage';

test.describe('E2E Checkout Flow Tests', () => {
  let inventoryPage: InventoryPage;
  let cartPage: CartPage;
  let stepOnePage: CheckoutStepOnePage;
  let stepTwoPage: CheckoutStepTwoPage;
  let completePage: CheckoutCompletePage;

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    inventoryPage = new InventoryPage(page);
    cartPage = new CartPage(page);
    stepOnePage = new CheckoutStepOnePage(page);
    stepTwoPage = new CheckoutStepTwoPage(page);
    completePage = new CheckoutCompletePage(page);
    
    await loginPage.goto();
    await loginPage.login(process.env.SAUCE_USERNAME_STANDARD!, process.env.SAUCE_PASSWORD!);
  });

  test('E2E Checkout: Single item', async () => {
    await inventoryPage.addToCartByItemName('Sauce Labs Backpack');
    await inventoryPage.goToCart();
    await cartPage.proceedToCheckout();
    await stepOnePage.fillInformation('John', 'Doe', '12345');
    await stepOnePage.continueToNextStep();
    await stepTwoPage.finishCheckout();
    await expect(completePage.completeHeader).toHaveText('Thank you for your order!');
  });

  test('E2E Checkout: Multiple items', async () => {
    await inventoryPage.addToCartByItemName('Sauce Labs Backpack');
    await inventoryPage.addToCartByItemName('Sauce Labs Bike Light');
    await inventoryPage.goToCart();
    await cartPage.proceedToCheckout();
    await stepOnePage.fillInformation('Jane', 'Smith', '67890');
    await stepOnePage.continueToNextStep();
    const purchasedItems = await stepTwoPage.getCartItemNames();
    expect(purchasedItems).toContain('Sauce Labs Backpack');
    expect(purchasedItems).toContain('Sauce Labs Bike Light');
    await stepTwoPage.finishCheckout();
    await expect(completePage.completeHeader).toHaveText('Thank you for your order!');
  });

  test('Checkout step 1 validation: Missing First Name', async () => {
    await inventoryPage.addToCartByItemName('Sauce Labs Backpack');
    await inventoryPage.goToCart();
    await cartPage.proceedToCheckout();
    await stepOnePage.fillInformation('', 'Doe', '12345');
    await stepOnePage.continueToNextStep();
    await expect(stepOnePage.errorMessage).toHaveText('Error: First Name is required');
  });

  test('Checkout step 1 validation: Missing Last Name', async () => {
    await inventoryPage.addToCartByItemName('Sauce Labs Backpack');
    await inventoryPage.goToCart();
    await cartPage.proceedToCheckout();
    await stepOnePage.fillInformation('John', '', '12345');
    await stepOnePage.continueToNextStep();
    await expect(stepOnePage.errorMessage).toHaveText('Error: Last Name is required');
  });

  test('Checkout step 1 validation: Missing Postal Code', async () => {
    await inventoryPage.addToCartByItemName('Sauce Labs Backpack');
    await inventoryPage.goToCart();
    await cartPage.proceedToCheckout();
    await stepOnePage.fillInformation('John', 'Doe', '');
    await stepOnePage.continueToNextStep();
    await expect(stepOnePage.errorMessage).toHaveText('Error: Postal Code is required');
  });
});
