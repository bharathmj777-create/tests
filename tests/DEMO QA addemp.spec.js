
import {test,expect} from '@playwright/test'
test ('verify Demo Qa text box field',async ({page})=>{
 
await page.goto('https://demoqa.com/')
await page.locator("//h5[normalize-space(text())='Elements']").click()
await page.locator("//span[text()='Text Box']").click()
await page.locator('//input[@placeholder="Full Name"]').fill("BHARATH MJ")
await page.locator("#userEmail").fill("bharathmj777@gmail.com")
await page.locator("#currentAddress").fill("bengaluru")
await page.locator("#permanentAddress").fill("bengaluru")
await page.locator("#submit").click

})  