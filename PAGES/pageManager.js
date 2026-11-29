
import { LoginPage } from '../PAGES/LoginPage'
import { ProductPage } from '../PAGES/ProductPage'
import { CheckoutPage } from '../PAGES/CheckoutPage'
import { LogoutPage } from '../PAGES/LogoutPage'
export class pageManager{
    constructor(page){
         this.lp=new LoginPage(page)
         this.productppage=new ProductPage(page)
         this.checkouttpagee=new CheckoutPage(page)
         this.logoutpagee= new LogoutPage(page)
    }
getLoginpage(){
    return this.lp
}
getProductPage(){
    return this.productppage
}
getCheckoutPage(){
    return this.checkouttpagee
}
getLogoutPage(){
    return this.logoutpagee
}
}