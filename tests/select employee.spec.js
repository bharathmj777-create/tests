import { test, expect } from '@playwright/test';

test('verify check box', async ({ page }) => {
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
    
    await page.locator("//input[@placeholder='Username']").fill("Admin")
    
    await page.locator("//input[@placeholder='Password']").fill("admin123")
    await page.locator("//button[@type='submit']").click()
    await page.locator("(//li[@class='oxd-main-menu-item-wrapper']//a)[2]").click()
    await page.locator("(//span[contains(@class,'oxd-checkbox-input oxd-checkbox-input--active')]//i)[1]").check()
    await expect(page.locator("//button[contains(.,'Delete Selected')]")).toBeVisible()
    


})