/**
 * Test Helper Functions for E-Commerce Testing
 * Common utilities for login, product selection, cart, and checkout operations
 */

/**
 * Logs a test step with formatting
 * @param {string} message - The message to log
 */
function logStep(message) {
  console.log(`\n📍 ${message}`);
}

/**
 * Logs a success message
 * @param {string} message - The success message
 */
function logSuccess(message) {
  console.log(`✓ ${message}`);
}

/**
 * Logs an error message
 * @param {string} message - The error message
 */
function logError(message) {
  console.error(`❌ ${message}`);
}

/**
 * Login to Rahul Shetty Academy
 * @param {Page} page - Playwright page object
 * @param {string} username - Login username
 * @param {string} password - Login password
 */
async function loginToAcademy(page, username = 'rahulshettyacademy', password = 'learning') {
  logStep('Logging in to Rahul Shetty Academy');
  
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
  await page.waitForLoadState('networkidle');

  await page.fill('input[name="username"]', username);
  await page.fill('input[name="password"]', password);
  
  // Select dropdown
  await page.selectOption('select.form-control', 'stud').catch(() => {});
  
  // Check radio button
  await page.check('input[type="radio"]').catch(() => {});
  
  // Check all checkboxes
  const checkboxes = await page.locator('input[type="checkbox"]').all();
  for (const checkbox of checkboxes) {
    const isChecked = await checkbox.isChecked();
    if (!isChecked) {
      await checkbox.check().catch(() => {});
    }
  }

  // Click Sign In
  await page.click('#signInBtn');
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(2000);
  
  logSuccess('Successfully logged in');
}

/**
 * Find a product by name and add it to cart
 * @param {Page} page - Playwright page object
 * @param {string} productName - Name of the product to find
 * @returns {boolean} - True if product was found and added, false otherwise
 */
async function addProductToCart(page, productName) {
  logStep(`Looking for product: ${productName}`);
  
  const productCards = await page.locator('.card-body').all();
  
  for (let i = 0; i < productCards.length; i++) {
    const cardTitle = await productCards[i].locator('.card-title').textContent();
    
    if (cardTitle && cardTitle.toLowerCase().includes(productName.toLowerCase())) {
      logSuccess(`Found ${productName}`);
      
      // Click add to cart button
      await productCards[i].locator('button').click();
      await page.waitForTimeout(1500);
      
      logSuccess(`${productName} added to cart`);
      return true;
    }
  }
  
  logError(`${productName} not found`);
  return false;
}

/**
 * Navigate to cart and verify product is there
 * @param {Page} page - Playwright page object
 * @param {string} productName - Name of product to verify
 * @returns {boolean} - True if product is in cart
 */
async function verifyProductInCart(page, productName) {
  logStep('Navigating to cart');
  
  const cartLink = page.locator('a, button').filter({ hasText: /Cart/i }).first();
  if (await cartLink.isVisible()) {
    await cartLink.click();
  }
  
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(2000);
  
  const cartContent = await page.content();
  const isFound = cartContent.includes(productName);
  
  if (isFound) {
    logSuccess(`${productName} confirmed in cart`);
  } else {
    logError(`${productName} not found in cart`);
  }
  
  return isFound;
}

/**
 * Proceed to checkout
 * @param {Page} page - Playwright page object
 */
async function proceedToCheckout(page) {
  logStep('Proceeding to checkout');
  
  const checkoutBtn = page.locator('button').filter({ hasText: /Checkout/i }).first();
  if (await checkoutBtn.isVisible()) {
    await checkoutBtn.click();
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(2000);
    logSuccess('Checkout page loaded');
  }
}

/**
 * Verify product in checkout
 * @param {Page} page - Playwright page object
 * @param {string} productName - Name of product to verify
 * @returns {boolean} - True if product is in checkout
 */
async function verifyProductInCheckout(page, productName) {
  logStep('Verifying product in checkout');
  
  const checkoutContent = await page.content();
  const isFound = checkoutContent.includes(productName);
  
  if (isFound) {
    logSuccess(`${productName} verified in checkout`);
  } else {
    logError(`${productName} not found in checkout`);
  }
  
  return isFound;
}

module.exports = {
  logStep,
  logSuccess,
  logError,
  loginToAcademy,
  addProductToCart,
  verifyProductInCart,
  proceedToCheckout,
  verifyProductInCheckout
};
