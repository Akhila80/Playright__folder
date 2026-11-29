import { expect } from "@playwright/test"
export class CheckoutPage {
    constructor(page) {
        this.checkoutbtn = page.locator(".btn.btn_action.btn_medium.checkout_button")
        this.firstname = page.locator("#first-name")
        this.lastname = page.locator("#last-name")
        this.postalcode = page.locator("#postal-code")
        this.continuebtn = page.locator(".submit-button.btn.btn_primary.cart_button.btn_action")
        this.finishbtn = page.locator("#finish")
        this.page = page
    }
    async checkoutsection(firstname,lastname,postalcode) {
        await this.checkoutbtn.click()
        await this.firstname.fill(firstname)
        await this.lastname.fill(lastname)
        await this.postalcode.fill(postalcode)
        await this.continuebtn.click()
        await this.finishbtn.click()
    }
    async finaltextread(){
        await expect(this.page).toHaveURL("https://www.saucedemo.com/checkout-complete.html")
        const finalText=await this.page.locator(".checkout_complete_container").locator(".complete-header").textContent()
        console.log("Final text after order is completed : " + finalText)

    }
}