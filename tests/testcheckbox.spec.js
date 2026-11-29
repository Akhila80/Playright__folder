import { test, expect } from '@playwright/test'
test("CheckBox", async ({ page }) => {
    await page.goto("https://selenium.qabible.in/index.php")
    const inputform = page.getByRole("link", { name: "Input Form" })
    await inputform.click()
    const checkboxdemo = page.getByRole("link", { name: "Checkbox Demo" })
    await checkboxdemo.click()
    const checkboxclick = page.getByLabel("Click on this check box")

    await checkboxclick.check()
    await expect(checkboxclick).toBeChecked()
    const result = await checkboxclick.isChecked()
    console.log("Check box is checked : " + result)
    await expect(result).toBeTruthy()

    await checkboxclick.uncheck()
    const result1 = await checkboxclick.isChecked()
    console.log("Check box is unchecked : " + result1)
    await expect(result1).toBeFalsy()
    await page.waitForTimeout(3000)
})