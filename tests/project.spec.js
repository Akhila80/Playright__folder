import { test, expect } from '@playwright/test'
test("project test", async ({ page }) => {
    await page.goto("https://www.saucedemo.com/")

    //login with valid username and invalid password
    const username = page.getByPlaceholder("Username")
    await username.fill("standard_user")
    const password = page.getByPlaceholder("Password")
    await password.fill("1234")
   const loginBtn=await page.locator("#login-button")
    await loginBtn.click()
    const errormessage = await page.locator(".error-message-container.error").textContent()
    console.log("Error message is : " + errormessage)
    await expect(page.locator(".error-message-container.error")).toHaveText(errormessage)
    await expect(page.locator(".error-message-container.error")).toBeVisible(errormessage)

    //login with no username and no password
    await username.fill("")
    await password.fill("")
      await loginBtn.click()
    const errormessage1 = await page.locator(".error-message-container.error").textContent()
    console.log("Error message is : " + errormessage1)
    await expect(page.locator(".error-message-container.error")).toHaveText(errormessage1)
    await expect(page.locator(".error-message-container.error")).toBeVisible(errormessage1)

    //login with valid username and valid password
    await username.fill("standard_user")
    await password.fill("secret_sauce")
      await loginBtn.click()
   

    //bag inspect-total count
    const producttitle = await page.locator(".inventory_item_name ")
    await producttitle.first().waitFor({ state: 'visible' })
    const productcount = await producttitle.count()
    console.log("Product count is " + productcount)

    //product list
    const productlist = await producttitle.allTextContents()
    console.log("The product list are ", productlist)

    // sorting a to z //spred method-copy array
    const sortdropdown = await page.locator(".product_sort_container")
    await sortdropdown.selectOption("az")
    const sortatoz = [...productlist].sort()
    await expect(productlist).toEqual(sortatoz)

    //sorting z-to a
    await sortdropdown.selectOption("za")
    const productlist1 = await producttitle.allTextContents()
    const sortztoa = [...productlist1].sort().reverse()
    await expect(productlist1).toEqual(sortztoa)

    //sorthing price-- low to high
    await sortdropdown.selectOption("lohi")
    const pricelist1 = page.locator(".inventory_item_price")
    const pricearray1 = await pricelist1.allTextContents()
    console.log("price list is :", pricearray1)
    //replace dollar sign
    const actualprice1 = pricearray1.map(price => parseFloat(price.replace('$', " ")))
    console.log("correct price is", actualprice1)
    const lotohi = [...actualprice1].sort((a, b) => a - b)
    await expect(actualprice1).toEqual(lotohi)
    
    // sorting price ---high to low
     await sortdropdown.selectOption("hilo")
    const pricelist2=page.locator(".inventory_item_price")
    const pricearray2=await pricelist2.allTextContents()
    console.log("price list is :" , pricearray2)
     //replace dollar sign
     const actualprice2=pricearray2.map(price=>parseFloat(price.replace('$', " ")))
     console.log("correct price is " ,actualprice2)
     const hitolo= [...actualprice2].sort((a,b)=> b-a)
     await expect(actualprice2).toEqual(hitolo)

    //product added to cart
    const myproduct = "Test.allTheThings() T-Shirt (Red)"
    for (let i = 0; i < productcount; i++) {
        const currentproduct = await producttitle.nth(i).textContent()
        if (currentproduct == myproduct) {
            const addtocart = await page.locator(".btn.btn_primary.btn_small.btn_inventory ").nth(i)
            await addtocart.click()
            console.log("product added to cart is : " + myproduct)
        }}
//checking cart product and slected product is same
const cartlink=await page.locator(".shopping_cart_link")
await cartlink.click()
await expect(page).toHaveURL("https://www.saucedemo.com/cart.html")
const cartitem=await page.locator(".inventory_item_name").allTextContents()
console.log("added item is : "+ cartitem,)
await expect(cartitem).toContain(myproduct)
//checkout section from cart
const checkoutbtn=await page.locator(".btn.btn_action.btn_medium.checkout_button")
await checkoutbtn.click()
const firstname=page.locator("#first-name")
await firstname.fill("AKHILA")
const lastname=page.locator("#last-name")
await lastname.fill("ANIL")
const postalcode=page.locator("#postal-code")
await postalcode.fill("895623")
const continuebtn=await page.locator(".submit-button.btn.btn_primary.cart_button.btn_action")
await continuebtn.click()
const finishbtn=page.locator("#finish")
await finishbtn.click()
await expect(page).toHaveURL("https://www.saucedemo.com/checkout-complete.html")
const finalText=await page.locator(".checkout_complete_container").locator(".complete-header").textContent()
console.log("Final text after order is completed : " + finalText)
///logout
const backhome=await page.locator("#back-to-products")
await backhome.click()
await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")
const threedotmenu=await page.locator("#react-burger-menu-btn")
await threedotmenu.click()
const logoutBtn=await page.locator("#logout_sidebar_link")
await logoutBtn.click()
await expect(page).toHaveURL("https://www.saucedemo.com/")
 await page.waitForTimeout(6000)
})
