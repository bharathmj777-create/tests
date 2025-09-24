 
import { test, expect } from '@playwright/test';

test('verify login deteils', async ({ page }) => {
await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
await page.locator("//input[@placeholder='Username']").fill('Admin')
await page.locator ("//input[@placeholder='Password']").fill('admin123')
await page.locator("//button[@type='submit']").click()
await page.locator("(//li[@class='oxd-main-menu-item-wrapper']//a)[2]").click()
await page.locator("//a[normalize-space(text())='Add Employee']").click()
await page.locator("//input[@placeholder='First Name']").fill('bharath')
await page.locator("//input[@placeholder='Last Name']").fill('mj')
await page.locator("//input[@type='checkbox']/following-sibling::span[1]").check()
await page.locator("(//label[normalize-space(text())='Username']/following::input)[1]").fill('sumanth')
await page.locator("(//label[normalize-space(text())='Password']/following::input)[1]").fill('bharath123')
await page.locator("//label[normalize-space(text())='Confirm Password']/following::input").fill('bharath123')
await page.locator("(//input[@type='radio']/following-sibling::span)[2]").check()
await page.locator("//button[@type='submit']").click()
await expect(page.locator("//li[contains(.,'Employee List')]")).toBeVisible()


})