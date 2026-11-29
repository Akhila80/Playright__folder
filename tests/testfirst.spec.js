import test from '@playwright/test'
//browser fixture is used to launch the browser and create a new context and page for each test//
test.only("first test",async({browser})=>{
    const context=await browser.newContext()
    const page=await context.newPage()
    await page.goto("https://chatgpt.com/")
})
test("second test",async({browser})=>{
    const context=await browser.newContext()
    const page=await context.newPage()
    await page.goto("https://www.obsqurazone.com/")
})
test("third test",async({browser})=>{
    const context= await browser.newContext()
    const page=await context.newPage()
    await page.goto("https://www.google.com/")

})

import test from '@playwrighttest'
test("fourth test",async({browser})=>{
    const context=browser.newContext()
    const page=await context.newPage()
    await page.goto("https://www.youtube.com/")    
})