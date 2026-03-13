const { test, expect } = require('@playwright/test');

test.describe('E-Commerce Login and Checkout Flow', () => {
  test('should login, add iPhone X to cart, checkout and verify product', async ({ page }) => {
    // Step 1: Navigate to login page
    console.log('Step 1: Navigating to login page...');
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
    
    // Wait for page to fully load
    await page.waitForTimeout(2000);

    // Step 2: Fill in login credentials
    console.log('Step 2: Filling login credentials...');
    await page.fill('input[name="username"]', 'rahulshettyacademy');
    await page.fill('input[name="password"]', 'learning');

    // Step 3: Select dropdown option for practice
    console.log('Step 3: Selecting dropdown option...');
    await page.selectOption('select.form-control', 'stud');

    // Step 4: Check radio button
    console.log('Step 4: Checking radio button...');
    const radioButtons = await page.$$('input[type="radio"]');
    if (radioButtons.length > 0) {
      await page.check('input[type="radio"]');
    }

    // Step 5: Check checkboxes if present
    console.log('Step 5: Checking checkboxes if present...');
    const checkboxes = await page.$$('input[type="checkbox"]');
    for (const checkbox of checkboxes) {
      const isChecked = await checkbox.evaluate(el => el.checked);
      if (!isChecked) {
        await checkbox.check().catch(() => {});
      }
    }

    // Step 6: Click Sign In button
    console.log('Step 6: Clicking Sign In button...');
    await page.click('#signInBtn');
    
    // Wait for navigation to shopping page
    await page.waitForTimeout(3000);

    // Step 7: Find and add iPhone X to cart
    console.log('Step 7: Looking for iPhone X product and adding to cart...');
    
    const allProducts = await page.$$('.card');
    let productFound = false;

    for (const product of allProducts) {
      const productTitle = await product.$eval('.card-title', el => el.textContent?.toLowerCase() || '');
      
      if (productTitle.includes('iphone x') || productTitle.includes('phone x')) {
        console.log('Found iPhone X product');
        
        // Click the Add to cart button for this product
        const addButton = await product.$('button');
        if (addButton) {
          await addButton.click();
          console.log('Clicked Add to cart button');
          productFound = true;
          await page.waitForTimeout(1000);
        }
        break;
      }
    }

    if (!productFound) {
      throw new Error('iPhone X product not found on the page');
    }

    // Step 8: Navigate to cart
    console.log('Step 8: Navigating to cart...');
    await page.waitForTimeout(1000);
    
    // Try different selectors for cart button
    const cartButton = await page.$('a:has-text("Cart")') || 
                       await page.$('button:has-text("Cart")') ||
                       await page.$('[routerlink*="cart"]');
    
    if (cartButton) {
      await cartButton.click();
    } else {
      // Alternative: navigate by URL
      await page.goto('https://rahulshettyacademy.com/angularpractice/shop/checkout');
    }

    await page.waitForTimeout(2000);

    // Step 9: Verify product is in cart
    console.log('Step 9: Verifying iPhone X is in cart...');
    const cartPageContent = await page.content();
    
    const productInCart = cartPageContent.includes('iPhone X') || 
                         cartPageContent.toLowerCase().includes('iphone x');
    
    if (!productInCart) {
      throw new Error('iPhone X not found in cart');
    }
    console.log('iPhone X confirmed in cart');

    // Step 10: Proceed to checkout
    console.log('Step 10: Proceeding to checkout...');
    const checkoutButton = await page.$('button:has-text("Checkout")') ||
                          await page.$('button:has-text("proceed")') ||
                          await page.$('[class*="checkout"]');
    
    if (checkoutButton) {
      await checkoutButton.click();
      await page.waitForTimeout(2000);
    }

    // Step 11: Final verification in checkout
    console.log('Step 11: Verifying product in checkout...');
    const checkoutContent = await page.content();
    expect(checkoutContent).toContain('iPhone X');

    console.log('✓ Test passed: iPhone X successfully added to cart and verified in checkout');
  });
});
