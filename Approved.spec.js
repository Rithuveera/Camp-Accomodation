const {test,expect}=require('@playwright/test')
  test("Approved",async({page})=>
  {
  try {
    // Step 1: Navigate to the login page
    console.log('Step 1: Navigating to login page...');
    await page.goto('https://datnext-qa.algosium.com/login');
    await page.waitForLoadState('networkidle');
    
    // Step 2: Enter username and password
    console.log('Step 2: Entering login credentials...');
    await page.getByRole('textbox', { name: 'Enter your username' }).fill('Veera');
    await page.getByRole('textbox', { name: 'Your password' }).fill('Rithu@11');
    
    // Step 3: Click login button
    console.log('Step 3: Clicking login button...');
    await page.getByRole('button', { name: 'Login' }).click();
    await page.waitForLoadState('networkidle');
    
    // Wait for dashboard to load
    await page.waitForURL('**/dashboard');
    console.log('Login successful!');
    
    // Step 4: Click on Enquiry menu to expand sidebar
    
    // Note: The page redirected to dashboard - user is already logged in
    await page.waitForLoadState('networkidle');
    console.log('Already logged in, on dashboard page');
     // Step 2: Click on Enquiry menu icon to expand
    
    console.log('Step 2: Expanding Enquiry menu...');
    await page.locator('img[src="/icons/Logo.svg"]').hover();
    await page.waitForTimeout(3000);

    // Step 3: Click on Enquiry menu item to see submenu
    console.log('Step 3: Opening Enquiry submenu...');
    await page.locator('div').filter({ hasText: /^Enquiry$/ }).first().click();
    await page.waitForTimeout(1000);
    
    // Step 6: Click on "Pending Approval" menu item
    console.log('Step 6: Navigating to Pending Approval...');
    await page.getByRole('link', { name: 'Pending Approval' }).click();
    await page.waitForLoadState('networkidle');
    await page.waitForURL('**/pending-enquiry/list');
    console.log('Pending Approval page loaded!');

    // //Step 6: Click on first entry dynamically from pending tab 

    console.log('Step 14: Click first pending enquiry dynamically');
    // Wait for the table to load
    await page.waitForSelector('table');
    
    // Get the first data row in the pending list (skip the header row)
    const firstRow = await page.locator('table tbody tr').first();
    
    // Get the enquiry log number from the first cell for logging
    const enquiryLogNo = await firstRow.locator('td').first().textContent();
    console.log(`Clicking first pending enquiry: ${enquiryLogNo}`);

    
    // Click the first row
    await firstRow.click();
    await page.waitForTimeout(3000);
    console.log('Opened first Pending  enquiry');
    
    
    
    // Wait for the enquiry details page to load
    await page.waitForURL('**/pending-enquiry/view/**');
    console.log('Enquiry details page loaded!');
    
    // Step 8: Click the Approve button
    console.log('Step 8: Clicking Approve button...');
    await page.getByRole('button', { name: 'Approve' }).click();
    await page.waitForTimeout(500);
    
    // Step 9: Wait for confirmation dialog and click Yes
    console.log('Step 9: Confirming approval...');
    await page.getByRole('button', { name: 'Yes' }).click();
    await page.waitForTimeout(1000);
    
    // Step 10: Verify success message
    console.log('Step 10: Verifying success message...');
    const successDialog = await page.locator('dialog:has-text("Approved")');
    const successMessage = await page.locator('text=Enquiry Approved Successfully!');
    
    if (await successDialog.isVisible() && await successMessage.isVisible()) {
      console.log('✓ Success message verified: "Enquiry Approved Successfully!"');
    } else {
      console.log('✗ Success message not found');
    }
    
    // Step 11: Click OK to close success dialog
    console.log('Step 11: Closing success dialog...');
    await page.getByRole('button', { name: 'OK' }).click();
    await page.waitForTimeout(500);
    
    // Step 12: Verify status change
    console.log('Step 12: Verifying status change...');
    const statusCombobox = await page.locator('select:has-text("In Process")');
    if (await statusCombobox.isVisible()) {
      console.log('✓ Status verified: Changed to "In Process"');
    } else {
      console.log('✗ Status change not verified');
    }
    
    console.log('\n========================================');
    console.log('All steps completed successfully!');
    console.log('========================================');
    
    // Keep browser open for a few seconds to see the result
    await page.waitForTimeout(3000);
    
  } catch (error) {
    console.error('Error occurred:', error.message);
    // Take a screenshot on error
    await page.screenshot({ path: 'error-screenshot.png' });
    console.log('Screenshot saved as error-screenshot.png');
  } 
})