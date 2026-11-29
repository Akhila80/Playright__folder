import { test, expect } from '@playwright/test'
test("selftest", async ({ page }) => {
    await page.goto("https://selenium.qabible.in/index.php")

    const inputform = page.getByRole("link", { name: "Input Form" })
    await inputform.click()
    const checkboxdemo = page.getByRole("link", { name: "Checkbox Demo" })
    await checkboxdemo.click()
    const checkboxclick = page.getByLabel("Click on this check box")
    await checkboxclick.check()

    await expect(checkboxclick).toBeChecked()
    const resultcheck1 = await checkboxclick.isChecked()
    console.log("the check box is checked : " + resultcheck1)
    await expect(resultcheck1).toBeTruthy()

    await checkboxclick.uncheck()
    const resultcheck2 = await checkboxclick.isChecked()
    console.log("the check box is checked : " + resultcheck2)
    await expect(resultcheck2).toBeFalsy()
    
console.log("Multiple Checkbox Demo")
const checkone= page.getByLabel("Check Box One")
await checkone.click()
await expect(checkone).toBeChecked()
const result22= await checkone.isChecked()
console.log("the checkbox one is checked : "  + result22)

await page.waitForTimeout(3000)



})