import test from '@playwright/test'
test("frame test",async({page})=>{
    await page.goto("https://demoqa.com/frames")
    const frame = await page.frameLocator("#frame1")
    const frameheading=await frame.locator("#sampleHeading").textContent()
    console.log(frameheading)

    await page.waitForTimeout(3000)
})