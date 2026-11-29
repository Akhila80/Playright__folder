import test from'@playwright/test'
test("bootstrap modal test", async({page})=>{
    await page.goto("https://selenium.qabible.in/bootstrap-modal.php")
    const launchmodal=page.getByRole("button",{name: "Launch modal"})
    await launchmodal.first().click()
    const modal=page.locator("#exampleModalCenter")
    const closebutton=modal.locator(".btn.btn-secondary")
    await closebutton.click()
    await page.waitForTimeout(3000)
})
