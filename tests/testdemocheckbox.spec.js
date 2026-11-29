import test from '@playwright/test'
test("democheckbox",async({page})=>{
    await page.goto("https://selenium.qabible.in/check-box-demo.php")
    await page.getByLabel("Click on this check box").check()
  // await page.getByRole("Button", {name : "Select All"}).click()
   // await page.getByRole("Button" , {name :"Unselect All"}).click()
    //await page.locator("#check-box-one").click()
    await page.getByLabel("Check Box One").check()
    await page.waitForTimeout(3000)
    
})