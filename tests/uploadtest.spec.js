
import test from "@playwright/test"
test("upload test", async ({ page }) => {
    await page.goto("https://demoqa.com/upload-download")
    const uploadfile = page.locator("#uploadFile")
    await uploadfile.setInputFiles("C:\\Users\\akhil\\OneDrive\\Desktop\\AUTOMATION\\PLAYWRIGHT__FOLDER\\downloadnew.jpeg")
    await page.waitForTimeout(3000)
})