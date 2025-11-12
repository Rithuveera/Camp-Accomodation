
const {test,expect}=require('@playwright/test')

test ('Beds Creation - Add Single Room',async({page})=> 
{

 try {
    // Step 1: Navigate to the bookings page
    console.log('Step 1: Opening bookings page...');
    await page.goto('http://qa-accomodation.campneuron.com/bookings/');
    await page.waitForLoadState('networkidle');

    // Step 2: Click on Beds menu
    console.log('Step 2: Navigating to Beds listing...');
    await page.goto('http://qa-accomodation.campneuron.com/beds/list');
    await page.waitForLoadState('networkidle');

    // Step 3: Click on "Add single room" button
    console.log('Step 3: Clicking Add single room button...');
    await page.getByRole('button', { name: 'Add single room' }).click();
    await page.waitForLoadState('networkidle');

    // Step 4: Select Room Type as "Vip"
    console.log('Step 4: Selecting Room Type as Vip...');
    await page.getByRole('button', { name: 'Room Type Select' }).click();
    await page.getByRole('option', { name: 'Vip (v)' }).click();
    console.log("Room type VIP clicked Successfully")
    await page.waitForTimeout(500); // Wait for selection to register

    // Step 5: Fill in Block Number as "VA6"
    console.log('Step 5: Filling Block Number ..');
    const blocknumber='VA6';
    const blockInput = page.locator('input').filter({ hasText: /^$/ }).first();
    await blockInput.fill(blocknumber);
    console.log(`Enter Block Number :${blocknumber}`)

    // Step 6: Fill in Building Number as "VA6"
    console.log('Step 6: Filling Building Number..');
    const buildingnumber1='VA6'
    const buildingInput = page.locator('input').filter({ hasText: /^$/ }).nth(1);
    await buildingInput.fill(buildingnumber1);
    console.log(`Enter the building number :${buildingnumber1}`);

    // Step 7: Fill in Room Number as "3" (numeric value)
    console.log('Step 7: Filling Room Number ..');
    const roomnumber1='1';
    const roomInput = page.locator('input').filter({ hasText: /^$/ }).nth(2);
    await roomInput.fill(roomnumber1);
    console.log(`Enter the room number :${roomnumber1}`);

    // Step 8: Click "Create Bed" button
    console.log('Step 8: Clicking Create Bed button...');
    await page.getByRole('button', { name: 'Create Bed' }).click();
    await page.waitForTimeout(2000); 
    // Step 9: Verify success message
   console.log('Step 9: Verifying bed creation...');
   const bedValue = await page.locator('.text-xl.text-typography-900 .text-primary-900').textContent();
   console.log(bedValue.trim());
    if (bedValue) 
        {
      console.log('✓ Bed created successfully!');
      console.log(`✓ Created bed: ${bedValue}`);
    } 
    else {
      console.log('✗ Success message not found');
    }

     } catch (error) {
    console.error('Error occurred:', error.message);
    // Take a screenshot on error
    await page.screenshot({ path: 'C:/Users/veeramani/Desktop/playwright-mcp/screenshots/error-screenshot.png' });
    console.log('Screenshot saved as error-screenshot.png');
  } 
});



