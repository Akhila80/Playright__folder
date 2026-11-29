import { test, expect } from "@playwright/test";

test("prompt test", async ({ page }) => {
    await page.goto("https://selenium.qabible.in/javascript-alert.php")
    const clickmeyellow = await page.locator(".btn.btn-danger")
    page.on("dialog", async (dialog) => {
        await page.waitForTimeout(2000)
        console.log(dialog.message)
        console.log(dialog.defaultValue())
        
        await dialog.accept("akhila")
        await new promise(resolve=> setTimeout(resolve,2000))
        await page.pause()
    })
   await clickmeyellow.click()
    
    await page.waitForTimeout(2000)


})