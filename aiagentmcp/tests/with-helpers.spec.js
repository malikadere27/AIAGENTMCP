const { test, expect } = require('@playwright/test');
const {
  logStep,
  logSuccess,
  loginToAcademy,
  addProductToCart,
  verifyProductInCart,
  proceedToCheckout,
  verifyProductInCheckout
} = require('./helpers/ecommerce.helpers');

test.describe('E-Commerce Checkout Tests', () => {
  
  test('Complete checkout flow using helper functions', async ({ page }) => {
    // Login
    await loginToAcademy(page);
    
    // Add iPhone X to cart
    const isAdded = await addProductToCart(page, 'iPhone X');
    expect(isAdded).toBe(true);
    
    // Verify in cart
    const isInCart = await verifyProductInCart(page, 'iPhone X');
    expect(isInCart).toBe(true);
    
    // Checkout
    await proceedToCheckout(page);
    
    // Final verification
    const isInCheckout = await verifyProductInCheckout(page, 'iPhone X');
    expect(isInCheckout).toBe(true);
    
    logSuccess('✓✓✓ COMPLETE TEST PASSED ✓✓✓');
  });

  test('Add SAMSUNG M01 to cart and verify', async ({ page }) => {
    // Login
    await loginToAcademy(page);
    
    // Add SAMSUNG M01 to cart
    const isAdded = await addProductToCart(page, 'SAMSUNG M01');
    expect(isAdded).toBe(true);
    
    // Verify in cart
    const isInCart = await verifyProductInCart(page, 'SAMSUNG M01');
    expect(isInCart).toBe(true);
    
    logSuccess('SAMSUNG M01 successfully added and verified');
  });

  test('Multiple products checkout', async ({ page }) => {
    // Login
    await loginToAcademy(page);
    
    // Add first product
    const product1Added = await addProductToCart(page, 'iPhone X');
    expect(product1Added).toBe(true);
    
    // Add second product
    const product2Added = await addProductToCart(page, 'SAMSUNG M01');
    expect(product2Added).toBe(true);
    
    // Verify both in cart
    const cart1 = await verifyProductInCart(page, 'iPhone X');
    const cart2 = await verifyProductInCart(page, 'SAMSUNG M01');
    
    expect(cart1 && cart2).toBe(true);
    
    logSuccess('All products verified in cart');
  });
});
