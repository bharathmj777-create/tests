import { test, expect } from '@playwright/test';

test('login withauto fill method', async ({ page }) => {

await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
const value1=(await page.locator('//p[text()="Username : Admin"]').textContent()).substring(11)
const value2=(await page.locator('//p[text()="Password : admin123"]').textContent()).substring(11)
console.log(value1)
console.log(value2)

await page.locator('//input[@name="username"]').fill(value1)
await page.locator('//input[@type="password"]').fill(value2)
await page.keyboard.press("Enter")


})