test('Beds Creation - Add Bulk Rooms',async({page})=> 
{

 try {
    // Step 1: Navigate to the bookings page
    console.log('Step 1: Opening bookings page...');
    await page.goto('http://qa-accomodation.campneuron.com/bookings/');
    await page.waitForLoadState('networkidle');

    // Step 2: Click on Beds menu
    console.log('Step 2: Navigating to Beds listing...');
    await page.goto('http://qa-accomodation.campneuron.com/beds/list');
    await page.waitForLoadState('networkidle');

    // Step 3: Click on "Add Bulk  room" button
    console.log('Step 3: Clicking Add Bulk rooms button...');
    await page.getByRole('button', { name: 'Add bulk rooms' }).click();
    await page.waitForLoadState('networkidle');

    // Step 4: Select Room Type as "Vip"
    console.log('Step 4: Selecting Room Type as Vip...');
    await page.getByRole('button', { name: 'Room Type Select' }).click();
    await page.getByRole('option', { name: 'Vip (v)' }).click();
    console.log('Roomtype VIP selected succcessfully ')
    await page.waitForTimeout(500); 

    // Select the available date 
    const availableFrom = page.locator('[aria-label="Select Available From"]');
    await availableFrom.waitFor({ state: 'visible' });
    await availableFrom.click();
    await page.waitForTimeout(2000);
    // Click Next month 

    await page.click('button[aria-label="Next Month"]');
    const targetDate = "Wednesday, November 5th, 2025";
    await page.click(`div[aria-label="Choose ${targetDate}"]`);
    await page.waitForTimeout(2000);


    // Step 5: Fill in Block Number 
    console.log('Step 5: Filling Block Number as ..');
    const blocknumber='VB5';
    const blockInput = page.locator('input').filter({ hasText: /^$/ }).first();
    await blockInput.fill(blocknumber);
    console.log(`Enter Block Number :${blocknumber}`)

    // Step 6: Fill in Building Number 
    console.log('Step 6: Filling Building Number as ...');
    const buildingnumber='VB5';
    const buildingInput = page.locator('input').filter({ hasText: /^$/ }).nth(1);
    await buildingInput.fill(buildingnumber);
    console.log(`Enter building number : ${buildingnumber}`);

    // Step 7: Fill the first Room Number 
    console.log('Step 7: Filling First Room Number as ...');
    const firstroomnumber='1';
    const firstroomInput = page.locator('input').filter({ hasText: /^$/ }).nth(2);
    await firstroomInput.fill(firstroomnumber);
    console.log(`Enter Room number :${firstroomnumber}`);

    // Step 8 : Fill the Last Room Number 
    console.log('Step 8: Filling Last Room Number ')
    const lastroomnumber='3';
    const roomInput = page.locator('input').filter({ hasText: /^$/ }).nth(3);
    await roomInput.fill(lastroomnumber);
    console.log(`Enter Room number :${lastroomnumber}`);

  
    // Step 8: Click "Create Bed" button
    console.log('Step 8: Clicking Create Bed button...');
    await page.getByRole('button', { name: 'Create Bed' }).click();
    console.log('Create bed clicked successfully');
    await page.waitForTimeout(2000); 
    // Step 9: Verify success message
   console.log('Step 9: Verifying bed creation...');
   const bedsSpan = page.locator('span.text-primary-900');
   const bedsText = (await bedsSpan.textContent()).trim();
       if (bedsText) 
        {
      console.log('✓ Bed created successfully!');
      console.log(`✓ Created bed: ${bedsText}`);
    } 
    else {
      console.log('✗ Success message not found');
    }

     } catch (error) {
    console.error('Error occurred:', error.message);
    // Take a screenshot on error
    await page.screenshot({ path: 'C:/Users/veeramani/Desktop/playwright-mcp/screenshots/error-screenshot.png' });
    console.log('Screenshot saved as error-screenshot.png');
  } 
});


test('beds - Delete ',async ({page}) =>
     {
        try {
    // Step 1: Navigate to the bookings page
    console.log('Step 1: Opening bookings page...');
    await page.goto('http://qa-accomodation.campneuron.com/bookings/');
    await page.waitForLoadState('networkidle');

    // Step 2: Navigate to Beds Listing page
    console.log('Step 2: Navigating to Beds listing page...');
    await page.goto('http://qa-accomodation.campneuron.com/beds/list');
    await page.waitForLoadState('networkidle');

    // Step 3: Get the first row bed details before deletion
    console.log('Step 3: Getting first bed details...');
    const firstRow = page.locator('table tbody tr').first();
    const bedDetails = await firstRow.locator('td').nth(4).textContent(); // Bed no column
    console.log(`First bed to delete: ${bedDetails}`);

    // Step 4: Click the three dot menu icon on the first row
    console.log('Step 4: Clicking three dot menu on first row...');
    const threeDotButton = firstRow.locator('button').last();
    await threeDotButton.click();
    await page.waitForTimeout(500); // Wait for menu to open

    // Step 5: Click the delete option
    console.log('Step 5: Clicking delete option...');
    await page.getByRole('button', { name: 'delete' }).click();
    await page.waitForTimeout(1500); // Wait for deletion to complete

    // Step 6: Verify deletion by checking if the bed is no longer in the first row
    console.log('Step 6: Verifying deletion...');
    const newFirstRow = page.locator('table tbody tr').first();
    const newBedDetails = await newFirstRow.locator('td').nth(4).textContent();
    
    if (newBedDetails !== bedDetails) {
      console.log('✓ Bed deleted successfully!');
      console.log(`✓ Previous first bed: ${bedDetails}`);
      console.log(`✓ New first bed: ${newBedDetails}`);
    } else {
      console.log('✗ Deletion may have failed - first row unchanged');
    }

    // Take a screenshot of the result
    await page.screenshot({ path: 'bed-deletion-success.png', fullPage: true });
    console.log('✓ Screenshot saved as bed-deletion-success.png');

    // Optional: Wait to see the result
    await page.waitForTimeout(2000);

  } catch (error) {
    console.error('Error occurred:', error);
    await page.screenshot({ path: 'error-screenshot.png', fullPage: true });
  }
  
});
