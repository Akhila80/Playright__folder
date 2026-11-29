import { expect } from "@playwright/test"
export class LogoutPage {
    constructor(page) {
        this.backhome = page.locator("#back-to-products")
        this.threedotmenu = page.locator("#react-burger-menu-btn")
        this.logoutBtn = page.locator("#logout_sidebar_link")
        this.page = page
    }
    async logoutthesite() {

        await this.backhome.click()
        await expect(this.page).toHaveURL("https://www.saucedemo.com/inventory.html")
        await this.threedotmenu.click()
        await this.logoutBtn.click()
        await expect(this.page).toHaveURL("https://www.saucedemo.com/")
        await this.page.waitForTimeout(6000)
    }
}