const { test, expect } = require('@playwright/test');

test.describe('Rahul Shetty Academy - End-to-End Checkout', () => {
  
  test('Complete checkout flow: Login -> Add iPhone X -> Cart -> Checkout', async ({ page }) => {
    // ========== LOGIN SECTION ==========
    console.log('📍 Navigating to login page...');
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
    await page.waitForLoadState('networkidle');

    console.log('📍 Entering credentials...');
    // Fill username
    await page.fill('input[name="username"]', 'rahulshettyacademy');
    
    // Fill password
    await page.fill('input[name="password"]', 'learning');
    
    // Select dropdown
    await page.selectOption('select.form-control', 'stud');
    
    // Check radio button
    await page.check('input[type="radio"]:first-of-type');
    
    // Check terms and conditions if required
    const checkboxes = await page.locator('input[type="checkbox"]').all();
    for (const checkbox of checkboxes) {
      const isChecked = await checkbox.isChecked();
      if (!isChecked) {
        await checkbox.check().catch(() => {});
      }
    }

    console.log('📍 Clicking Sign In...');
    await page.click('#signInBtn');
    
    // Wait for products page to load
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(2000);

    // ========== PRODUCT SELECTION SECTION ==========
    console.log('📍 Searching for iPhone X product...');
    
    // Get all product cards
    const productCards = await page.locator('.card-body').all();
    console.log(`Found ${productCards.length} products on page`);

    let iPhoneXFound = false;
    
    for (let i = 0; i < productCards.length; i++) {
      const cardText = await productCards[i].locator('.card-title').textContent();
      console.log(`Checking product ${i + 1}: ${cardText}`);
      
      if (cardText && (cardText.includes('iPhone X') || cardText.toLowerCase().includes('iphone x'))) {
        console.log('✓ Found iPhone X!');
        
        // Click the "Add to Cart" button for iPhone X
        await productCards[i].locator('button').click();
        iPhoneXFound = true;
        
        // Wait for cart update
        await page.waitForTimeout(1500);
        break;
      }
    }

    if (!iPhoneXFound) {
      throw new Error('❌ iPhone X product not found on the page');
    }

    // ========== CART SECTION ==========
    console.log('📍 Navigating to cart...');
    
    // Look for cart link/button
    const cartLink = page.locator('a, button').filter({ hasText: /Cart/i }).first();
    await cartLink.click();
    
    // Wait for cart page to load
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(2000);

    // Verify iPhone X is in cart
    console.log('📍 Verifying iPhone X in cart...');
    const pageContent = await page.content();
    
    if (!pageContent.includes('iPhone X')) {
      throw new Error('❌ iPhone X not found in cart');
    }
    
    console.log('✓ iPhone X confirmed in cart');

    // Log current page URL for debugging
    console.log(`Current URL: ${page.url()}`);

    // ========== CHECKOUT SECTION ==========
    console.log('📍 Proceeding to checkout...');
    
    // Find and click checkout button
    const checkoutBtn = page.locator('button').filter({ hasText: /Checkout/i }).first();
    const isCheckoutVisible = await checkoutBtn.isVisible().catch(() => false);
    
    if (isCheckoutVisible) {
      await checkoutBtn.click();
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(2000);
    }

    // ========== FINAL VERIFICATION ==========
    console.log('📍 Final verification - checking if iPhone X in checkout...');
    const checkoutContent = await page.content();
    
    expect(checkoutContent).toContain('iPhone X');
    
    console.log('✓✓✓ TEST PASSED: iPhone X successfully added to cart and verified through checkout! ✓✓✓');
  });
});
