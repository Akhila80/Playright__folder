import test from "@playwright/test"
test("download and upload" ,async({page})=>{
    await page.goto("https://demoqa.com/upload-download")
    const downloadbtn=await page.locator("#downloadButton")
    const [downloadfile]=await Promise.all([
        page.waitForEvent('download'),
        await downloadbtn.click()
    ])
    await downloadfile.saveAs("downloadnew.jpeg")
    await page.waitForTimeout(3000)

})