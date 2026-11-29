import test from "@playwright/test";

test("locators test",async({page})=>{
      await page.goto("https://selenium.qabible.in/simple-form-demo.php")
      await page.locator("#single-input-field").fill("HELLO")
      await page.locator("#button-one").click()
      await page.locator(".form-control").nth(1).fill("20")
      await page.locator("#value-b").fill("30")
      await page.locator("#button-two").click()
      await page.waitForTimeout(2000)

})  