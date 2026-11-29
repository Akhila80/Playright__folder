//page fixture is used to create a new page for each test//
import test from '@playwright/test'
test("locators test", async ({ page }) => {
    await page.goto("https://www.dubaifitnesschallenge.com/")
    await page.waitForTimeout(3000)

})
test("obsqura locators test", async ({ page }) => {
    await page.goto("https://selenium.qabible.in/form-submit.php")
    await page.locator("#validationCustom01").fill("Akhila")
    await page.locator(".form-control").nth(1).fill("Anil")
    await page.locator("[placeholder='Username']").fill("ak8086")
    await page.locator("//input[@placeholder='City']").fill("USA")
    await page.locator("//*[@placeholder='State']").fill("calofornia")
    await page.getByPlaceholder("Zip").fill("123")
    await page.getByLabel("Agree to terms and conditions").check()
    await page.getByRole("button", { name: "submit form" }).click()
    await page.waitForTimeout(3000)

})
test("simple form demo",async({page})=>{
    await page.goto("https://selenium.qabible.in/simple-form-demo.php")
    await page.getByPlaceholder("Message").fill("Hello")
    await page.getByRole("button",{name: "Show Message"}).click()
    await page.locator("#value-a").fill("12")
    await page.locator("#value-b").fill("10")
    const amout=await page.getByRole("button",{name : "Get Total"}).click()
    await page.waitForTimeout(3000)
})
test.only("new test",async({page})=>{
    await page.goto("https://www.obsqurazone.com/contact-us/")
    await page.locator("#input_3_1").fill("Giri")
    await page.locator(".large").nth(1).fill("89562387")
    await page.locator("#input_3_3").fill("ak123@gmail.com")
    await page.locator("#input_3_4").fill("USA")
    await page.locator(".textarea.large").fill("need an enquiry about a course")
    await page.locator(".recaptcha-checkbox-border").click()
    
    await page.waitForTimeout(3000)
})