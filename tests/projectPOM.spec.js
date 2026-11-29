import { test, expect } from '@playwright/test'
import { pageManager } from '../PAGES/pageManager'
import Testdata from "../Utiles/Testdata.json"
const teststring=JSON.stringify(Testdata)
const testobj=JSON.parse(teststring)
test("project test", async ({ page }) => {
   
const pom = new pageManager(page)
const lp=pom.getLoginpage()
const productppage=pom.getProductPage()
const checkouttpagee=pom.getCheckoutPage()
const logoutpagee=pom.getLogoutPage()
    //login with valid username and invalid password
    
   
    //login with no username and no password
   
    //login with valid username and valid password
    
   
   
   await lp.navigatepage()
   await lp.validatewithwrongpassword(testobj.invalidusername,testobj.invalidpassword)
   await lp.nousernameandnopassword()
   await lp.validusernameandvalidpassword(testobj.username,testobj.password)
//productpage

await productppage.navigatetoproductpage()
await productppage.sortatoz()
await productppage.sortztoa()
await productppage.sortpricelowtohigh()
await productppage.sortpricehightolow()
await productppage.productaddtocart()
///checkoutpage


await checkouttpagee.checkoutsection(testobj.firstname,testobj.lastname,testobj.postalcode)
await checkouttpagee.finaltextread()
///logoutpage

await logoutpagee.logoutthesite()
    //bag inspect-total count
    
   

    //product list
   

    // sorting a to z //spred method-copy array
    
   

    //sorting z-to a
   

    //sorthing price-- low to high
   
    //replace dollar sign
    
    
    // sorting price ---high to low
     
     //replace dollar sign
    

    //product added to cart
    
       
//checking cart product and slected product is same


//checkout section from cart



///logout

})
