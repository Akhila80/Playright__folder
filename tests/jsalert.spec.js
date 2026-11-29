import { test, expect } from "@playwright/test";

test("jsalert test", async ({ page }) => {
    await page.goto("https://selenium.qabible.in/javascript-alert.php")
    page.on("dialog", async (dialog) => {
        //await page.waitForTimeout(2000)
        console.log(dialog.message())
        //await dialog.accept()
    })
    const clickmeyellow = await page.locator(".btn.btn-warning")
    await clickmeyellow.click()
    await page.waitForTimeout(2000)


})