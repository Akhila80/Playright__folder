import {test,expect} from "@playwright/test";

test("checkbox test", async ({ page }) => {
    await page.goto("https://selenium.qabible.in/index.php")
    await page.waitForTimeout(2000)
    const inputform = page.getByRole("Link", { name: " Input Form" })
    await inputform.click()
    const checkboxdemo=page.getByRole("Link",{name:"Checkbox Demo"})
    await checkboxdemo.click()
    const checkboxnew =page.getByLabel("click on this check box")
    await checkboxnew.check()
    await expect(checkboxnew).toBeChecked()	
    const result=await checkboxnew.isChecked()
    console.log("checkbox is checked:" + result )
    await expect(result).toBeTruthy()
    await checkboxnew.uncheck()
    const result1=await checkboxnew.isChecked()
    console.log("checkbox is unchecked:" + result1 )
    await expect(result1).toBeFalsy()
    await page.waitForTimeout(2000)

})  