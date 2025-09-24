import { test, expect } from '@playwright/test';

test(' verify drop down button', async ({ page }) => {
await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
await page.locator("//input[@placeholder='Username']").fill('Admin')
await page.locator("//input[@placeholder='Password']").fill('admin123')
await page.locator("//button[contains(@class,'oxd-button oxd-button--medium')]").click()
await page.locator("(//div[@class='oxd-select-text--after']//i)[3]").click()
//await page.locator("(//div[@class='oxd-select-text--after']//i)[3]").selectOption('Automation Tester')


})














