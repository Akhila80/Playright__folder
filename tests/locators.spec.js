import test from "@playwright/test";

test("locators test",async({page})=>{
      await page.goto("https://selenium.qabible.in/form-submit.php")
      await page.locator("#validationCustom01").fill("ABC")
      await page.locator(".form-control").nth(1).fill("DEF")
      await page.locator("[placeholder='Username']").fill("abc80")
      await page.locator("//input[@placeholder='City']").fill("London")
      await page.locator("//*[@placeholder='State']").fill("Manchester")
      await page.getByPlaceholder("Zip").fill("12345")
      await page.getByLabel("Agree to terms and conditions").check()
      await page.getByRole("button",{name:"Submit form"}).click()
      await page.waitForTimeout(2000)

})  