# AIAgent Playwright Testing Project

A comprehensive Playwright testing suite for the AIAgent MCP project with E-Commerce flow examples.

## Setup

### Prerequisites
- Node.js 18+ installed
- npm package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. Install Playwright browsers (Chromium, Firefox, WebKit):
```bash
npx playwright install
```

## Running Tests

### Run all tests
```bash
npm test
```

### Run tests with browser visible
```bash
npm run test:headed
```

### Run tests in interactive UI mode
```bash
npm run test:ui
```

### Debug tests
```bash
npm run test:debug
```

### View HTML test report
```bash
npm run test:report
```

### Run specific test file
```bash
npm test -- tests/checkout-flow.spec.js
```

### Run tests matching pattern
```bash
npm test -- checkout
```

### Run in specific browser
```bash
npm test -- --project=chromium
npm test -- --project=firefox
npm test -- --project=webkit
```

## Project Structure

```
.
├── tests/                           # Test files
│   ├── example.spec.js              # Basic Playwright examples
│   ├── checkout-flow.spec.js        # Main e-commerce checkout test
│   ├── e2e-checkout.spec.js         # Alternative checkout implementation
│   ├── login-and-checkout.spec.js   # Detailed login and checkout flow
│   ├── with-helpers.spec.js         # Tests using helper functions
│   └── helpers/
│       └── ecommerce.helpers.js     # Reusable helper functions
├── playwright.config.js             # Playwright configuration
├── package.json                     # Project dependencies
└── README.md                        # This file
```

## Test Files Description

### `checkout-flow.spec.js` (Recommended)
Complete e-commerce checkout flow:
1. Navigate to https://rahulshettyacademy.com/loginpagePractise/
2. Sign in with credentials (username: rahulshettyacademy, password: learning)
3. Select iPhone X product
4. Add iPhone X to cart
5. Navigate to cart
6. Verify product in cart
7. Proceed to checkout
8. Verify product in checkout

### `with-helpers.spec.js`
Tests using reusable helper functions for cleaner, more maintainable code:
- Complete checkout flow
- Add SAMSUNG M01 to cart
- Multiple products checkout

### Helper Functions (`ecommerce.helpers.js`)
Reusable functions:
- `loginToAcademy(page)` - Login automation
- `addProductToCart(page, productName)` - Find and add product
- `verifyProductInCart(page, productName)` - Verify in cart
- `proceedToCheckout(page)` - Navigate to checkout
- `verifyProductInCheckout(page, productName)` - Verify in checkout

## Playwright Configuration

The `playwright.config.js` file contains:
- Test directory: `./tests`
- Supported browsers: Chromium, Firefox, WebKit
- Parallel execution enabled
- HTML reporting enabled
- Screenshot on failure
- Video trace on failure

## Test Credentials

For Rahul Shetty Academy tests:
- Username: `rahulshettyacademy`
- Password: `learning`
- Role: `stud`

## Best Practices Used

- Clear, descriptive test names
- Meaningful logging/console output
- Proper wait strategies (networkidle, timeouts)
- Error handling and assertions
- Helper functions for code reusability
- Console logging for test progress tracking

## Resources

- [Playwright Documentation](https://playwright.dev/)
- [Playwright Test API](https://playwright.dev/docs/api/class-test)
- [Best Practices](https://playwright.dev/docs/best-practices)
- [Debugging Tests](https://playwright.dev/docs/debug)
