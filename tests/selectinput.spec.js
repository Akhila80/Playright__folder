import { test, expect } from "@playwright/test";

test("selectinput test", async ({ page }) => {
    await page.goto("https://selenium.qabible.in/radio-button-demo.php")

    const inputform =page.getByRole("link",{name:" Input Form"})
    await inputform.click()
    const selectinput=page.getByRole("link",{name: "Select Input"})
    await selectinput.click()
    const selectdropdown=page.locator("#single-input-field")
    await selectdropdown.selectOption("Yellow")
    await expect(selectdropdown).toContainText("Yellow")

     await page.waitForTimeout(20000)

})
test.only("multilocators", async ({ page }) => {
    await page.goto("https://selenium.qabible.in/radio-button-demo.php")
    const inputform =page.getByRole("link",{name:" Input Form"})
    await inputform.click()
    const selectinput=page.getByRole("link",{name: "Select Input"})
    await selectinput.click()
    const selectdropdown=page.locator('#multi-select-field')
    await selectdropdown.selectOption(["Red","Yellow","Green"])
    await page.waitForTimeout(20000)
    const button1=page.locator("#button-first")
    await button1.click()
    const button2=page.locator("#button-all")
    await button2.click()
   const message2=await page.locator("#message two").textContent()
   console.log("selected options are: "+message2)

})