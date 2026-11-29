import { expect } from "@playwright/test"
export class ProductPage {
    productCount = 0
    productlist=[]
    productlist1=[]
    constructor(page) {
        this.producttitle = page.locator(".inventory_item_name ")
        this.sortdropdown = page.locator(".product_sort_container")
        this.pricelist1 = page.locator(".inventory_item_price")
        this.pricelist2 = page.locator(".inventory_item_price")
        this.cartlink= page.locator(".shopping_cart_link")
        this.page = page
        //this.productCount = productCount
    }
    async navigatetoproductpage() {
        await this.producttitle.first().waitFor({ state: 'visible' })
        this.productcount = await this.producttitle.count()
        console.log("Product count is " + this.productcount)
         this.productlist = await this.producttitle.allTextContents()
        console.log("The product list are ", this.productlist)
    }
    async sortatoz() {
        await this.sortdropdown.selectOption("az")
        const sortatoz = [...this.productlist].sort()
        await expect(this.productlist).toEqual(sortatoz)
    }
    async sortztoa() {
        await this.sortdropdown.selectOption("za")
         this.productlist1 = await this.producttitle.allTextContents()
        const sortztoa = [...this.productlist1].sort().reverse()
        await expect(this.productlist1).toEqual(sortztoa)
    }
    async sortpricelowtohigh() {
        await this.sortdropdown.selectOption("lohi")
        const pricearray1 = await this.pricelist1.allTextContents()
        console.log("price list is :", pricearray1)
        const actualprice1 = pricearray1.map(price => parseFloat(price.replace('$', " ")))//dollar sign remove
        console.log("correct price is", actualprice1)
        const lotohi = [...actualprice1].sort((a, b) => a - b)
        await expect(actualprice1).toEqual(lotohi)
    }
    async sortpricehightolow() {
        await this.sortdropdown.selectOption("hilo")
        const pricearray2 = await this.pricelist2.allTextContents()
        console.log("price list is :", pricearray2)
        const actualprice2 = pricearray2.map(price => parseFloat(price.replace('$', " ")))
        console.log("correct price is ", actualprice2)
        const hitolo = [...actualprice2].sort((a, b) => b - a)
        await expect(actualprice2).toEqual(hitolo)
    }
    async productaddtocart() {
        const myproduct = "Test.allTheThings() T-Shirt (Red)"
        for (let i = 0; i < this.productcount; i++) {
            const currentproduct = await this.producttitle.nth(i).textContent()
            if (currentproduct == myproduct) {
                const addtocart = await this.page.locator(".btn.btn_primary.btn_small.btn_inventory ").nth(i)
                await addtocart.click()
                console.log("product added to cart is : " + myproduct)
            }
        }
       
        await this.cartlink.click()
        await expect(this.page).toHaveURL("https://www.saucedemo.com/cart.html")
        const cartitem=await this.page.locator(".inventory_item_name").allTextContents()
        await expect(cartitem).toContain(myproduct)
        console.log("added item is : " + cartitem)

    }
}