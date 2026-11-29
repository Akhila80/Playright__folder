import test from '@playwright/test'
test("Radio Button",async({page})=>{
    await page.goto("https://selenium.qabible.in/index.php")
    const inputform= page.getByRole("link",{name:"Input Form"})
    await inputform.click()
    const radiobuttondemo=page.getByRole("link",{name:"Radio Buttons Demo"})
    await radiobuttondemo.click()
    const femaleradio=page.getByRole("radio",{name:"Female"})
    await femaleradio.first().check()
    const showbutton =page.getByRole("button",{name:"Show Selected Value"})
    await showbutton.click()
    const messageofclick=page.locator("#message-one")

  
    await page.waitForTimeout(3000)
})