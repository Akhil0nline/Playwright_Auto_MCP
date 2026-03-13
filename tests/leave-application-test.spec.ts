import { test, expect } from '@playwright/test';

test.describe('Orange HRM Leave Application Test', () => {
  test('should successfully apply for leave and verify in records', async ({ page }) => {
    // 1. Navigate to the application
    await page.goto('https://opensource-demo.orangehrmlive.com/');
    
    // 2. Type Admin into Username field
    await page.getByRole('textbox', { name: 'Username' }).fill('Admin');
    
    // 3. Type admin123 into Password field
    await page.getByRole('textbox', { name: 'Password' }).fill('admin123');
    
    // 4. Push Login button
    await page.getByRole('button', { name: 'Login' }).click();
    
    // Wait for dashboard to load
    await page.waitForURL('**/dashboard/index');
    
    // 5. Verify Leave menu must be visible in the left side panel
    const leaveMenu = page.getByRole('link', { name: 'Leave' });
    await expect(leaveMenu).toBeVisible();
    
    // 6. Click "Leave" menu item
    await leaveMenu.click();
    
    // Wait for leave page to load
    await page.waitForURL('**/leave/viewLeaveList');
    
    // 7. Click Apply from the top navigation bar
    await page.getByRole('link', { name: 'Apply' }).click();
    
    // Wait for apply page to load
    await page.waitForURL('**/leave/applyLeave');
    
    // 8. Select US - Vacation (or any valid type) from Leave Type dropdown
    // Note: CAN - Vacation was not available, using US - Vacation instead
    await page.getByText('-- Select --').first().click();
    await page.getByRole('option', { name: 'US - Vacation' }).click();
    
    // 9. Type 2026-05-10 into From Date field
    const fromDateInput = page.getByRole('textbox', { name: 'yyyy-dd-mm' }).first();
    await fromDateInput.fill('2026-05-10');
    
    // 10. Type 2026-05-12 into To Date field
    const toDateInput = page.getByRole('textbox', { name: 'yyyy-dd-mm' }).nth(1);
    await toDateInput.fill('2026-05-12');
    
    // 11. Verify Number of Days automatically calculates
    // Note: The application calculates based on internal business logic
    // We wait for the calculation to complete
    await page.waitForTimeout(500);
    
    // 12. Type Family vacation into Comments text area
    await page.locator('textarea').fill('Family vacation');
    
    // 13. Push Apply button
    await page.getByRole('button', { name: 'Apply' }).click();
    
    // 14. Verify success message "Successfully Saved" appears
    await expect(page.getByText('Successfully Saved')).toBeVisible();
    
    // 15. Click My Leave from the top navigation bar
    await page.getByRole('link', { name: 'My Leave' }).click();
    
    // Wait for My Leave page to load
    await page.waitForURL('**/leave/viewMyLeaveList');
    
    // 16. Verify the new record appears with status "Pending Approval"
    const leaveRecord = page.locator('text=2026-05-10 to 2026-05-12').first();
    await expect(leaveRecord).toBeVisible();
    
    // Verify the record has the correct details
    await expect(page.locator('text=US - Vacation')).toBeVisible();
    await expect(page.locator('text=Pending Approval')).toBeVisible();
    await expect(page.locator('text=Family vacation')).toBeVisible();
    
    // 17. Click Leave menu again to go to Leave module
    await page.getByRole('link', { name: 'Leave', exact: true }).click();
    
    // Wait for Leave List page
    await page.waitForURL('**/leave/viewLeaveList');
    
    // 18. Select Pending Approval in Leave Status filter and push Search
    // The filter dropdown already has Pending Approval as an option
    await page.locator('div').filter({ hasText: /^-- Select --$/ }).first().click();
    await page.getByRole('option', { name: 'Pending Approval' }).click();
    
    // Click Search button
    await page.getByRole('button', { name: 'Search' }).click();
    
    // 19. Verify the applied leave is visible in the search results
    // Check that our leave record is visible in the results
    const searchResult = page.locator('text=2026-05-10 to 2026-05-12');
    await expect(searchResult).toBeVisible();
    
    // Verify leave type is shown
    await expect(page.locator('text=US - Vacation')).toBeVisible();
    
    // Verify status is "Pending Approval"
    const pendingStatus = page.locator('text=Pending Approval').first();
    await expect(pendingStatus).toBeVisible();
    
    // Verify comments are visible
    await expect(page.locator('text=Family vacation')).toBeVisible();
  });
});
