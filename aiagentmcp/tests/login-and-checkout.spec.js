const { test, expect } = require('@playwright/test');

test.describe('E-Commerce Login and Checkout Flow', () => {
  test('should login, add Phone X to cart, checkout and verify product in cart', async ({ page }) => {
    // Navigate to login page
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');

    // Verify login page is loaded
    await expect(page).toHaveTitle(/LoginPage/);

    // Fill in login credentials
    const username = page.locator('[name="username"]');
    const password = page.locator('[name="password"]');
    
    await username.fill('rahulshettyacademy');
    await password.fill('learning');

    // Select dropdown for practice role (if required)
    const selectDropdown = page.locator('select.form-control');
    await selectDropdown.selectOption('stud');

    // Handle radio button (if present)
    const radioButton = page.locator('input[type="radio"]').first();
    await radioButton.check();

    // Handle checkbox/terms if present
    const termsCheckbox = page.locator('input[type="checkbox"]');
    if (await termsCheckbox.isVisible()) {
      await termsCheckbox.check();
    }

    // Click Sign In button
    const signInBtn = page.locator('#signInBtn');
    await signInBtn.click();

    // Wait for page to load after login
    await page.waitForURL('**/angularpractice/shop', { timeout: 10000 });

    // Find and add Phone X to cart
    const products = await page.locator('.card-title').all();
    let phoneXFound = false;

    for (const product of products) {
      const text = await product.textContent();
      if (text.includes('iPhone X') || text.toLowerCase().includes('phone x')) {
        // Get the parent card and find the Add button
        const card = await product.locator('..').locator('..').locator('..');
        const addButton = card.locator('button.btn-info, button:has-text("Add")').first();
        
        // Scroll into view and click
        await addButton.scrollIntoViewIfNeeded();
        await addButton.click();
        phoneXFound = true;
        
        console.log('Phone X added to cart');
        break;
      }
    }

    expect(phoneXFound).toBe(true);

    // Navigate to cart
    const cartButton = page.locator('a[routerlink="/angularpractise/cart"]');
    await cartButton.click();

    // Wait for cart page to load
    await page.waitForURL('**/angularpractise/cart');

    // Verify Phone X is in cart
    const cartItems = page.locator('p:has-text("iPhone X"), p:has-text("phone x"), h4');
    let phoneXInCart = false;

    const cartText = await page.content();
    if (cartText.includes('iPhone X') || cartText.toLowerCase().includes('phone x')) {
      phoneXInCart = true;
    }

    expect(phoneXInCart).toBe(true);

    // Proceed to checkout
    const checkoutBtn = page.locator('button:has-text("Checkout")');
    await checkoutBtn.click();

    // Wait for checkout page
    await page.waitForNavigation();

    // Verify product in checkout
    const checkoutContent = await page.content();
    expect(checkoutContent).toContain('iPhone X');

    console.log('Test passed: Phone X successfully added to cart and verified in checkout');
  });
});
