import { test, expect } from '@playwright/test';

test('verify login deteils', async ({ page }) => {
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
    await page.locator("//input[@placeholder='Username']").fill('Admin')
    await page.locator("//input[@placeholder='Password']").fill('admin123')
    await page.locator("//button[@type='submit']").click()
    await expect(page).toHaveURL("https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index")
  
})

test('verify valid username and invalid passward', async ({ page }) => {

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    await page.locator("(//input[@class='oxd-input oxd-input--active'])[1]").fill('Admin')
    await page.locator("//input[@placeholder='Password']").fill('admin128856r53')
    await page.locator("//button[contains(@class,'oxd-button oxd-button--medium')]").click()
    await expect(page).toHaveURL("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
})

test('verify invalid username and valid passward', async ({ page }) => {

    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
    await page.locator("//input[@placeholder='Username']").fill("vgvvhbv")
    await page.locator("//input[@placeholder='Password']").fill('admin123')
    await page.locator("//button[contains(@class,'oxd-button oxd-button--medium')]").click()
    await expect(page.locator("//p[text()='Invalid credentials']")).toBeVisible()

})

  test('verify invalid username and INvalid passward', async ({ page }) => {

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    await page.locator("//input[@placeholder='Username']").fill('cfxgewfchegh')
    await page.locator("//input[@placeholder='Password']").fill("vhghbb33")
    await page.locator("//button[@type='submit']").click()
    await expect(page.locator("//i[contains(@class,'oxd-icon bi-exclamation-circle')]/following-sibling::p[1]")).toBeVisible()
    

  })  




    


    


    
