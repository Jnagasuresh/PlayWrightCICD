# SauceDemo Playwright Automation Suite

## Project Title & Description
**SauceDemo Automation Suite** is a comprehensive end-to-end (E2E) UI testing framework built for the [SauceDemo](https://www.saucedemo.com/) website. It provides automated test coverage for key user journeys including authentication, product interaction, cart management, and checkout flows. The suite uses modern web testing practices to ensure the reliability and stability of the application.

## Tech Stack
- **[Playwright](https://playwright.dev/)**: For fast, reliable, and capable browser automation.
- **[TypeScript](https://www.typescriptlang.org/)**: For static typing and modern JavaScript features.
- **[Node.js](https://nodejs.org/)**: The runtime environment executing the test scripts.
- **Page Object Model (POM)**: A design pattern used to reduce code duplication, improve test maintenance, and abstract page interactions.

## Project Structure
The repository is organized following best practices for a scalable Playwright testing suite:

```text
├── .env                    # Environment variables (e.g., credentials, base URLs)
├── playwright.config.ts    # Centralized Playwright configuration
├── package.json            # Project dependencies and custom npm scripts
├── pages/                  # Page Object Model (POM) classes
│   ├── CartPage.ts
│   ├── CheckoutPage.ts
│   ├── InventoryPage.ts
│   └── LoginPage.ts
├── tests/                  # Playwright test specs (.spec.ts files)
│   ├── authentication.spec.ts
│   ├── e2eCheckout.spec.ts
│   ├── edgeCases.spec.ts
│   └── productInteraction.spec.ts
└── utils/                  # Helper functions and reusable utilities
    └── helpers.ts          # Generic utility functions for tasks like data generation
```

## Prerequisites
Before setting up the project locally, ensure you have the following installed:
- **Node.js**: Version 18.x or higher (v20.x recommended)
- **npm**: Version 8.x or higher

## Installation Guide
Follow these step-by-step instructions to get the project running on your local machine:

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd PW
   ```

2. **Install project dependencies:**
   ```bash
   npm install
   ```

3. **Install Playwright browsers:**
   ```bash
   npx playwright install --with-deps
   ```

4. **Environment setup:**
   Ensure your `.env` file is properly configured in the root directory with the necessary SAUCE_USERNAME and SAUCE_PASSWORD variables.

## Execution Commands

You can run the tests using Playwright's CLI. Below are the most common execution commands:

- **Run all tests (default headless mode):**
  ```bash
  npx playwright test
  ```

- **Run tests in headed mode (visible browser):**
  ```bash
  npx playwright test --headed
  ```

- **Run specific browser projects (Chromium, Firefox, or WebKit):**
  ```bash
  npx playwright test --project=chromium
  npx playwright test --project=firefox
  npx playwright test --project=webkit
  ```

- **Generate and open the HTML report:**
  ```bash
  npx playwright show-report
  ```

## Test Coverage Summary
The test suite consists of **20 detailed test cases** divided into four main functional areas to ensure comprehensive application coverage:

### 1. Login Authentication
1. **Successful Login:** Logging in with a valid standard user.
2. **Locked Out User:** Attempting login with a locked-out user and validating the error message.
3. **Invalid Username:** Testing login with an unregistered username.
4. **Invalid Password:** Testing login with incorrect credentials.
5. **Logout Functionality:** Successfully logging out and redirecting to the login screen.

### 2. Products (Inventory)
6. **Sort A-Z:** Sorting products in alphabetical order.
7. **Sort Z-A:** Sorting products in reverse alphabetical order.
8. **Sort Low to High:** Sorting products by price ascending.
9. **Sort High to Low:** Sorting products by price descending.
10. **Product Details View:** Navigating to an individual product's detailed page and verifying information.

### 3. Cart Management
11. **Add Single Item:** Adding one product to the cart and verifying the cart badge.
12. **Add Multiple Items:** Adding several products and verifying accurate cart counts.
13. **Remove Item from Inventory:** Removing a previously added item directly from the inventory page.
14. **Remove Item from Cart Page:** Navigating to the cart and removing an item there.
15. **Persist Cart Data:** Verifying cart items persist when navigating away and back to the cart.

### 4. Checkout Flow
16. **Valid Checkout:** Successfully completing the end-to-end checkout flow with valid details.
17. **Empty First Name:** Verifying validation error when first name is left blank.
18. **Empty Last Name:** Verifying validation error when last name is left blank.
19. **Empty Postal Code:** Verifying validation error when postal code is left blank.
20. **Checkout Total Calculation:** Ensuring item total, tax, and total match the calculated cart values correctly.

## Design Pattern Explanation
This framework utilizes the **Page Object Model (POM)** alongside a **BasePage/Component structure** for the following reasons:
- **Separation of Concerns:** Test files (`.spec.ts`) only contain assertions and business logic flow, while page files (`.ts`) contain all the underlying Playwright locator logic and UI actions.
- **BasePage Structure:** By implementing a BasePage class, common actions (like `page.goto()`, waiting for locators, or interacting with a header component) can be abstracted easily to keep our specific `LoginPage` or `InventoryPage` focused strictly on unique functions. 
- **Maintainability:** If the SauceDemo UI changes (e.g., login button CSS selector), updates are required in only one place—the Page Object—rather than across dozens of different test files.

## CI/CD Integration
Here is a sample GitHub Actions workflow snippet (`.github/workflows/playwright.yml`) configured to automatically execute this test suite upon pushing code:

```yaml
name: Playwright Tests
on:
  push:
    branches: [ main, master ]
  pull_request:
    branches: [ main, master ]

jobs:
  test:
    timeout-minutes: 60
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v4
    - uses: actions/setup-node@v4
      with:
        node-version: 18
    - name: Install dependencies
      run: npm ci
    - name: Install Playwright Browsers
      run: npx playwright install --with-deps
    - name: Run Playwright tests
      run: npx playwright test
      env:
        SAUCE_USERNAME_STANDARD: ${{ secrets.SAUCE_USERNAME_STANDARD }}
        SAUCE_PASSWORD: ${{ secrets.SAUCE_PASSWORD }}
    - uses: actions/upload-artifact@v4
      if: always()
      with:
        name: playwright-report
        path: playwright-report/
        retention-days: 30
```
