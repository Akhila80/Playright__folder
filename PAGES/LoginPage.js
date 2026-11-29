import { expect } from "@playwright/test"
export class LoginPage {
    constructor(page) {
        this.username = page.getByPlaceholder("Username")
        this.password = page.getByPlaceholder("Password")
        this.loginBtn = page.locator("#login-button")
        this.page = page
    }

    async navigatepage() {
        await this.page.goto("https://www.saucedemo.com/")
    }
    async validatewithwrongpassword(username,invalidpassword) {
        await this.username.fill(username)
        await this.password.fill(invalidpassword)
        await this.loginBtn.click()
        const errormessage = await this.page.locator(".error-message-container.error").textContent()
        console.log("Error message is : " + errormessage)
        await expect(this.page.locator(".error-message-container.error")).toHaveText(errormessage)
        await expect(this.page.locator(".error-message-container.error")).toBeVisible(errormessage)

    }
    async nousernameandnopassword() {
        await this.username.fill("")
        await this.password.fill("")
        await this.loginBtn.click()
        const errormessage1 = await this.page.locator(".error-message-container.error").textContent()
        console.log("Error message is : " + errormessage1)
        await expect(this.page.locator(".error-message-container.error")).toHaveText(errormessage1)
        await expect(this.page.locator(".error-message-container.error")).toBeVisible(errormessage1)
    }
    async validusernameandvalidpassword(username,password) {
        await this.username.fill(username)
        await this.password.fill(password)
        await this.loginBtn.click()
    }
}