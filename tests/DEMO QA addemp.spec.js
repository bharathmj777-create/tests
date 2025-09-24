
import {test,expect} from '@playwright/test'
test ('verify Demo Qa text box field',async ({page})=>{
 
await page.goto('https://demoqa.com/')
await page.locator("//h5[normalize-space(text())='Elements']").click()
await page.locator("https://demoqa.com/text-box").click()
await page.locator (" ")

})  