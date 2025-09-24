import {test,expect} from '@playwright/test'


const Addemployees=  {
   
     emp1: {
    firstname:"Bharath",
    lastname:"MJ"
     },

     emp2: {
        firstname:"manju",
        lastname:"Gowda"
     },
     
     emp3: {
         firstname:"sumanth",
         lastname:"P N"
     },

       emp4:  {
          firstname:"Raju",
          lastname:"G"
       }


    };


       for (let EMPAdd in Addemployees){

        
test (`verify Add employee - ${EMPAdd}`,async ({page})=>{

    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    await page.getByRole('textbox',{name:'Username'}).fill("Admin");
    await page.getByRole('textbox',{name:'Password'}).fill("admin123");
    await page.getByRole('button',{name:'Login'}).click();
    await page.getByRole('link',{name:'PIM'}).click();
    await page.locator("//a[normalize-space(text())='Add Employee']").click()
    await page.getByPlaceholder('First Name').fill(Addemployees[EMPAdd].firstname);
    await page.getByPlaceholder('Last Name').fill(Addemployees[EMPAdd].lastname);
    await page.getByRole('button',{name:'save'}).click();
    await expect(page.getByRole('herading',{name:'Personal Details'})).toBeVisible();
    await page.locator("//1i[contains(.,Employee List')]").click()
       
       })

       }

