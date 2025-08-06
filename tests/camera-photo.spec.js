const { test, expect } = require('@playwright/test');

test('Address modal appears after clicking shipping link on a random product', async ({ page }) => {
  // Step 1: Navigate to the Camera & Photo category page
  await page.goto('https://demo.nopcommerce.com/camera-photo');

  // Step 2: Select and click a random product item card
  const productCards = page.locator('.product-item');  
  // Locate all product cards
  const count = await productCards.count();    
  // Count how many products exist
  const randomIndex = Math.floor(Math.random() * count); 
  // Generate a random index
  await productCards.nth(randomIndex).click();                      
  // Click a random product

  // Step 3: Locate and click the "Please select the address you want to ship to" link
  const shippingLink = page.locator('a.open-estimate-shipping-popup').first(); 
  // Link that opens the modal
  await expect(shippingLink).toBeVisible();                         
  // Ensure it's visible before interacting
  await shippingLink.click();                                       
  // Click to open the modal

  // Step 4: Assert that the shipping address modal appears
  const modal = page.locator('.mfp-content .estimate-shipping-popup');           
  // Modal container
  await expect(modal).toBeVisible();                                
  // Confirm it is now visible
});
