import { test, expect } from "@playwright/test";

test("radiobutton test", async ({ page }) => {
    await page.goto("https://selenium.qabible.in/radio-button-demo.php")

    const radiobuttondemo = page.getByRole("Link", { name: " Radio Buttons Demo" })
    await radiobuttondemo.click()
    const radiobuttonnew = page.getByRole("radio", { name: "Female" })
    await radiobuttonnew.first().check()
    const showselectedvalue = page.getByRole('button', { name: "Show Selected Value" })
    const result = await page.getByText("Radio button 'Female' is checked")
    await expect(result).not.toBeVisible()
    await showselectedvalue.click()
    await expect(result).toBeVisible()
    const textmessage = await result.textContent()
    console.log("The text message is: " + textmessage)
    await expect(result).toHaveText("Radio button 'Female' is checked")
    await expect(textmessage).toContain("Female")
    await page.waitForTimeout(20000)

})


test("radiobuttonnew test", async ({ page }) => {
    await page.goto("https://selenium.qabible.in/radio-button-demo.php")
    const radiobuttondemo = page.getByRole("Link", { name: " Radio Buttons Demo" })
    await radiobuttondemo.click()
    const radiobuttonfemale = page.getByText("Female", { exact: true })
    await radiobuttonfemale.nth(0).click()
    await page.waitForTimeout(20000)

})
