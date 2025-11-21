const { test, expect } = require('@playwright/test');

test('Sign Up page verification', async ({ page }) => {

  // Launch and open URL
  await page.goto('https://datafoundation-qa.iiit.ac.in/sign-up');

  // Fill fields
  await page.fill('#firstName', 'Hema');
  await page.fill('#lastName', 'Girish');
  await page.fill('#email', 'hema@example.com');
  await page.fill('#password', 'Test@123');
  await page.fill('#institution', 'IIIT Hyderabad');
  await page.fill('#designation', 'QA Engineer');

  // Click Submit
  await page.click('button[type="submit"]');

  // Assertion - check success message
  await expect(page.locator('text=Registration successful')).toBeVisible();
});

